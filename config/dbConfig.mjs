import dotenv from "dotenv";
import mongoose from "mongoose";

// # config ;
dotenv.config({ quiet: true });

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.CLUSTER_API_URL);
    console.log("[+] connected to cluster successfully [+]");
  } catch (err) {
    console.log("Error trying to connect to cluster ", err);
  }
};

export default connectDb;
