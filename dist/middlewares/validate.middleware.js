import createError from "#root/lib/utils/createError.js";
const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body || {}, {
            abortEarly: false,
        });
        if (error)
            return next(createError(error.details[0]?.message || "Invalid request data", 400));
        req.filteredBody = value;
        next();
    };
};
export default validate;
//# sourceMappingURL=validate.middleware.js.map