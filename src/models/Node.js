import mongoose from "mongoose";

const NodeSchema = new mongoose.Schema({
  name: String,
  floor: Number,
  x: Number,
  y: Number
});

// ✅ default export
export default mongoose.model("Node", NodeSchema);