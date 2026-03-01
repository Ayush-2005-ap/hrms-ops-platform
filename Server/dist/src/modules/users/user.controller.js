"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const user_service_1 = require("./user.service");
const createUser = async (req, res) => {
    try {
        const { name, email, password, roleName, mentorId } = req.body;
        if (!name || !email || !password || !roleName) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be provided",
            });
        }
        const user = await (0, user_service_1.createUserService)({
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
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.createUser = createUser;
