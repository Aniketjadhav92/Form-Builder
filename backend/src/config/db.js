import mongoose from "mongoose";
import { seedPlans } from "./planSeed.js";

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not configured.");
  await mongoose.connect(uri);
  await seedPlans();
  console.log("Connected to MongoDB and verified subscription plans.");
}
