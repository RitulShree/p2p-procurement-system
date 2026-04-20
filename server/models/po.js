const mongoose = require("mongoose");

const poSchema = new mongoose.Schema({
  prId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PR"
  },
  material: String,
  quantity: Number,
  vendor: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("PO", poSchema);