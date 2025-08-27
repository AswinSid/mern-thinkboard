import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected Sucessfully");
  } catch (error) {
    console.error("Error conecting to the MongoDB", error);
    process.exit(1);
  }
};
