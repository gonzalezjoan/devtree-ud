import mongoose from "mongoose";
import colors from 'colors';

export const connectDB = async () => {
  try {
    const {connection} = await mongoose.connect(process.env.MONGO_URL)
    const url = `${connection.host}:${connection.port}`
    console.log(colors.cyan.bold(`Database connected at: ${url}`))
  } catch (e) {
    console.log(colors.red.bold (`Database error conenection:, ${e.message}`))
    process.exit(1)
  }
} 