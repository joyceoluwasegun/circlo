import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import {connectDB} from "./lib/db.js";
import cors from "cors";



import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import {ENV} from "./lib/env.js";
import {app, server} from "./lib/socket.js";

const _dirname = path.resolve();

const PORT = ENV.PORT || 3000;

app.use(cors({origin:ENV.CLIENT_URL, credentials:true}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());


app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

console.log("Current directory:", _dirname);
console.log(
  "Frontend build path:",
  path.join(_dirname, "../frontend/dist")
);
console.log("NODE_ENV:", ENV.NODE_ENV);

//make  for deployment
if (ENV.NODE_ENV === "production"){
    app.use(express.static(path.join(_dirname, "../frontend/dist")));


app.get("*", (req, res) => {
    res.sendFile(path.join(_dirname, "../frontend", "dist", "index.html"));
});

}

server.listen(PORT, () => {
    console.log(`server is running on port: ${PORT}`);
    connectDB();
});