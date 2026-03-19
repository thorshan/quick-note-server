import Draft from "../models/Draft.js";
import Note from "../models/Note.js";

export const allDrafts = async (req, res) => {
  try {
    const drafts = await Draft.find().sort({ createdAt: -1 }).populate("note");
    res.json({
      success: true,
      count: drafts.length,
      drafts,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const addToDraft = async (req, res) => {
  try {
    const { noteId } = req.body;
    const draft = await Draft.create({ note: noteId });
    res.json({
      success: true,
      draft,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const addToNote = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id)
      return res.status(404).json({
        success: false,
        message: "Invalid ID or No ID found.",
      });
    await Note.findByIdAndUpdate(id, {
      isActive: true,
    });
    await Draft.findOneAndDelete({ note: id });
    res.json({
      success: true,
      message: "Current draft is added to note",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};

export const discardDraft = async (req, res) => {
  try {
    const { id } = req.params;
    const draft = await Draft.findById(id);
    if (!draft)
      return res.status(404).json({
        success: false,
        message: "Draft not found",
      });
    await Draft.findByIdAndDelete(draft._id);
    await Note.findByIdAndDelete(draft?.note?._id);
    res.json({
      success: true,
      message: "Draft deleted.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const bulkDelete = async (req, res) => {
  try {
    const { draftIds } = req.body;

    if (!draftIds || !Array.isArray(draftIds)) {
      return res
        .status(400)
        .json({ success: false, message: "No IDs provided" });
    }

    const draftsToDelete = await Draft.find({
      _id: { $in: draftIds },
    }).populate("note");

    const noteIdsToDelete = draftsToDelete
      .map((draft) => draft.note)
      .filter((id) => id != null);

    await Draft.deleteMany({
      _id: { $in: draftIds },
    });

    if (noteIdsToDelete.length > 0) {
      await Note.deleteMany({
        _id: { $in: noteIdsToDelete },
      });
    }

    res.json({
      success: true,
      message: `${draftIds.length} drafts and their associated notes permanently deleted.`,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};
