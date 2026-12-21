import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectDB from "./config/ConnectDB.js";
import authRoutes from "./Routes/auth.route.js";
import userRoutes from "./Routes/user.routes.js";
import publicRoutes from "./Routes/public.routes.js";

import { AppError } from "./errors/AppError.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  const startedAt = Date.now();
  res.on("finish", () => {
    console.log(
      `${res.statusCode} ${req.method} ${req.path} ${Date.now() - startedAt}ms`
    );
  });
  next();
});

// 👇 body parser FIRST
app.use(express.json());
app.use(cookieParser());

// 👇 then public routes with their own CORS
app.use("/api/public", cors({ origin: "*" }), publicRoutes);

// 👇 then the rest
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.get("/", (_req, res) => res.send("Hello World!"));
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

app.use((err, req, res, next) => {
  const errorDetails = err instanceof Error ? err.stack : String(err);
  console.error(`Request error: ${req.method} ${req.path}\n${errorDetails}`);

  if (res.headersSent) return next(err);

  const status =
    Number.isInteger(err.status) && err.status >= 400 && err.status < 600
      ? err.status
      : 500;
  let message;
  if (err instanceof AppError) {
    message = err.message;
  } else if (process.env.NODE_ENV === "production") {
    message = status < 500 ? "Invalid request" : "Server error";
  } else {
    message = err instanceof Error ? err.message : String(err);
  }

  return res.status(status).json({ success: false, message });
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