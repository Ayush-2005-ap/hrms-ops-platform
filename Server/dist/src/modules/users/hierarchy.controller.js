"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hierarchy = exports.myTeam = exports.profile = void 0;
const hierarchy_service_1 = require("./hierarchy.service");
const profile = async (req, res) => {
    const data = await (0, hierarchy_service_1.getUserProfile)(req.user.userId);
    res.json({ success: true, data });
};
exports.profile = profile;
const myTeam = async (req, res) => {
    const data = await (0, hierarchy_service_1.getMyTeam)(req.user.userId);
    res.json({ success: true, data });
};
exports.myTeam = myTeam;
const hierarchy = async (req, res) => {
    const data = await (0, hierarchy_service_1.getHierarchyTree)(req.user.userId);
    res.json({ success: true, data });
};
exports.hierarchy = hierarchy;
