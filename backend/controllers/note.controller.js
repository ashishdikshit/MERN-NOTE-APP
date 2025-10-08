import Note from "../models/note.model.js";
import { errorHandler } from "../utils/error.js";

//Add note
const addNote = async (req, res, next) => {
  try {
    const { title, content, tags, isPinned } = req.body;
    const { id } = req.user;
    if (!title) {
      return next(errorHandler(400, "Title is required "));
    }
    if (!content) {
      return next(errorHandler(400, "Conetent is required "));
    }

    const note = new Note({
      title,
      content,
      tags: tags || [],
      userId: id,
    });
    await note.save();
    res.status(201).json({
      success: true,
      message: "Note is added successfully !",
      note,
    });
  } catch (error) {
    next(error);
  }
};
// Update the note
const editNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.noteId);
    if (!note) {
      return next(errorHandler(404, "Note not found !"));
    }
    if (req.user.id !== note.userId) {
      return next(errorHandler(401, "You can only update your own note"));
    }
    const { title, content, tags, isPinned } = req.body;
    if (!title && !content && !tags) {
      return next(errorHandler(404, "No changes provided"));
    }
    //
    if (title) {
      note.title = title;
    }

    if (content) {
      note.content = content;
    }

    if (tags) {
      note.tags = tags;
    }

    if (isPinned) {
      note.isPinned = isPinned;
    }
    await note.save();

    res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note,
    });
  } catch (error) {}
};

//  Get all the Notes
const getAllNotes = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const notes = await Note.find({ userId: userId }).sort({ isPinned: -1 });

    res.status(200).json({
      success: true,
      message: "All notes retrived successfully",
      notes,
    });
  } catch (error) {
    next(error);
  }
};

const deleteNote = async (req, res, next) => {
  try {
    const noteId = req.params.noteId;
    const note = await Note.findOne({ _id: noteId, userId: req.user.id });

    if (!note) {
      return next(errorHandler(404, "Note not found"));
    }

    await Note.deleteOne({ _id: noteId, userId: req.user.id });

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
const updateNotePinned = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.noteId);
    if (!note) {
      return next(errorHandler(404, "Note is not fount "));
    }
    if (req.user.id !== note.userId) {
      return next(errorHandler(401, "You can only update your own note!"));
    }
    const { isPinned } = req.body;
    note.isPinned = isPinned;

    await note.save();

    res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note,
    });
  } catch (error) {
    next(error);
  }
};
const searchNote = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query) {
      return next(errorHandler(400, "Search query is required!"));
    }

    const matchingNotes = await Note.find({
      userId: req.user.id,
      $or: [
        { title: { $regex: new RegExp(query, "i") } },
        { content: { $regex: new RegExp(query, "i") } },
      ],
    });

    res.status(200).json({
      success: true,
      message: "Notes matching the search query retrieved successfully",
      notes: matchingNotes,
    });
  } catch (error) {
    next(error);
  }
};

export {
  addNote,
  editNote,
  getAllNotes,
  deleteNote,
  updateNotePinned,
  searchNote,
};
