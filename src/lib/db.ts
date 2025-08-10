import mongoose from "mongoose";

type Connection = {
  isConnected?: number;
};

const connection: Connection = {};

async function connectDB(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already connected to database");
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI!, {});

    connection.isConnected = db.connections[0].readyState;

    console.log("DB connected successfully");
  } catch (error) {
    console.log(
      `Error connecting database: ${
        error instanceof Error ? error.message : ""
      }`
    );

    process.exit(1);
  }
}

export default connectDB;
