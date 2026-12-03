import createError from "#root/lib/utils/createError.js";
import { prisma } from "#root/lib/prisma.js";
const loadResource = ({ reqKey = "foundResource", resourceName, allowMissingResource = false, getResourceId = () => undefined, }) => async (req, res, next) => {
    const id = getResourceId(req) || req.params.id;
    if (!id)
        return next(createError("Invalid ID", 400));
    const resource = await prisma[resourceName].findUnique({
        where: {
            id: id,
        },
    });
    if (!resource && allowMissingResource)
        return next();
    if (!resource)
        return next(createError(`${resourceName} not found`, 404));
    req[reqKey] = resource;
    next();
};
export default loadResource;
//# sourceMappingURL=loadResource.middleware.js.map