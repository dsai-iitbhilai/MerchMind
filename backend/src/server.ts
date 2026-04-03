import generateRoutes from "./routes/generate";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import projectRoutes from "./routes/project";
import generateRoutes from "./routes/generate";

export const startServer = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_, res) => {
    res.json({ status: "OK" });
  });

  app.use("/api/generate", generateRoutes);

  // 🔐 Auth routes
  app.use("/api/auth", authRoutes);

  // 📦 Project routes
  app.use("/api/projects", projectRoutes);

    app.use("/api/generate", generateRoutes);

  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
  });
};
