"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const auth_middleware_1 = require("./common/middleware/auth.middleware");
const user_routes_1 = __importDefault(require("./modules/users/user.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get("/api/v1/health", (req, res) => {
    res.json({ message: "HR Ops Platform Running " });
});
// Public routes
app.use("/api/v1/auth", auth_routes_1.default);
// Protected route example (Requires valid token)
app.get("/api/v1/protected", auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)("SUPER_ADMIN"), (req, res) => {
    res.json({
        success: true,
        message: "You accessed a protected route ",
    });
});
app.use("/api/v1/users", user_routes_1.default);
exports.default = app;
