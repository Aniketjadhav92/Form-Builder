import mongoose from "mongoose";
import { seedPlans } from "./planSeed.js";

const globalForDb = globalThis;

if (!globalForDb.__mongoConnection) {
  globalForDb.__mongoConnection = { promise: null, seeded: false };
}

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not configured.");

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!globalForDb.__mongoConnection.promise) {
    globalForDb.__mongoConnection.promise = mongoose
      .connect(uri)
      .then(async (conn) => {
        if (!globalForDb.__mongoConnection.seeded) {
          await seedPlans();
          globalForDb.__mongoConnection.seeded = true;
        }
        console.log("Connected to MongoDB and verified subscription plans.");
        return conn;
      })
      .catch((err) => {
        globalForDb.__mongoConnection.promise = null;
        throw err;
      });
  }

  return globalForDb.__mongoConnection.promise;
}