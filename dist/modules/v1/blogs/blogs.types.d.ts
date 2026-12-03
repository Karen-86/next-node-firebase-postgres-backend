import type { BlogStatus } from "#root/generated/prisma/client.js";
export type CreateBlogInput = {
    status?: BlogStatus;
    slug: string;
    title: string;
    description?: string;
    content?: string;
    metaTitle?: string;
    metaDescription?: string;
    images?: {
        [key: string]: string;
    }[];
};
export type UpdateBlogInput = Partial<CreateBlogInput>;
//# sourceMappingURL=blogs.types.d.ts.map