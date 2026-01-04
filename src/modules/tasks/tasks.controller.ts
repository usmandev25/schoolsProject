import { Request, Response } from "express";
import {
  createTasksService,
  deleteTaskService,
  getTasksService,
  patchTasksService,
} from "./tasks.service";
import {
  createTasksSchema,
  deleteTaskSchema,
  updateTaskSchema,
} from "./tasks.schema";

export const createTasks = async (
  req: Request<
    { projectId: string },
    {},
    { title: string; description: string }
  >,
  res: Response
) => {
  try {
    const body = createTasksSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({
        message: "Validation Error",
        errors: body.error.flatten().fieldErrors,
      });
    }
    if (req.user === undefined) {
      return res.status(401).json({ message: "who are you baby" });
    }
    const response = await createTasksService(
      body.data.title,
      body.data.description,
      req.user.user_id,
      req.params.projectId
    );
    res.status(201).json({
      message: "tasks created successfully",
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(408).json({
      message: error.message,
    });
  }
};

export const getTasks = async (
  req: Request<{ projectId: string }>,
  res: Response
) => {
  try {
    const project_id = req.params.projectId;
    if (!project_id) {
      res.status(400).json({
        message: "project_id is not defined",
      });
    }
    const response = await getTasksService(project_id);
    res.status(200).json({
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const patchTasks = async (
  req: Request<
    { projectId: string; taskId: string },
    {},
    {
      title: string;
      description: string;
      status: "todo" | "in_progress" | "done";
    }
  >,
  res: Response
) => {
  try {
    const result = updateTaskSchema.safeParse(req.body);
    const projectId = req.params.projectId;
    const taskId = req.params.taskId;

    if (!result.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: result.error.flatten().fieldErrors,
      });
    }
    const body = result.data;

    if (!projectId || !taskId) {
      res.status(400).json({
        message: "projectId | taskId не найдено",
      });
    }
    if (req.user === undefined) {
      return res.status(401).json({ message: "who are you baby" });
    }
    const response = await patchTasksService(
      body,
      req.user.user_id,
      projectId,
      taskId
    );
    res.status(200).json({
      message: "product updated successfully",
      data: response,
    });
  } catch (error: any) {
    res.status(200).json({ message: error.message });
  }
};

export const deleteTasks = async (
  req: Request<{ taskId: string; projectId: string }>,
  res: Response
) => {
  try {
    const params = deleteTaskSchema.safeParse(req.params);
    const taskId = req.params.taskId;
    const projectId = req.params.projectId;
    if (req.user === undefined) {
      return res.status(400).json({
        message: "token is not active",
      });
    }
    if (!taskId || !projectId) {
      res.status(400).json({ message: "data from params not founded" });
    }
    if (!params.success) {
      return res.status(400).json({
        message: "karoche oshibka",
      });
    }
    const response = await deleteTaskService(
      req.user.user_id,
      req.params.projectId,
      req.params.taskId
    );

    return res.status(200).json({
      message: "task deleted successfully",
      data: response,
    });
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};
