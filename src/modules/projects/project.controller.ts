import { Request, Response } from "express";
import {
  createProjectSchema,
  updateProjectSchema,
} from "./project.schema";
import {
  createProjectService,
  deleteProjectService,
  getProjectService,
  updateProjectService,
} from "./project.service";

export const createProject = async (
  req: Request<{}, {}, { title: string; description: string }>,
  res: Response
) => {
  try {
    const body = createProjectSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({
        message:
          "что то пошло не так с данными наверное название или описание продукта короткий",
      });
    }
    if (req.user === undefined) {
      return res.status(400).json({
        message: "возможно время токена истек",
      });
    }
    const response = await createProjectService(
      req.user.user_id,
      body.data.title,
      body.data.description
    );
    return res.status(200).json({
      message: "успешно создано",
      status: "success",
      data: response,
    });
  } catch (error) {
    throw error;
  }
};

export const getProject = async (req: Request, res: Response) => {
  if (req.user === undefined) {
    return res.status(400).json({
      message: "возможно время вашего сеанса окончено",
    });
  }
  const response = await getProjectService(req.user.user_id);
  return res.status(200).json({
    message: "вот ваши проекты",
    status: "success",
    data: response,
  });
};

export const updateProject = async (
  req: Request<
    { projectId: string },
    {},
    { title: string; description: string }
  >,
  res: Response
) => {
  try {
    const params = req.params.projectId;
    const body = updateProjectSchema.safeParse(req.body);
    if (!params) {
      return res.status(400).json({
        message: "данные о проекте не найдены",
      });
    }
    if (!body.success) {
      return res.status(400).json({
        message: "данные для обновление не найдено",
      });
    }
    if (req.user === undefined) {
      return res.status(400).json({
        messsage: "возможно ваша время сессии уже истек",
      });
    }
    const response = await updateProjectService(
      req.user.user_id,
      params,
      body.data
    );
    return res.status(200).json({
      message: "данные успешно обновлены",
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const deleteProject = async (
  req: Request<{ projectId: string }>,
  res: Response
) => {
  if (!req.params.projectId) {
    return res.status(400).json({
      message: "данные для удаления не найдены",
    });
  }
  if (req.user === undefined) {
    return res.status(400).json({
      message: "возможно срок ващего сеанса истек",
    });
  }
  const response = await deleteProjectService(
    req.params.projectId,
    req.user.user_id
  );
  return res.status(201).json({
    message: "проект успешно удален",
    status: "success",
    data: response,
  });
};
