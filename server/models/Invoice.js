const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  grId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "GR"
  },
  material: String,
  quantity: Number,
  vendor: String,
  status: {
    type: String,
    default: "Pending"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Invoice", invoiceSchema);