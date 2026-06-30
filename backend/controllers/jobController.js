const mongoose = require("mongoose");
const Job = require("../models/Job");

const createJob = async (req, res) => {
    try {
        const {
            title,
            description,
            location,
            salary,
            jobType,
            experienceLevel,
            skills,
        } = req.body;

        if (
            !title ||
            !description || 
            !location ||
            !salary || 
            !jobType ||
            !experienceLevel
        ) {
            return res.status(400).json({
                message: "Please provide all required fields.",
            });
        }

        const job = new Job({
            title,
            description,
            location,
            salary,
            jobType,
            experienceLevel,
            skills,
            createdBy: req.user._id,
        });

        await job.save();

        return res.status(201).json({
            message: "Job created successfully.",
            job,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

const getJobs = async(req,res) => {
    try {
        const {
            search,
            location,
            jobType,
            experienceLevel,
            page = 1,
            limit = 10,
        } = req.query;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            return res.status(400).json({
                message: "Page must be a positive integer.",
            });
        }

        if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100) {
            return res.status(400).json({
                message: "Limit must be an integer between 1 and 100.",
            });
        }
        
        const skip = (pageNumber - 1) * limitNumber;
        
        const filter = {};
        
        if (location) {
            filter.location = location;
        }

        if (jobType) {
            filter.jobType = jobType;
        }

        if (experienceLevel) {
            filter.experienceLevel = experienceLevel;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i",
            };
        }

        const totalJobs = await Job.countDocuments(filter);
        const totalPages = Math.ceil(totalJobs / limitNumber);
        const jobs = await Job.find(filter)
        .sort({createdAt: -1})
        .skip(skip)
        .limit(limitNumber)
        .populate(
            "createdBy",
            "name companyName profilePicture"
        );

        res.status(200).json({
            page: pageNumber,
            limit: limitNumber,
            totalJobs,
            totalPages,
            jobs,
        });

    } catch(error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error."
        });
    }
};

const getJobById = async (req, res) => {
    try {

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID.",
            });
        }

        const job = await Job.findById(req.params.id).populate(
            "createdBy",
            "name companyName profilePicture"
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        return res.status(200).json(job);

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
        });
    }
};

const updateJob = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID",
            });
        }

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        if (!job.createdBy.equals(req.user._id)) {
            return res.status(403).json({
                message: "You can only update your own jobs",
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,    
            }
        );

        return res.status(200).json(updatedJob);
    
    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
        });
    }
};

const deleteJob = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid job ID",
            });
        }

        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
            });
        }

        if (!job.createdBy.equals(req.user._id)) {
            return res.status(403).json({
                message: "You are not authorized to delete this job",
            });
        }

        await Job.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Job deleted successfully.",
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ 
            createdBy: req.user._id,
        });

        return res.status(200).json(jobs);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server Error",
        });
    }
};

module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    getMyJobs,
};