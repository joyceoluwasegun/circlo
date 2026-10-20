import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const { MONGOOSE_URI } = process.env;
        if (!MONGOOSE_URI) throw new error("Mongoose_URL is not set")

        const conn =await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("MONGOOSE CONNECTED", conn.connection.host);
    }   catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);// 1 status code means fail, 0 means success
    }
}
