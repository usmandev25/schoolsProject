import { Router } from "express";
import { createProject, deleteProject, getProject, updateProject } from "./project.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router()

router.post("/project", authMiddleware, createProject)
router.get("/project", authMiddleware, getProject)
router.patch("/project/:projectId", authMiddleware, updateProject)
router.delete("/project/:projectId", authMiddleware, deleteProject)

export default router