import { Router } from "express";
import { createTasks, deleteTasks, getTasks, patchTasks } from "./tasks.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const router = Router()

router.post("/projects/:projectId/tasks", authMiddleware, createTasks)
router.get("/projects/:projectId/tasks", authMiddleware, getTasks)
router.patch("/projects/:projectId/tasks/:taskId", authMiddleware, patchTasks)
router.delete("/projects/:projectId/tasks/:taskId", authMiddleware, deleteTasks)

export default router