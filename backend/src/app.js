import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import authRoutes from "./routes/auth.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import postRoutes from "./routes/post.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

dotenv.config();

/**
 * Create and configure the Express application.
 * @returns {import("express").Express} Configured Express app.
 */
const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/posts", postRoutes);
  app.use("/api/posts/:postId/comments", commentRoutes);

  app.use(errorMiddleware);

  return app;
};

const app = createApp();
const port = Number(process.env.PORT || 5000);

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API running on port ${port}`);
  });
}

export default app;
