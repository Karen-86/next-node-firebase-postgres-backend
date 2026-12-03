import express, {} from "express";
import { Prisma } from "#root/generated/prisma/client.js";
function error(err, req, res, next) {
    console.error(err.stack);
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        // Unique constraint violation
        if (err.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "A record with this value already exists",
                data: null,
            });
        }
        // Record not found for an operation
        if (err.code === "P2025") {
            return res.status(404).json({
                success: false,
                message: "Record not found",
                data: null,
            });
        }
    }
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        // status: err.statusCode || 500,
        data: err.data || null,
    });
    console.error(`Error: ${err}`);
}
export default error;
//# sourceMappingURL=error.middleware.js.map