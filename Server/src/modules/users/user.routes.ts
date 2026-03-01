import { Router } from "express";
import { createUser } from "./user.controller";
import { authenticate, authorize } from "../../common/middleware/auth.middleware";
import { profile, myTeam, hierarchy } from "./hierarchy.controller";

const router = Router();

router.post(
  "/create",
  authenticate,
  authorize("SUPER_ADMIN", "HR"),
  createUser
);

router.get("/me", authenticate, profile);
router.get("/my-team", authenticate, myTeam);
router.get("/hierarchy", authenticate, hierarchy);

export default router;