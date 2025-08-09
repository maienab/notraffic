import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import polygonRoutes from "./routes/polygon.routes.js";
import { initDatabase } from "./config/init-db.js";

dotenv.config();

const app = express();
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: CORS_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/polygon", polygonRoutes);

export { app, initDatabase };
