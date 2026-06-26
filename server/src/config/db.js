import mongoose from "mongoose";
import dns from "node:dns";
let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add it to server/.env (see .env.example)."
    );
  }

  if (isConnected) return mongoose.connection;

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log(`[db] connected → ${mongoose.connection.name}`);
  } catch (err) {
    console.error("[db] connection failed:", err.message);
    throw err;
  }

  mongoose.connection.on("disconnected", () => {
    isConnected = false;
    console.warn("[db] disconnected");
  });

  return mongoose.connection;
}