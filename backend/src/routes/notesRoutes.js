import express from "express";
const noteRouter = express.Router();
import {
  getAllNotes,
  getSingleNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../controllers/notesController.js";

noteRouter.get("/", getAllNotes);
noteRouter.get("/:id", getSingleNotes);
noteRouter.post("/", createNote);
noteRouter.put("/:id", updateNote);
noteRouter.delete("/:id", deleteNote);

export default noteRouter;
