import admin from "firebase-admin";
import { db } from "#root/lib/firebase/config/firebaseAdmin.js";
import asyncHandler from "#root/lib/utils/asyncHandler.js";
import createError from "#root/lib/utils/createError.js";
import { FieldValue } from "firebase-admin/firestore";
import { prisma } from "#root/lib/prisma.js";
import type { UserRole } from "#root/generated/prisma/client.js";

// @POST: /auth/register | middlewares: isAuthenticated, validate
const register = asyncHandler(async (req, res, next) => {
  if (!req.authUser) throw createError("Unauthorized", 401);
  if (!req.authUser.email) throw createError("Email missing from authentication token", 400);

  const duplicate = await prisma.user.findUnique({ where: { authId: req.authUser.uid } });

  if (duplicate) throw createError("DB User already exists", 409);

  const newUser = {
    authId: req.authUser.uid,
    email: req.authUser.email,
    photoURL: req.filteredBody?.photoURL || "",
    displayName: req.filteredBody?.displayName || "user_" + Math.random().toString(36).substring(2, 8),
    roles: ["user"]  as UserRole[],
  };

  const user = await prisma.user.create({ data: newUser });

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: user,
  });
});

// @POST	/auth/register
// @POST	/auth/login
// @POST	/auth/logout
// @POST	/auth/refresh
// @POST	/auth/forgot-password
// @POST	/auth/reset-password
// @POST	/auth/verify-email


export { register };
