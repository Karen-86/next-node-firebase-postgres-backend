import createError from "#root/lib/utils/createError.js";
import asyncHandler from "#root/lib/utils/asyncHandler.js";
import { prisma } from "#root/lib/prisma.js";
import { BlogStatus, Prisma } from "#root/generated/prisma/client.js";
import { slugify } from "#root/lib/utils/formatters.js";
// @GET: /blogs | middlewares: -
const getBlogs = asyncHandler(async (req, res, next) => {
    const { authorId, limit, sort, order } = req.query;
    let queryOptions = {};
    if (authorId)
        queryOptions.where = { authorId };
    if (sort) {
        queryOptions.orderBy = {
            createdAt: order === "asc" ? "asc" : "desc",
        };
    }
    if (limit) {
        queryOptions.take = Math.min(Number(limit), 50);
    }
    const blogs = await prisma.blog.findMany({
        ...queryOptions,
        include: {
            author: true,
        },
    });
    res.status(200).json({
        success: true,
        message: "blogs found successfully",
        data: blogs,
    });
});
// @GET: /blogs/:id | middlewares: limiter, isAuthenticated,  loadResource
const getBlog = asyncHandler(async (req, res, next) => {
    const blog = req.foundBlog;
    res.status(200).json({
        success: true,
        message: "blog found successfully",
        data: blog,
    });
});
// @GET: /blogs/slug/:id | middlewares: limiter
const getBlogBySlug = asyncHandler(async (req, res, next) => {
    const slug = req.params.slug;
    if (typeof slug !== "string")
        return next(createError("Invalid slug", 400));
    const blog = await prisma.blog.findUnique({
        where: {
            slug: slug,
            // status: "PUBLISHED",
        },
        include: {
            author: true,
        },
    });
    if (!blog)
        return next(createError("Blog not found", 404));
    res.status(200).json({
        success: true,
        message: "Blog found successfully",
        data: blog,
    });
});
// STANDARD
// @POST: /blogs | middlewares: limiter, isAuthenticated, validate, loadCurrentUser
// const createBlog = asyncHandler(async (req, res, next) => {
//   if (!req.user) throw createError("Profile not found", 404);
//   const fields = req.filteredBody as CreateBlogInput;
//   const createdBlog = await prisma.blog.create({
//     data: {
//       ...fields,
//       slug: slugify(fields.title.slice(0, 80)),
//       author: {
//         connect: {
//           id: req.user.id,
//         },
//       },
//     },
//   });
//   res.status(201).json({
//     success: true,
//     message: "Blog created successfully",
//     data: createdBlog,
//   });
// });
// WITH MAX LIMIT BLOGS
// @POST: /blogs | middlewares: limiter, isAuthenticated, validate, loadCurrentUser
const createBlog = asyncHandler(async (req, res, next) => {
    if (!req.user)
        throw createError("Profile not found", 404);
    const fields = req.filteredBody;
    const createdBlog = await prisma.$transaction(async (tx) => {
        const count = await tx.blog.count({
            where: {
                authorId: req.user.id,
            },
        });
        if (count >= 10)
            throw createError("Maximum of 10 blogs allowed", 400);
        return await tx.blog.create({
            data: {
                ...fields,
                slug: slugify(fields.title.slice(0, 80)),
                author: {
                    connect: {
                        id: req.user.id,
                    },
                },
            },
        });
    }, {
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
    });
    res.status(201).json({
        success: true,
        message: "Blog created successfully",
        data: createdBlog,
    });
});
// @PATCH: /blogs/:id | middlewares: limiter, isAuthenticated, validate, loadCurrentUser, loadResource, isResourceOwner
const updateBlog = asyncHandler(async (req, res, next) => {
    if (!req.foundBlog)
        throw createError("Blog not found", 404);
    const fields = req.filteredBody;
    const updatedBlog = await prisma.blog.update({
        where: {
            id: req.foundBlog.id,
        },
        data: {
            ...fields,
        },
    });
    res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        data: updatedBlog,
    });
});
// @DELETE: /blogs/:id | middlewares: limiter, isAuthenticated, loadCurrentUser, loadResource, loadUser, checkRoleHierarchy
const deleteBlog = asyncHandler(async (req, res, next) => {
    if (!req.foundBlog)
        throw createError("Blog not found", 404);
    const deletedBlog = await prisma.blog.delete({
        where: {
            id: req.foundBlog.id,
        },
    });
    res.status(200).json({
        success: true,
        message: "Blog deleted successfully",
        data: deletedBlog,
    });
});
export { getBlogs, getBlog, getBlogBySlug, createBlog, updateBlog, deleteBlog };
//# sourceMappingURL=blogs.controller.js.map