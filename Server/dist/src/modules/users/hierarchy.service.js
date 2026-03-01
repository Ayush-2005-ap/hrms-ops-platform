"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHierarchyTree = exports.getMyTeam = exports.getUserProfile = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// 1️⃣ Get profile with mentor
const getUserProfile = async (userId) => {
    return prisma.user.findUnique({
        where: { id: userId },
        include: {
            role: true,
            mentor: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
    });
};
exports.getUserProfile = getUserProfile;
// 2️⃣ Get direct team members
const getMyTeam = async (userId) => {
    return prisma.user.findMany({
        where: {
            mentorId: userId,
        },
        include: {
            role: true,
        },
    });
};
exports.getMyTeam = getMyTeam;
// 3️⃣ Recursive hierarchy builder
const getHierarchyTree = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            role: true,
        },
    });
    if (!user)
        return null;
    const children = await prisma.user.findMany({
        where: { mentorId: userId },
    });
    const childTrees = await Promise.all(children.map((child) => (0, exports.getHierarchyTree)(child.id)));
    return {
        id: user.id,
        name: user.name,
        role: user.role.name,
        children: childTrees,
    };
};
exports.getHierarchyTree = getHierarchyTree;
