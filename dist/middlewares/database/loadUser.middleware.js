import createError from "#root/lib/utils/createError.js";
import { prisma } from "#root/lib/prisma.js";
const loadUser = ({ allowMissingUser = false, getUserId = () => { } } = {}) => async (req, res, next) => {
    const id = getUserId(req) || req.params.id;
    if (!id)
        return next(createError("Invalid ID", 400));
    const foundUser = await prisma.user.findUnique({ where: { id } });
    if (!foundUser && allowMissingUser)
        return next();
    if (!foundUser)
        return next(createError("User not found", 404));
    req.foundUser = foundUser;
    next();
};
export default loadUser;
//# sourceMappingURL=loadUser.middleware.js.map