import mongoose from "mongoose";
import ENV from "../lib/env.js";

export const connectDB = async () => {
    try {
        const { Mongoose_URI } = ENV;
        if (!Mongoose_URI) throw new Error("Mongoose_URL is not set");

        const conn =await mongoose.connect(ENV.Mongoose_URI);
        console.log("MONGOOSE CONNECTED", conn.connection.host);
    }   catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);// 1 status code means fail, 0 means success
    }
}
