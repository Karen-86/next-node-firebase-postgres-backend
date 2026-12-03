import createError from "#root/lib/utils/createError.js";
const isOwner = async (req, res, next) => {
    if (!req.user)
        return next(createError("Profile not found", 404));
    if (!req.foundUser)
        return next(createError("User not found", 404));
    const isOwner = req.user.id.toString() === req.foundUser.id.toString();
    if (!isOwner)
        return next(createError("You are not the owner", 403));
    next();
};
export default isOwner;
//# sourceMappingURL=isOwner.middleware.js.map