import mongoose from "mongoose";

export default mongoose.model("Entry", new mongoose.Schema({
  author: { type: String, required: true, trim: true, maxlength: 40 },
  message: { type: String, required: true, trim: true, maxlength: 200 },
}));
