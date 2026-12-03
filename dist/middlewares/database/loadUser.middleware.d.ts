import type { Request, Response, NextFunction } from "express";
type Options = {
    getUserId?: (req: Request) => string | null | undefined;
    allowMissingUser?: boolean;
};
declare const loadUser: ({ allowMissingUser, getUserId }?: Options) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export default loadUser;
//# sourceMappingURL=loadUser.middleware.d.ts.map