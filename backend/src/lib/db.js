import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn =await mongoose.connect(process.env.Mongoose_URL);
        console.log("MONGOOSE CONNECTED", conn.connection.host);
    }   catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);// 1 status code means fail, 0 means success
    }
}
