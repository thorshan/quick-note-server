import express from "express";
import {
  addToDraft,
  addToNote,
  allDrafts,
  bulkDelete,
  discardDraft,
} from "../controllers/draftController.js";

const router = express.Router();

router.get("/", allDrafts);
router.post("/", addToDraft);
router.put("/:id", addToNote);
router.delete("/:id", discardDraft);
router.delete("/bulk", bulkDelete);

export default router;
