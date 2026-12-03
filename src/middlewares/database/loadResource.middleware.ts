import createError from "#root/lib/utils/createError.js";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "#root/lib/prisma.js";

type Options = {
  reqKey?: string;
  resourceName: string;
  allowMissingResource?: boolean;
  getResourceId?: (req: Request) => string | null | undefined;
};

const loadResource =
  ({
    reqKey = "foundResource",
    resourceName,
    allowMissingResource = false,
    getResourceId = () => undefined,
  }: Options) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const id = getResourceId(req) || req.params.id;

    if (!id) return next(createError("Invalid ID", 400));

    const resource = await (prisma as any)[resourceName].findUnique({
      where: {
        id: id,
      },
    });

    if (!resource && allowMissingResource) return next();
    if (!resource) return next(createError(`${resourceName} not found`, 404));

    (req as any)[reqKey] = resource;

    next();
  };

export default loadResource;
