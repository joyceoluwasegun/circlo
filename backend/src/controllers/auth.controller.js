 import User from "../model/user.js";
import bcrypt from "bcryptjs";
import {generateToken} from "../lib/utilis.js";
import {ENV} from "../lib/env.js";
import { sendWelcomeEmail } from "../emails/emailHandler.js";
  
 export const signup = async(req, res) => {
    const { fullName, email, password } = req.body
    try{
        if(!fullName || !email || !password){
            return res.status(400).json({ message: "All fields are required" });
        }
        if(password.length < 6){
            return res.status(400).json({message: "Password must be at least 6 characters long"});
        }
        // check if emails are valid using regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Please provide a valid email address" });
        }
        // to check if user already existed
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message: "User with this email already exists"});
        }
        const salt =  await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            fullName,
            email, 
            password: hashedPassword

        })
        if(newUser){
            //before code rabbit
            //generateToken(newUser.id, res);
            //await newUser.save();
            
            //after code rabbit
            //persist the user to the database and generate a token
        const savedUser = await newUser.save();
        generateToken(savedUser._id, res);

            res.status(201).json({
                _id: savedUser._id,
                fullName: savedUser.fullName,
                email: savedUser.email,
                profilePicture: savedUser.profilePicture
            });

            try{
                await sendWelcomeEmail(savedUser.email, savedUser.fullName, ENV.Clieent_URL);
            }catch (error) {
                console.error('Failed to send welcome email:', error);
            }
        }   else{
            res.status(400).json({message:"invalid user data"});
        }
    }   catch (error) {
        console.error("Error during controller signup:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}; 
