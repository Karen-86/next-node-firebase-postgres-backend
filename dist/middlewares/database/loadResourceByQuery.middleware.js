// import createError from "#root/lib/utils/createError.js";
// import type { Request, Response, NextFunction } from "express";
// import { prisma } from "#root/lib/prisma.js";
export {};
// type Options = {
//   reqKey?: string;
//   resourceName: string;
//   allowMissingResource?: boolean;
//   getQueryOptions: (req: Request) => any;
// };
// const loadResourceByQuery =
//   ({
//     reqKey = "foundResource",
//     resourceName,
//     allowMissingResource = false,
//     getQueryOptions,
//   }: Options) =>
//   async (req: Request, res: Response, next: NextFunction) => {
//     const resource = await (prisma as any)[resourceName].findUnique(getQueryOptions(req));
//     if (!resource && allowMissingResource) return next();
//     if (!resource) return next(createError(`${resourceName} not found`, 404));
//     (req as any)[reqKey] = resource;
//     next();
//   };
// export default loadResourceByQuery;
// THIS IS TOO MUCH VERBOSE
//# sourceMappingURL=loadResourceByQuery.middleware.js.map