import admin from "firebase-admin";
import { adminAuth } from "#root/lib/firebase/config/firebaseAdmin.js";
import asyncHandler from "#root/lib/utils/asyncHandler.js";
import express, {} from "express";
import { prisma } from "#root/lib/prisma.js";
import createError from "#root/lib/utils/createError.js";
// /* ---------- CURRENT USER ---------- */
// @GET: /users/me | middlewares: limiter, isAuthenticated, loadCurrentUser
const getCurrentUser = asyncHandler(async (req, res, next) => {
    const me = req.user;
    res.status(200).json({
        success: true,
        message: "Profile found successfully",
        data: me,
    });
});
// @PATCH: /users/me | middlewares: limiter, isAuthenticated, validate, loadCurrentUser
const updateCurrentUser = asyncHandler(async (req, res, next) => {
    if (!req.user)
        throw createError("Profile not found", 404);
    const updatedUser = await prisma.user.update({
        where: {
            id: req.user.id,
        },
        data: {
            ...req.filteredBody,
        },
    });
    res.status(200).json({
        success: true,
        message: "user updated successfully",
        data: updatedUser,
    });
});
// @PATCH: /users/me/email | middlewares: strictLimiter, isAuthenticated, loadCurrentUser
const updateCurrentUserEmail = asyncHandler(async (req, res, next) => {
    if (!req.authUser)
        throw createError("Unauthorized", 401);
    if (!req.user)
        throw createError("Profile not found", 404);
    if (!req.authUser.email)
        throw createError("Email missing from authentication token", 400);
    const user = await prisma.user.update({
        where: { id: req.user.id },
        data: {
            email: req.authUser.email,
        },
    });
    res.status(200).json({
        success: true,
        message: "Email updated successfully",
        data: user,
    });
});
// @DELETE: /users/me | middlewares: strictLimiter, isAuthenticated, loadCurrentUser
const deleteCurrentUser = asyncHandler(async (req, res, next) => {
    if (!req.user)
        return next(createError("Profile not found", 404));
    const deletedUser = await prisma.user.delete({
        where: {
            id: req.user.id,
        },
    });
    await adminAuth.deleteUser(req.user.authId);
    res.status(200).json({
        success: true,
        message: "Profile deleted successfully",
        data: deletedUser,
    });
});
// /* ---------- ANY USER ---------- */
// @GET: /users/getUsers | middlewares: limiter
const getUsers = asyncHandler(async (req, res, next) => {
    const users = await prisma.user.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });
    res.status(200).json({
        success: true,
        message: "users found successfully",
        data: users,
    });
});
// @GET: /users/getUsers/:id | middlewares: limiter, isAuthenticated, loadUser
const getUser = asyncHandler(async (req, res, next) => {
    const targetUser = req.foundUser;
    res.status(200).json({
        success: true,
        message: "user found successfully",
        data: targetUser,
    });
});
// @PATCH: /users/:id/roles | middlewares: limiter, isAuthenticated, validate, loadCurrentUser, loadUser, checkRoleHierarchy
const updateUserRoles = asyncHandler(async (req, res, next) => {
    // if (fields.roles.includes("superAdmin")) throw createError("Action forbidden: insufficient privileges.");
    if (!req.foundUser)
        return next(createError("User not found", 404));
    if (!req.filteredBody)
        return next(createError("Invalid request data", 400));
    const updatedUser = await prisma.user.update({
        where: {
            id: req.foundUser.id,
        },
        data: {
            roles: req.filteredBody.roles,
        },
    });
    res.status(200).json({
        success: true,
        message: "user updated successfully",
        data: updatedUser,
    });
});
// @DELETE: /users/:id | middlewares: strictLimiter, isAuthenticated, loadCurrentUser, loadUser, checkRoleHierarchy
const deleteUser = asyncHandler(async (req, res, next) => {
    if (!req.foundUser)
        return next(createError("User not found", 404));
    await adminAuth.deleteUser(req.foundUser.authId);
    const deletedUser = await prisma.user.delete({
        where: {
            id: req.foundUser.id,
        },
    });
    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser,
    });
});
export { getUsers, getUser, updateCurrentUser, deleteUser, updateUserRoles, getCurrentUser, deleteCurrentUser, updateCurrentUserEmail, };
//# sourceMappingURL=users.controller.js.map