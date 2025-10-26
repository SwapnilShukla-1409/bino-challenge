const express = require('express');
const router = express.Router();
const Prompt = require('../models/Prompt');

// GET active prompts
router.get('/active', async (req, res) => {
  try {
    const prompts = await Prompt.find({ active: true });
    res.json(prompts);
  } catch(err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST new prompt
router.post('/', async (req, res) => {
  try {
    const { text, category } = req.body;
    
    if (!text || text.trim().length < 10) {
      return res.status(400).json({ message: 'Prompt text must be at least 10 characters long' });
    }

    const prompt = new Prompt({
      text,
      category,
      active: true
    });

    const savedPrompt = await prompt.save();
    res.status(201).json(savedPrompt);
  } catch(err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST multiple prompts
router.post('/batch', async (req, res) => {
  try {
    const { prompts } = req.body;
    
    if (!Array.isArray(prompts) || prompts.length === 0) {
      return res.status(400).json({ message: 'Please provide an array of prompts' });
    }

    const savedPrompts = await Prompt.insertMany(
      prompts.map(p => ({ 
        text: p.text, 
        category: p.category, 
        active: true 
      }))
    );
    
    res.status(201).json(savedPrompts);
  } catch(err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
