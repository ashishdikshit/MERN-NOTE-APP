import express from "express"
import { isAuthenticated } from "../utils/isAuthenticated.js"
import {
  addNote,
  deleteNote,
  editNote,
  getAllNotes,
  searchNote,
  updateNotePinned,
} from "../controllers/note.controller.js"


const router = express.Router()

router.post("/add", isAuthenticated, addNote)
router.post("/edit/:noteId", isAuthenticated, editNote)
router.get("/all", isAuthenticated, getAllNotes)
router.delete("/delete/:noteId", isAuthenticated, deleteNote)
router.put("/update-note-pinned/:noteId", isAuthenticated, updateNotePinned)
router.get("/search", isAuthenticated, searchNote)

export default router