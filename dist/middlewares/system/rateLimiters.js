import rateLimit from "express-rate-limit";
// Standard rate limit for general API endpoints.
export const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 min
    max: 300,
    //   keyGenerator: (req) => req.user?._id || req.ip,
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: "Too many requests. Please try again in a few minutes.",
        });
    },
});
// Strict rate limit for sensitive operations and endpoints.
export const strictLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15min,
    max: 30,
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: "Too many requests. Please try again later.",
        });
    },
});
// Applied before authentication; limits requests by IP address.
// export const publicLimiter = rateLimit({
//   windowMs: 1 * 60 * 1000,
//   max: 100,
// });
// Applied after authentication; limits requests by authenticated user ID.
// goes after isAuthenticated middleware
// export const userLimiter = rateLimit({
//   windowMs: 1 * 60 * 1000,
//   max: 300,
//   keyGenerator: (req) => req.user?.id ?? req.ip,
// });
//# sourceMappingURL=rateLimiters.js.map