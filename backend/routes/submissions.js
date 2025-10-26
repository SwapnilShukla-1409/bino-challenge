const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');
const Prompt = require('../models/Prompt');
const multer = require('multer');
const upload = multer(); // memory storage; we use upload.none() to parse multipart form fields

router.post('/', upload.none(), async (req, res) => {
  const { phone, promptId, photoURL, timeTaken, badge: clientBadge, rating } = req.body;
  try {
    const prompt = await Prompt.findById(promptId);
    if (!prompt) return res.status(400).json({ message: 'Invalid prompt' });
    // badge logic
    let badge = clientBadge || 'Tried & Trusted';
    const t = Number(timeTaken);
    if (!clientBadge) {
      if (t <= 15) badge = 'Last-Minute Hero';
      else if (t <= 60) badge = 'Quick Fixer';
      else if (t <= 1440) badge = 'On-Time Rescuer';
    }

    const submission = new Submission({
      phone,
      prompt: promptId,
      photoURL,
      timeTaken: t,
      badge,
      rating: rating ? Number(rating) : undefined
    });
    await submission.save();
    res.json({ message: 'Submission successful', submission });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/leaderboard', async (req, res) => {
  try {
    const subs = await Submission.find().sort({ timeTaken: 1 }).limit(20).populate('prompt');
    res.json(subs);
  } catch(err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET aggregated stats for analysis dashboard
router.get('/stats', async (req, res) => {
  try {
    // total submissions
    const total = await Submission.countDocuments();

    // average rating and average timeTaken
    const agg = await Submission.aggregate([
      {
        $group: {
          _id: null,
          avgRating: { $avg: '$rating' },
          avgTime: { $avg: '$timeTaken' }
        }
      }
    ]);

    const avgRating = agg[0] ? agg[0].avgRating : 0;
    const avgTime = agg[0] ? agg[0].avgTime : 0;

    // counts per badge
    const badges = await Submission.aggregate([
      { $group: { _id: '$badge', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // top prompts by submission count
    const topPrompts = await Submission.aggregate([
      { $group: { _id: '$prompt', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'prompts',
          localField: '_id',
          foreignField: '_id',
          as: 'prompt'
        }
      },
      { $unwind: { path: '$prompt', preserveNullAndEmptyArrays: true } },
      { $project: { count: 1, 'prompt.text': 1 } }
    ]);

    res.json({ total, avgRating, avgTime, badges, topPrompts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
