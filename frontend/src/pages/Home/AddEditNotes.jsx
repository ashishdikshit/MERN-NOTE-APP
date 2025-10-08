import TagInput from "@/components/Inputs/TagInput";
import { noteStart, setNotes } from "@/Redux/notes/noteSlice";
import axios from "axios";
import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const AddEditNotes = ({ onClose, noteData, type, getAllNotes }) => {
  const [title, setTitle] = useState(noteData?.title || "");
  const [content, setContent] = useState(noteData?.content || "");
  const [tags, setTags] = useState(noteData?.tags || []);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();

  const notes = useSelector((state) => state.notes.notes);

  const handleAddNote = () => {
    if (!title) {
      setError("Please enther the title !");
      return;
    }
    if (!content) {
      setError("Please enter the content !");
      return;
    }
    setError("");

    if (type === "edit") {
      editNote();
    } else {
      addNewNote();
    }
  };

  // add new note
  const addNewNote = async () => {
    try {
      dispatch(noteStart(true));
      const response = await axios.post(
        "http://localhost:3000/api/note/add",
        {
          title,
          content,
          tags,
        },
        { withCredentials: true }
      );

      if (response.data.success === false) {
        console.log(response.data.message);
        setError(response.data.message);
        toast.error(response.data.message);

        return;
      }
      dispatch(setNotes(response.data));
      toast.success(response.data.message);
      getAllNotes();
      onClose();
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
      setError(error.message);
    } finally {
      dispatch(noteStart(false));
    }
  };

  //   Edit Note
  const editNote = async () => {
    try {
      const noteId = noteData._id;
      // console.log(noteId);
      const res = await axios.post(
        "http://localhost:3000/api/note/edit/" + noteId,
        { title, content, tags },
        { withCredentials: true }
      );

      console.log(res.data);
      if (res.data.success === false) {
        console.log(res.data.message);
        setError(res.data.message);
        toast.error(res.data.message);
        return;
      }

      toast.success(res.data.message);
      getAllNotes();
      onClose();
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
      setError(error.message);
    }
  };

  return (
    <div className="relative">
      <button
        className="w-10 h-10 rounded-full items-center justify-center absolute -top-3 -right-3 hover:bg-slate-50"
        onClick={onClose}
      >
        <MdClose className="text-xl text-slate-400" />
      </button>
      <div className="flex flex-col gap-2">
        <label className="input-lable text-red-400 uppercase">Title</label>
        <input
          type="text"
          className="text-2xl text-slate-950 outline-none"
          placeholder="wake up at 6 am"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
      </div>
      <div className="flex flex-col gap-2 mt-4">
        <label className="input-lable text-red-400 uppercase"> Content</label>
        <textarea
          type="text"
          className="text-sm text-slate-950 outline-none bg-slate-50 p-2 rounded"
          placeholder="Content..."
          rows={10}
          value={content}
          onChange={({ target }) => setContent(target.value)}
        />
      </div>
      <div className="mt-3">
        <label className="input-label text-red-400 uppercase">tags</label>
        <TagInput tags={tags} setTags={setTags} />
      </div>
      {error && <p className="text-red-500 text-xs pt-4">{error}</p>}

      <button
        className="btn-primary font-medium mt-5 p-3"
        onClick={handleAddNote}
      >
        {type === "edit" ? "UPDATE" : "ADD"}
      </button>
    </div>
  );
};

export default AddEditNotes;
