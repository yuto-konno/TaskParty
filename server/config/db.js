import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log('Group8MongoDB connected: ' + conn.connection.host);
  } catch (error) {
    console.error('Group8MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
