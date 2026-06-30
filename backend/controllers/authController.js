const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {

    try {
        const {name, email, password, role} = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message : "Please provide all required fields."
            });
        }
    
        const existingUser = await User.findOne({email});

        if (existingUser) {
            return res.status(400).json({
                message : "User already exists."
            });
        } 
    
        const hashedPassword  = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            role
        });

        await user.save();

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            }
        });
    }
    catch (error) {
        console.error(error);

        if (error.code === 11000) {
            return res.status(400).json({
                message: "User already exists."
            });
        }

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const loginUser = async (req, res) => {
    try {
        const {email,password} = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message : "Please provide email and password."
            });
        }
        const user = await User.findOne({email});

        if (!user) {
            return res.status(400).json({
                message : "Invalid email or password."
            });
        }

        const isMatch = await bcrypt.compare(password , user.password);

        if (!isMatch) {
            return res.status(400).json({
                message : "Invalid email or password."
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        return res.status(200).json({
            message : "Login successful!",
            token,
            user : {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json ({
            message : "Internal server error."
        });
    }
};

const getProfile = async (req,res) => {
    try {
        return res.status(200).json({
            user: req.user,
        });
    } catch(error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        let allowedFields = [];

        if (user.role === "student") {
            allowedFields = [
                "name",
                "college",
                "graduationYear"
            ];
        } else if (user.role === "employer") {
            allowedFields = [
                "name",
                "companyName",
                "companyWebsite"
            ];
        }

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                user[field] = req.body[field];
            }
        }

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully.",
            user :  {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
        });

    } catch (error) {
        console.error(error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message,
            });
        }

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
};

const uploadResume = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a resume.",
            });
        }

        user.resume = req.file.path;

        await user.save();

        return res.status(200).json({
            message: "Resume uploaded successfully.",
            resume: user.resume,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
};

const uploadProfilePicture = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a profile picture.",
            });
        }

        user.profilePicture = req.file.path;

        await user.save();

        return res.status(200).json({
            message: "Profile picture uploaded successfully.",
            profilePicture: user.profilePicture,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error.",
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    uploadResume,
    uploadProfilePicture
};