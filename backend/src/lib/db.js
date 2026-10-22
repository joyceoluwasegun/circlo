import mongoose from "mongoose";
import {ENV} from "./env.js";

export const connectDB = async () => {
    try {
        const { MONGOOSE_URI } = ENV;
        if (!MONGOOSE_URI) throw new Error("MONGOOSE_URI is not set");

        const conn =await mongoose.connect(ENV.MONGOOSE_URI);
        console.log("MONGOOSE CONNECTED", conn.connection.host);
    }   catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);// 1 status code means fail, 0 means success
    }
}
