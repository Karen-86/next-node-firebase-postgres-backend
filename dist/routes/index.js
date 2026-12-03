import express from "express";
import authRouter from "#root/modules/v1/auth/auth.routes.js";
import usersRouter from "#root/modules/v1/users/users.routes.js";
import blogsRouter from "#root/modules/v1/blogs/blogs.routes.js";
const router = express.Router();
router.use("/auth", authRouter);
router.use("/users", usersRouter);
router.use("/blogs", blogsRouter);
export default router;
//# sourceMappingURL=index.js.map