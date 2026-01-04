import { Router } from "express";
import authRoute from "../auth/auth.route"
import tasksRouter from "../tasks/tasks.route"
import projectRouter from "../projects/project.route"

const router = Router()
router.use("/auth", authRoute)
router.use("/", tasksRouter)
router.use("/", projectRouter)

export default router