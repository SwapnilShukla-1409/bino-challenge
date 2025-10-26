const mongoose = require('mongoose');
const PromptSchema = new mongoose.Schema({
  text: { type: String, required: true },
  category: { type: String },
  active: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Prompt', PromptSchema);
