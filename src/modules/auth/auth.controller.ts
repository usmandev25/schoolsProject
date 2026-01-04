import { Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.schema";
import {
  getMeService,
  loginService,
  logoutService,
  refresh_token_service,
  registerService,
} from "./auth.service";

export const register = async (
  req: Request<{}, {}, { user_name: string; email: string; password: string }>,
  res: Response
) => {
  try {
    const body = registerSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({
        message: "Validation Error",
        errors: body.error.flatten().fieldErrors,
      });
    }
    const response = await registerService(body.data);
    res.status(201).json({
      message: "User created",
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(error.status || 500).json({
      message: error.message || "Server error",
    });
  }
};

export const login = async (
  req: Request<{}, {}, { email: string; password: string }>,
  res: Response
) => {
  try {
    const body = loginSchema.safeParse(req.body);

    if (!body.success) {
      return res.status(400).json({
        message: "Validation Error",
        errors: body.error.flatten().fieldErrors,
      });
    }
    const response = await loginService(body.data?.email, body.data.password);
    res.status(200).json({
      message: "Login successfully",
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(error.status || 500).json({
      message: error.message || "Server error",
    });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const user_id = req.user!.user_id;
    console.log("this user_id", user_id);
    const response = await getMeService(user_id);
    res.status(201).json({
      message: "Your welcome",
      success: true,
      data: response,
    });
  } catch (error) {
    res.status(401).send("error");
  }
};

export const refresh_token = async (
  req: Request<{}, {}, { refresh_token: string }>,
  res: Response
) => {
  try {
    const { refresh_token } = req.body;
    if (!refresh_token)
      return res.status(400).json({ message: "No token provided" });
    const response = await refresh_token_service(refresh_token);
    res.status(201).json({
      message: "access token updated successfully",
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};

export const logout = async (
  req: Request<{}, {}, { refresh_token: string }>,
  res: Response
) => {
  try {
    const { refresh_token } = req.body;
    if (!refresh_token) {
      res.status(401).json({
        message: "token is not found",
      });
    }
    const response = logoutService(refresh_token);
    res.status(201).json({
      message: "token is deleted successfully",
      status: "success",
      data: response,
    });
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};
