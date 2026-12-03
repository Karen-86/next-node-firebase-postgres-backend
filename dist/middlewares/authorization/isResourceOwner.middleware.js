import createError from "#root/lib/utils/createError.js";
const isResourceOwner = ({ getOwnerId }) => (req, res, next) => {
    if (!req.user)
        return next(createError("Profile not found", 404));
    const ownerId = getOwnerId(req);
    const isResourceOwner = req.user.id === ownerId;
    if (!isResourceOwner)
        return next(createError(`You are not the owner of this resource`, 403));
    next();
};
export default isResourceOwner;
//# sourceMappingURL=isResourceOwner.middleware.js.map