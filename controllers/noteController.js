import Note from "../models/Note.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: notes.length,
      notes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const createNote = async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.json({
      success: true,
      note,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const updateNote = async (req, res) => {
  const { id } = req.params;
  if (!id)
    return res.json({
      success: false,
      message: "Invalid ID or No ID provided.",
    });
  try {
    const note = await Note.findByIdAndUpdate(id, req.body);
    res.json({
      success: true,
      message: "Note updated.",
      note,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};

export const recoverNote = async (req, res) => {
  try {
    const { noteId } = req.body;
    const note = await Note.findByIdAndUpdate(noteId, {
      isActive: true,
      isDeleted: false,
    });
    res.json({
      success: true,
      message: "Note recovered.",
      note,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};

export const deleteNote = async (req, res) => {
  const { id } = req.params;
  try {
    const note = await Note.findById(id);
    if (!note)
      return res.status(404).json({
        success: false,
        message: "Note not found.",
      });
    await Note.findByIdAndUpdate(note._id, {
      isActive: false,
      isDeleted: true,
    });
    res.json({
      success: true,
      message: "Note deleted.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};

export const deleteAllNotes = async (req, res) => {
  try {
    const { noteIds } = req.body;
    await Note.deleteMany({
      _id: {$in : noteIds}
    })
    res.json({
      success: true,
      message: "Note permently deleted.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};
