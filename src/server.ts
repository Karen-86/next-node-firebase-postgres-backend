import express from "express";
// import dotenv from "dotenv";
// dotenv.config({ quiet: true });
import "dotenv/config";
import error from "#root/middlewares/system/error.middleware.js";
import notFound from "#root/middlewares/system/notFound.middleware.js";
import cors from "cors";
import routes from "#root/routes/index.js";
import logger from "#root/middlewares/system/logger.middleware.js";

// import { fileURLToPath } from "url";
// import { dirname, join } from "path";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server is running",
  });
});

app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({extended:true, limit: '2mb'}))
// app.use(cookieParser());
// app.use("/public-route", express.static(join(__dirname, "public")));

app.use(logger);

// Root
app.get("/", (req, res) => {
 res.send("Welcome to My API")
});

// API routes
app.use("/api/v1", routes);

// Error handlers
app.use(error);
app.use(notFound);

const PORT = process.env.PORT || 8001;

app.listen(PORT, () => {
  console.log(`Running in ${process.env.NODE_ENV} mode`);
  console.log(`Server running on port ${PORT}`);
});
