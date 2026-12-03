import createError from "#root/lib/utils/createError.js";
import { adminAuth } from "#root/lib/firebase/config/firebaseAdmin.js";
import type { Request, Response, NextFunction } from "express";

const isAuthenticated = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  let token = authHeader && authHeader.split(" ")[1];

  if (!token) return next(createError("Unauthorized", 401));

  req.authUser = await adminAuth.verifyIdToken(token);
  next();
};

export default isAuthenticated;
