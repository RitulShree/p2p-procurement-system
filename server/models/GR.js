const mongoose = require("mongoose");

const grSchema = new mongoose.Schema({
  poId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PO"
  },
  material: String,
  quantity: Number,
  vendor: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("GR", grSchema);