import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI not found in .env.local");

  try {
    await mongoose.connect(uri, {
      dbName: "mineshe_project",  // DB CREATED HERE
    });

    isConnected = true;
    console.log("MongoDB Connected ✔");
  } catch (err) {
    console.error("DB Connection Error ❌:", err);
  }
}
