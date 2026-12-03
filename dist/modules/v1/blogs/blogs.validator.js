import Joi from "joi";
const statuses = ["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"];
export const createBlogSchema = Joi.object({
    status: Joi.string().valid(...statuses),
    slug: Joi.string().min(3).max(80),
    metaTitle: Joi.string().min(3).max(80),
    metaDescription: Joi.string().min(3).max(160),
    title: Joi.string().min(3).max(80).required(),
    description: Joi.string().min(15).max(500),
    content: Joi.string().max(100000),
    images: Joi.array()
        .max(3)
        .items(Joi.object({
        id: Joi.string().required(),
        url: Joi.string().required(), // uri.max(2048)
        alt: Joi.string().max(250).allow('').required(),
    }))
    // .unique("url"),
}).options({ abortEarly: false });
export const updateBlogSchema = Joi.object({
    status: Joi.string().valid(...statuses),
    slug: Joi.string().min(3).max(80),
    metaTitle: Joi.string().allow("").min(3).max(80),
    metaDescription: Joi.string().allow("").min(3).max(160),
    title: Joi.string().min(3).max(80),
    description: Joi.string().allow("").min(15).max(500),
    content: Joi.string().allow("").max(100000),
    images: Joi.array()
        .max(3)
        .items(Joi.object({
        id: Joi.string().required(),
        url: Joi.string().required(), // uri().max(2048)
        alt: Joi.string().max(250).allow('').required(),
    }))
    // .unique("url"),
})
    .min(1)
    .options({ abortEarly: false });
//# sourceMappingURL=blogs.validator.js.map