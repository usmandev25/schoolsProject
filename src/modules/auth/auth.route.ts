import { Router } from "express";
import { getMe, login, logout, refresh_token, register } from "./auth.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router()
router.post("/register", register)
router.post("/login", login)
router.get("/users/:me", authMiddleware, getMe)
router.post("/refresh_token", refresh_token)
router.post("/logout", logout)

export default router