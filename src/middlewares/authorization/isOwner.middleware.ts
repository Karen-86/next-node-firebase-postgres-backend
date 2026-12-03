import createError from "#root/lib/utils/createError.js";
import type { Request, Response, NextFunction } from "express";

const isOwner = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) return next(createError("Profile not found", 404));
  if (!req.foundUser) return next(createError("User not found", 404));

  const isOwner = req.user.id.toString() === req.foundUser.id.toString();

  if (!isOwner) return next(createError("You are not the owner", 403));

  next();
};

export default isOwner;


