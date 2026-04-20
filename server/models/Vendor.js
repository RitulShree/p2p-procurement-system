const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema({
  name: String,
  gst: String,
  contact: String
});

module.exports = mongoose.model("Vendor", vendorSchema);