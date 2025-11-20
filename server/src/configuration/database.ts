import mongoose from 'mongoose';

const uri = "mongodb+srv://rajithawanninayake_db_user:TXI6gO9e2BfNc3Qz@cluster-drw.zjrzloi.mongodb.net/tododb?appName=Cluster-drw";

const connectDB = async () => {
    
  try {
    const conn = await mongoose.connect(String(process.env.MONGO_URI || uri), {
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

export default connectDB;