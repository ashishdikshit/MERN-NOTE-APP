import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  errorDispatch: null,
  currentNote: null,
  notes: [],
};

const noteSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    noteStart: (state) => {
      state.loading = true;
    },
    setNotes: (state, action) => {
      state.notes = action.payload;
      state.loading = false;
      state.errorDispatch = null;
    },
    addNotes: (state, action) => {
      state.notes.push(action.payload);
      state.loading = false;
      state.errorDispatch = null;
    },

    // noteSuccess: (state, action) => {
    //   state.currentUser = action.payload;
    //   state.loading = false;
    //   state.errorDispatch = null;
    // },
    // noteFailure: (state, action) => {
    //   state.errorDispatch = action.payload;
    //   state.loading = false;
    // },
  },
});

export const { noteStart, setNotes, addNotes } = noteSlice.actions;
export default noteSlice.reducer;
