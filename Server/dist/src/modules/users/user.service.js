"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserService = void 0;
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
const createUserService = async (data) => {
    // 1️⃣ Check if user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email: data.email },
    });
    if (existingUser) {
        throw new Error("User with this email already exists");
    }
    // 2️⃣ Validate role
    const role = await prisma.role.findUnique({
        where: { name: data.roleName },
    });
    if (!role) {
        throw new Error("Invalid role provided");
    }
    // 3️⃣ Get company (for now single company system)
    const company = await prisma.company.findFirst();
    if (!company) {
        throw new Error("Company not found");
    }
    // 4️⃣ Validate mentor (if provided)
    if (data.mentorId) {
        const mentorExists = await prisma.user.findUnique({
            where: { id: data.mentorId },
        });
        if (!mentorExists) {
            throw new Error("Provided mentor does not exist");
        }
    }
    // 5️⃣ Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);
    // 6️⃣ Create user
    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword,
            roleId: role.id,
            companyId: company.id,
            mentorId: data.mentorId || null,
            isVerified: false,
        },
        include: {
            role: true,
        },
    });
    // 7️⃣ Return safe response (NO PASSWORD)
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role.name,
        mentorId: user.mentorId,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
    };
};
exports.createUserService = createUserService;
