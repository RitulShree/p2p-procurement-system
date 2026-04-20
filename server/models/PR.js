const mongoose = require("mongoose");

const prSchema = new mongoose.Schema({
  material: String,
  quantity: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("PR", prSchema);