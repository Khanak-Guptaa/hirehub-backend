const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String ,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    password : {
        type: String,
        required: true
    },

    role : {
        type: String,
        required: true,
        enum: ["student" , "employer"] 
    },

    college : {
        type: String,
        trim: true
    },

    graduationYear : {
        type: Number
    },

    companyName : {
        type: String,
        trim: true
    },

    companyWebsite : {
        type: String,
        trim: true
    },

    profilePicture : {
        type: String
    },

    resume : {
        type: String
    },
},

{
        timestamps: true
}
);

const User = mongoose.model("User" , userSchema);
module.exports = User;