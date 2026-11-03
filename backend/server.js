import "./src/config/env.js";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = Number(process.env.PORT || 5000);

try {
  await connectDB();
  app.listen(PORT, () => console.log(`LoyaNox API listening on port ${PORT}`));
} catch (error) {
  console.error("Backend startup failed:", error.message);
  process.exit(1);
}
