import express from "express";
import {
  getUsers,
  getCurrentUser,
  getUser,
  updateCurrentUser,
  deleteCurrentUser,
  updateUserRoles,
  deleteUser,
  updateCurrentUserEmail,
} from "#root/modules/v1/users/users.controller.js";
import isAuthenticated from "#root/middlewares/authentication/isAuthenticated.middleware.js";
import loadUser from "#root/middlewares/database/loadUser.middleware.js";
import loadCurrentUser from "#root/middlewares/database/loadCurrentUser.middleware.js";
import checkRoleHierarchy from "#root/middlewares/authorization/checkRoleHierarchy.middleware.js";
import { limiter, strictLimiter } from "#root/middlewares/system/rateLimiters.js";
import { updateCurrentUserSchema, updateUserRolesSchema } from "#root/modules/v1/users/users.validator.js";
import isOwner from "#root/middlewares/authorization/isOwner.middleware.js";
import validate from "#root/middlewares/validate.middleware.js";

const router = express.Router();

// router.use(isAuthenticated);

// /* ---------- CURRENT USER ---------- */

// Register specific routes (e.g. /me) before dynamic routes (e.g. /:id)
// to prevent Express from matching them as route parameters.
router.get("/me", limiter, isAuthenticated, loadCurrentUser, getCurrentUser);
router.patch("/me", limiter, isAuthenticated, validate(updateCurrentUserSchema), loadCurrentUser, updateCurrentUser);
router.patch("/me/email", strictLimiter, isAuthenticated, loadCurrentUser, updateCurrentUserEmail);
router.delete("/me", strictLimiter, isAuthenticated, loadCurrentUser, deleteCurrentUser);

// /* ---------- ANY USER ---------- */

router.get("/", limiter, getUsers);
router.get("/:id", limiter, isAuthenticated, loadUser(), getUser);
// router.patch("/:id", limiter, validate(updateUserSchema), loadCurrentUser, loadUser(), checkRoleHierarchy(), updateUser);
router.patch(
  "/:id/roles",
  limiter,
  isAuthenticated,
  validate(updateUserRolesSchema),
  loadCurrentUser,
  loadUser(),
  checkRoleHierarchy(),
  updateUserRoles,
);
router.delete("/:id", strictLimiter, isAuthenticated, loadCurrentUser, loadUser(), checkRoleHierarchy(), deleteUser);

export default router;
