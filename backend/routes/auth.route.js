
import express from "express";
import { signin, signup, signout } from "../controllers/auth.controller.js";
import { isAuthenticated } from "../utils/isAuthenticated.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.get("/signout", isAuthenticated, signout);

export default router;
