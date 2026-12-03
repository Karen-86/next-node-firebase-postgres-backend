import createError from "#root/lib/utils/createError.js";
import type { Request, Response, NextFunction } from "express";

type Options = {
  getOwnerId: (req: Request) => string | null | undefined;
};

const isResourceOwner =
  ({ getOwnerId }: Options) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return next(createError("Profile not found", 404));

    const ownerId = getOwnerId(req);

    const isResourceOwner = req.user.id === ownerId;
    if (!isResourceOwner) return next(createError(`You are not the owner of this resource`, 403));

    next();
  };

export default isResourceOwner;
