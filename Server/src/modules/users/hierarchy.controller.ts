import { Response } from "express";
import { AuthRequest } from "../../common/middleware/auth.middleware";
import {
  getUserProfile,
  getMyTeam,
  getHierarchyTree,
} from "./hierarchy.service";

export const profile = async (req: AuthRequest, res: Response) => {
  const data = await getUserProfile(req.user.userId);
  res.json({ success: true, data });
};

export const myTeam = async (req: AuthRequest, res: Response) => {
  const data = await getMyTeam(req.user.userId);
  res.json({ success: true, data });
};

export const hierarchy = async (req: AuthRequest, res: Response) => {
  const data = await getHierarchyTree(req.user.userId);
  res.json({ success: true, data });
};