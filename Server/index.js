import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectDB from "./config/connectDB.js";
import authRoutes from "./Routes/auth.route.js";
const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  const startedAt = Date.now();
  res.on("finish", () => {
    console.log(
      `${res.statusCode} ${req.method} ${req.path} ${Date.now() - startedAt}ms`,
    );
  });
  next();
});

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => res.send("Hello World!"));
app.use("/api/auth", authRoutes);

app.use((err, req, res, next) => {
  const errorDetails = err instanceof Error ? err.stack : String(err);
  console.error(`Request error: ${req.method} ${req.path}\n${errorDetails}`);

  if (res.headersSent) return next(err);

  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 600
    ? err.status
    : 500;
  return res.status(status).json({
    success: false,
    message: status < 500 ? "Invalid request" : "Server error",
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server on ${PORT}`));
  } catch (err) {
    console.error("Failed to start:", err.message);
    process.exit(1);
  }
};

startServer();