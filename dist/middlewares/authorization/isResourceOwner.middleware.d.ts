import type { Request, Response, NextFunction } from "express";
type Options = {
    getOwnerId: (req: Request) => string | null | undefined;
};
declare const isResourceOwner: ({ getOwnerId }: Options) => (req: Request, res: Response, next: NextFunction) => void;
export default isResourceOwner;
//# sourceMappingURL=isResourceOwner.middleware.d.ts.map