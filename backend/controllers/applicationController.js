const Application = require("../models/Application");
const Job = require("../models/Job");
const mongoose = require("mongoose");

const applyForJob = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.jobId)) {
            return res.status(400).json({
                message: "Invalid job ID",
            });
        }

        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        const existingApplication = await Application.findOne({
            student: req.user._id,
            job: req.params.jobId,
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You have already applied for this job",
            });
        }

        const application = new Application({
            student: req.user._id,
            job: req.params.jobId,
        });

        await application.save();

        return res.status(201).json(application);

    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            student: req.user._id,
        }).populate({
            path: "job",
            select: "title location salary jobType experienceLevel createdBy",

            populate: {
                path: "createdBy",
                select: "companyName",
            },
        });

        return res.status(200).json(applications);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

const getJobApplications = async (req,res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.jobId)) {
            return res.status(400).json({
                message: "Invalid job ID."
            });
        }

        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found."
            });
        }

        if (!job.createdBy.equals(req.user._id)) {
            return res.status(403).json({
                message: "You are not authorised to view these applications."
            });
        }

        const applications = await Application.find({
            job: req.params.jobId,
        }).populate(
            "student",
            "name email college graduationYear profilePicture"
        );

        return res.status(200).json(applications);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error."
        });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.applicationId)) {
            return res.status(400).json({
                message: "Invalid application ID",
            });
        }

        const application = await Application.findById(req.params.applicationId);

        if (!application) {
            return res.status(404).json({
                message: "Application not found",
            });
        }

        const job = await Job.findById(application.job);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        if (!job.createdBy.equals(req.user._id)) {
            return res.status(403).json({
                message: "Not authorized to update this application",
            });
        }

        const { status } = req.body;
        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Accepted or Rejected",
            });
        }

        application.status = status;

        await application.save();

        return res.status(200).json({
            message: "Application status updated successfully",
            application,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus,
};