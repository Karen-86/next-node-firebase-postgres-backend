import createError from "#root/lib/utils/createError.js";
import type { Request, Response, NextFunction } from "express";
import type { UserRole } from "#root/generated/prisma/client.js";

const hierarchy = {
  user: 1,
  moderator: 2,
  admin: 3,
  superAdmin: 4,
};

const getHighestRoleLevel = (roles: UserRole[] = [], roleHierarchy: Record<UserRole, number> = hierarchy) => {
  return roles.reduce((max, role) => Math.max(max, roleHierarchy[role] ?? 0), 0);
};

const checkRoleHierarchy =
  ({ allowOwner = false, roleHierarchy = hierarchy, allowMissingUser = false } = {}) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return next(createError("Profile not found", 404));
    if (!req.foundUser && !allowMissingUser) return next(createError("User not found", 404));

    const actingUser = req.user;
    const targetUser = req.foundUser;
    
    // 1. if target user dont exist allow superior user to proceed
    if (!targetUser) {
      if (getHighestRoleLevel(actingUser.roles, roleHierarchy) > 1) return next();
      return next(createError("Forbidden: insufficient role level.", 403));
    }

    // 2. allow owner to proceed
    if (allowOwner && actingUser.id.toString() === targetUser.id.toString()) return next();

    const actingLevel = getHighestRoleLevel(actingUser.roles, roleHierarchy);
    const targetLevel = getHighestRoleLevel(targetUser.roles, roleHierarchy);

    // 3. allow superior user to proceed
    if (actingLevel > targetLevel) return next();

    return next(createError("Action forbidden: insufficient role level.", 403));
  };

export default checkRoleHierarchy;
