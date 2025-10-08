

import { configureStore, combineReducers } from "@reduxjs/toolkit";
import userReducer from "./users/userSlice";
import noteReducer from "./notes/noteSlice";

import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

//2
const persistConfig = {
  key: "root",
  version: 1,
  storage,
};
//3
const rootReducer = combineReducers({
  user: userReducer,
  note: noteReducer,
});

//1
const persistedReducer = persistReducer(persistConfig, rootReducer); //2,3

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});
export default store;

// const store = configureStore({
//   reducer: {
//     user: userReducer,
//   },
// });

// export default store;
