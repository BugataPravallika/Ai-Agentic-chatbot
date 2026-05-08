import { Router } from "express";
import { register, login, getMe } from "../controllers/auth.controller.ts";
import authMiddleware from "../middleware/auth.middleware.ts";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
//authMiddleware--to check if we are logged in or not
export default router;