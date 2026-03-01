import express, { Response } from "express";
import cors from "cors";
import authRoutes from './modules/auth/auth.routes'
import { authenticate, authorize, AuthRequest } from "./common/middleware/auth.middleware";
import userRoutes from './modules/users/user.routes'

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/v1/health", (req, res) => {
    res.json({ message: "HR Ops Platform Running " });
});

// Public routes
app.use("/api/v1/auth", authRoutes);

// Protected route example (Requires valid token)
app.get(
  "/api/v1/protected",
  authenticate,
  authorize("SUPER_ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "You accessed a protected route ",
    });
  }
);

app.use("/api/v1/users", userRoutes);

export default app;