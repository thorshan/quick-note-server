import mongoose from "mongoose";

const draftSchema = new mongoose.Schema(
  {
    note: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Note",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Draft", draftSchema);
