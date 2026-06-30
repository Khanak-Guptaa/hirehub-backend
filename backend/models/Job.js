const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

    title: {
    type: String,
    required: true,
    trim: true
    },

    description: {
        type: String,
        required: true,
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    salary: {
        type: Number,
        required: true,
    },
    jobType: {
        type: String,
        enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
        required: true,
    },

    experienceLevel: {
        type: String,
        enum: ["Entry", "Mid", "Senior"],
        required: true,
    },

    skills: [String],

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

}, {
        timestamps: true,
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;