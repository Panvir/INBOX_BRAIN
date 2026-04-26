import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import analyzeRoutes from "./routes/analyze.js";
import messageRoutes from "./routes/message.js";
import uploadRoutes from "./routes/upload.js";
import { initDb } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
  })
);
app.use(express.json({ limit: "2mb" }));

app.get("/", (_req, res) => {
  res.json({ status: "Inbox Brain API is running" });
});

app.use("/", messageRoutes);
app.use("/", analyzeRoutes);
app.use("/", uploadRoutes);

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database setup failed:", error);
    process.exit(1);
  });
