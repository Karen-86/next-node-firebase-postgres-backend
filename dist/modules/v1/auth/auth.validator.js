import Joi from "joi";
export const registerSchema = Joi.object({
    displayName: Joi.string().min(3).allow(""),
    photoURL: Joi.string().allow(""),
});
//# sourceMappingURL=auth.validator.js.map