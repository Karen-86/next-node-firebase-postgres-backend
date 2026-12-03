import type { Request, Response, NextFunction, RequestHandler } from "express";
import type { ObjectSchema } from "joi";
import createError from "#root/lib/utils/createError.js";

const validate = (schema: ObjectSchema): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body || {}, {
      abortEarly: false,
    });

    if (error) return next(createError(error.details[0]?.message || "Invalid request data", 400));

    req.filteredBody = value;
    next();
  };
};

export default validate;
