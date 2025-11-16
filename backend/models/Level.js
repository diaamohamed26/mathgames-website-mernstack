const mongoose = require('mongoose');

const levelSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOption: { type: String, required: true },
  timeLimit: { type: Number, default: 10 } // seconds
});

module.exports = mongoose.model('Level', levelSchema);
