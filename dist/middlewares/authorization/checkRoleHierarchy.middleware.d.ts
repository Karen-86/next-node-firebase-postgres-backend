import type { Request, Response, NextFunction } from "express";
declare const checkRoleHierarchy: ({ allowOwner, roleHierarchy, allowMissingUser }?: {
    allowMissingUser?: boolean | undefined;
    allowOwner?: boolean | undefined;
    roleHierarchy?: {
        user: number;
        moderator: number;
        admin: number;
        superAdmin: number;
    } | undefined;
}) => (req: Request, res: Response, next: NextFunction) => void;
export default checkRoleHierarchy;
//# sourceMappingURL=checkRoleHierarchy.middleware.d.ts.map