import User from "../model/User.js";
import bcrypt from "bcryptjs";
import {generateToken} from "../lib/utilis.js";
import {ENV} from "../lib/env.js";
import { sendWelcomeEmail } from "../emails/emailHandler.js";
import cloudinary from "../lib/cloudinary.js";


 export const signup = async(req, res) => {
    const { fullName, email, password } = req.body
    try{
        if(!fullName || !email || !password){
            return res.status(400).json({ message: "All fields are required" });
        }
        
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%&*?]).{8,}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message:
                "Password must be at least 8 characters long and contain an uppercase letter, a lowercase letter, a number, and a special character.",
            });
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
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePicture: newUser.profilePicture,
            });

            try{
                await sendWelcomeEmail(savedUser.email, savedUser.fullName, ENV.CLIENT_URL);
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

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    // never tell the client which one is incorrect: password or email

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid credentials" });

    generateToken(user._id, res);

    res.status(200).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePicture: user.profilePicture,
    });
  } catch (error) {
    console.error("Error in login controller:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = (_, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ message: "Logged out successfully" });
};


export const updateProfile = async (req, res) => {
  let uploadResponse;

  try {
    const { profilePicture } = req.body;

    if (!profilePicture) {
      return res.status(400).json({
        message: "Profile Picture is required",
      });
    }

    const userId = req.user._id;

    // Get the user's existing profile picture details
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Upload the new profile picture
    uploadResponse = await cloudinary.uploader.upload(profilePicture);

    // Save the new picture URL and public ID
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        profilePicture: uploadResponse.secure_url,
        profilePicturePublicId: uploadResponse.public_id,
      },
      { new: true }
    );

    // Delete the previous profile picture
    if (user.profilePicturePublicId) {
      try {
        await cloudinary.uploader.destroy(
          user.profilePicturePublicId
        );
      } catch (deleteError) {
        console.log("Error deleting old profile picture:", deleteError);
      }
    }

    res.status(200).json(updatedUser);

  } catch (error) {
    // Remove the newly uploaded image if the update fails
    if (uploadResponse?.public_id) {
      await cloudinary.uploader.destroy(uploadResponse.public_id)
        .catch((deleteError) =>
          console.log("Error cleaning up new image:", deleteError)
        );
    }

    console.log("Error in update profile:", error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
};

  