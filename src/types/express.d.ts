import type { DecodedIdToken } from "firebase-admin/auth";
import type { User, Blog } from "#root/generated/prisma/client.js";

declare global {
  namespace Express {
    interface Request {
      authUser?: DecodedIdToken;
      user?: User;
      foundUser?: User;
      foundBlog?: Blog;
      filteredBody?: { [key: string]: any };
    }
  }
}

export {};
