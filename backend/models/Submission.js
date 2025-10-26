const mongoose = require('mongoose');
const SubmissionSchema = new mongoose.Schema({
  phone: { type: String },
  prompt: { type: mongoose.Schema.Types.ObjectId, ref: 'Prompt' },
  photoURL: { type: String },
  timeTaken: { type: Number }, // minutes
  badge: { type: String },
  rating: { type: Number, min: 1, max: 5 }
}, { timestamps: true });
module.exports = mongoose.model('Submission', SubmissionSchema);
