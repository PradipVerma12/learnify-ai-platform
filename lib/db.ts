import mongoose from "mongoose"

const MONGODB_URI = "your_mongodb_connection_string"

export async function connectDB() {
  if (mongoose.connection.readyState >= 1) return

  return mongoose.connect(MONGODB_URI)
}