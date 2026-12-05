import "./src/config/env.js";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = Number(process.env.PORT || 5000);

let dbPromise = null;

function ensureDB() {
  if (!dbPromise) {
    dbPromise = connectDB().catch((err) => {
      dbPromise = null; // allow retry on next request if it failed
      throw err;
    });
  }
  return dbPromise;
}

if (!process.env.VERCEL) {
  ensureDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`LoyaNox API listening on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Database connection error:", error.message);
    });
}

export default async function handler(req, res) {
  try {
    await ensureDB();
  } catch (error) {
    console.error("Database connection error:", error.message);
    return res.status(500).json({ error: "Database connection failed" });
  }
  return app(req, res);
}