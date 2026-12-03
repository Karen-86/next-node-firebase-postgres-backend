import createError from "#root/lib/utils/createError.js";
import { prisma } from "#root/lib/prisma.js";
const loadCurrentUser = async (req, res, next) => {
    if (!req.authUser)
        return next(createError("Unauthorized", 401));
    const user = await prisma.user.findUnique({ where: { authId: req.authUser.uid } });
    // if (!user) return next(createError("Session expired or user no longer exists", 401));
    if (!user)
        return next(createError("Profile not found", 404));
    req.user = user;
    next();
};
export default loadCurrentUser;
//# sourceMappingURL=loadCurrentUser.middleware.js.map