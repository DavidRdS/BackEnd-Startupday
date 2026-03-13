import mongoose from "mongoose";

const EdgeSchema = new mongoose.Schema({
  from: { type: mongoose.Schema.Types.ObjectId, ref: "Node" },
  to: { type: mongoose.Schema.Types.ObjectId, ref: "Node" },
  distance: Number
});

// ✅ default export
export default mongoose.model("Edge", EdgeSchema);