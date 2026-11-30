import "./src/config/env.js";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = Number(process.env.PORT || 5000);

connectDB().catch((error) => {
  console.error("Database connection error:", error.message);
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`LoyaNox API listening on port ${PORT}`);
  });
}

export default app;