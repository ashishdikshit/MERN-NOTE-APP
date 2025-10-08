// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
// import cors from "cors";

// dotenv.config();

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("Connected to mongoDB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// const app = express();

// // to make input as json
// app.use(express.json());
// app.use(cookieParser());
// app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));

// app.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });

// // import routes
// import authRouter from "./routes/auth.route.js";
// import noteRouter from "./routes/note.route.js";

// app.use("/api/auth", authRouter);
// app.use("/api/note", noteRouter);

// // error handling
// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const message = err.message || "Internal Serer Error";

//   return res.status(statusCode).json({
//     success: false,
//     statusCode,
//     message,
//   });
// });

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./database/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/auth.route.js";
import noteRouter from "./routes/note.route.js"

dotenv.config();
const app = express(); // express is used to create a server

app.use(express.json());
app.use(cookieParser()); // it is used to parse the cookie sent by the client to the server and store it in req.cookies
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);

app.listen(3000, () => {
  connectDB();
  console.log("Server is running on PORT : 3000");
});

// import routes
app.use("/api/auth", authRouter);
app.use("/api/note", noteRouter)
// // error handling
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Serer Error";

  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});
