const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema({
  author: { type: String, required: true, trim: true, maxlength: 40 },
  message: { type: String, required: true, trim: true, maxlength: 200 }
});

module.exports = mongoose.model("Entry", entrySchema);
