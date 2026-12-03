import express from "express";
import {
  getBlogs,
  getBlog,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
} from "#root/modules/v1/blogs/blogs.controller.js";
import isAuthenticated from "#root/middlewares/authentication/isAuthenticated.middleware.js";
import loadCurrentUser from "#root/middlewares/database/loadCurrentUser.middleware.js";
import loadUser from "#root/middlewares/database/loadUser.middleware.js";
import { limiter } from "#root/middlewares/system/rateLimiters.js";
import validate from "#root/middlewares/validate.middleware.js";
import { createBlogSchema, updateBlogSchema } from "#root/modules/v1/blogs/blogs.validator.js";
import loadResource from "#root/middlewares/database/loadResource.middleware.js";
import isResourceOwner from "#root/middlewares/authorization/isResourceOwner.middleware.js";
import checkRoleHierarchy from "#root/middlewares/authorization/checkRoleHierarchy.middleware.js";
import createError from "#root/lib/utils/createError.js";

const router = express.Router();
router.use(limiter);

router.get("/", getBlogs);

router.get("/:id", isAuthenticated, loadResource({ resourceName: "blog", reqKey: "foundBlog" }), getBlog);

router.get("/slug/:slug", getBlogBySlug);

router.post("/", isAuthenticated, validate(createBlogSchema), loadCurrentUser, createBlog);

router.patch(
  "/:id",
  isAuthenticated,
  validate(updateBlogSchema),
  loadCurrentUser,
  loadResource({ resourceName: "blog", reqKey: "foundBlog" }),
  isResourceOwner({ getOwnerId: (req) => req.foundBlog?.authorId }),
  updateBlog,
);

router.delete(
  "/:id",
  isAuthenticated,
  loadCurrentUser,
  loadResource({ resourceName: "blog", reqKey: "foundBlog" }),
  loadUser({ allowMissingUser: true, getUserId: (req) => req.foundBlog?.authorId }),
  checkRoleHierarchy({ allowMissingUser: true, allowOwner: true }),
  deleteBlog,
);

export default router;
