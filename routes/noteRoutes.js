import express from "express";
import {
  createNote,
  deleteAllNotes,
  deleteNote,
  getAllNotes,
  recoverNote,
  updateNote,
} from "../controllers/noteController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNote);
router.put("/recover", recoverNote);
router.put("/:id", updateNote);
router.put("/:id/deleted", deleteNote);
router.delete("/delete-all", deleteAllNotes);

export default router;
