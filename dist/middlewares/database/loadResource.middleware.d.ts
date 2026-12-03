import type { Request, Response, NextFunction } from "express";
type Options = {
    reqKey?: string;
    resourceName: string;
    allowMissingResource?: boolean;
    getResourceId?: (req: Request) => string | null | undefined;
};
declare const loadResource: ({ reqKey, resourceName, allowMissingResource, getResourceId, }: Options) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export default loadResource;
//# sourceMappingURL=loadResource.middleware.d.ts.map