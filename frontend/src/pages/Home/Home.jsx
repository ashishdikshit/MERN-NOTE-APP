import NoteCard from "@/components/Cards/NoteCard";
import React, { useEffect, useState } from "react";
import { MdAdd } from "react-icons/md";
import Modal from "react-modal";
import AddEditNotes from "./AddEditNotes";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import axios from "axios";
import EmptyCard from "@/components/EmptyCard/EmptyCard";
import { toast } from "react-toastify";

const Home = () => {
  const { currentUser, loading, errorDispatch } = useSelector(
    (state) => state.user
  );

  const [userInfo, setUserInfo] = useState(null);
  const [allNotes, setAllNotes] = useState([]);
  const [isSearch, setIsSearch] = useState(false);

  const navigate = useNavigate();

  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  useEffect(() => {
    if (currentUser === null || !currentUser) {
      navigate("/login");
    } else {
      setUserInfo(currentUser?.rest);
      getAllNotes();
    }
  }, []);

  // Get all the notes with respect to user
  const getAllNotes = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/note/all", {
        withCredentials: true,
      });
      if (response.data.success === false) {
        console.log(response.data);
        return;
      }
      // console.log(response.data.notes);

      setAllNotes(response.data.notes);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (noteDetails) => {
    setOpenAddEditModal({ isShown: true, data: noteDetails, type: "edit" });
  };

  // Delete Note
  const deleteNote = async (data) => {
    try {
      const noteId = data._id;
      const res = await axios.delete(
        "http://localhost:3000/api/note/delete/" + noteId,
        { withCredentials: true }
      );

      if (res.data.success === false) {
        toast.error(res.data.message);
        return;
      }

      toast.success(res.data.message);
      getAllNotes();
    } catch (error) {
      toast(error.message);
    }
  };

  const onSearchNote = async (query) => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/note/search",
        {
          params: { query },
          withCredentials: true,
        }
      );

      console.log(response);

      if (response.data.success === false) {
        console.log(response.data.message);
        toast.error(response.data.message);
        return;
      }
      setIsSearch(true);
      setAllNotes(response.data.notes);
    } catch (error) {
      toast.error(error.message);
    }
  };
  const handleClearSearch = () => {
    setIsSearch(false);
    getAllNotes();
  };
  const updateIsPinned = async (noteData) => {
    try {
      const noteId = noteData._id;
      const res = await axios.put(
        "http://localhost:3000/api/note/update-note-pinned/" + noteId,
        { isPinned: !noteData.isPinned },
        { withCredentials: true }
      );

      if (res.data.success === false) {
        toast.error(res.data.message);
        console.log(res.data.message);
        r;
        return;
      }

      toast.success(res.data.message);
      getAllNotes();
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <Navbar
          userInfo={userInfo}
          onSearchNote={onSearchNote}
          handleClearSearch={handleClearSearch}
        />

        <div className="container mx-auto px-4 mt-6">
          {allNotes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
              {allNotes.map((note) => (
                <NoteCard
                  key={note._id}
                  title={note.title}
                  date={note.createdAt}
                  content={note.content}
                  tags={note.tags}
                  isPinned={note.isPinned}
                  onEdit={() => handleEdit(note)}
                  onDelete={() => deleteNote(note)}
                  onPinNote={() => updateIsPinned(note)}
                />
              ))}
            </div>
          ) : (
            <EmptyCard
              imgSrc={
                isSearch
                  ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtakcQoMFXwFwnlochk9fQSBkNYkO5rSyY9A&s"
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDCtZLuixBFGTqGKdWGLaSKiO3qyhW782aZA&s"
              }
              message={
                isSearch
                  ? "Oops! No Notes found matching your search"
                  : "Start organizing your thoughts — click 'Add' to create your first note!"
              }
            />
          )}
        </div>

        <button
          className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-110 transition-all duration-300 shadow-lg fixed right-10 bottom-10"
          onClick={() =>
            setOpenAddEditModal({ isShown: true, type: "add", data: null })
          }
        >
          <MdAdd className="text-[32px] text-white" />
        </button>

        <Modal
          isOpen={openAddEditModal.isShown}
          onRequestClose={() => {}}
          style={{ overlay: { backgroundColor: "rgba(0,0,0,0.3)" } }}
          className="w-[40%] max-md:w-[60%] max-sm:w-[80%] max-h-[80%] bg-white rounded-xl mx-auto mt-14 p-6 shadow-2xl overflow-y-auto"
        >
          <AddEditNotes
            onClose={() =>
              setOpenAddEditModal({ isShown: false, type: "add", data: null })
            }
            noteData={openAddEditModal.data}
            type={openAddEditModal.type}
            getAllNotes={getAllNotes}
          />
        </Modal>
      </div>
    </>
  );
};

export default Home;
