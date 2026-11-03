import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/error.middleware.js";

const app = express();
const allowedOrigins = String(process.env.CLIENT_URL || "http://localhost:5173").split(",").map((origin) => origin.trim()).filter(Boolean);

app.disable("x-powered-by");
app.use(cors({ origin: allowedOrigins, credentials: false }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: false, limit: "2mb" }));
app.get("/health", (req, res) => res.json({ status: "ok", service: "loyanox-api", timestamp: new Date().toISOString() }));
app.use(routes);
app.use(notFound);
app.use(errorHandler);
export default app;
