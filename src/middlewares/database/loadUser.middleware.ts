import createError from "#root/lib/utils/createError.js";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "#root/lib/prisma.js";

type Options = {
  getUserId?: (req: Request) => string | null | undefined
  allowMissingUser?: boolean;
};

const loadUser =
  ({ allowMissingUser = false, getUserId = () => {} }: Options = {}) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const id = getUserId(req) || (req.params.id as string);
    if (!id) return next(createError("Invalid ID", 400));

    const foundUser = await prisma.user.findUnique({ where: { id } });

    if (!foundUser && allowMissingUser) return next();
    if (!foundUser) return next(createError("User not found", 404));

    req.foundUser = foundUser;

    next();
  };

export default loadUser;
