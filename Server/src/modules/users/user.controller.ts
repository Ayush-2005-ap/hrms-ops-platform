import { Request, Response } from "express";
import { createUserService } from "./user.service";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, roleName, mentorId } = req.body;

    if (!name || !email || !password || !roleName) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const user = await createUserService({
      name,
      email,
      password,
      roleName,
      mentorId,
    });

    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};