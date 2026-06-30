const express = require("express");
const router = express.Router();

const { 
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    getMyJobs,
} = require("../controllers/jobController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", getJobs);

router.get(
    "/my-jobs",
    protect,
    authorize("employer"),
    getMyJobs
);

router.post("/", protect, authorize("employer"), createJob);

router.get("/:id" , getJobById);

router.patch(
    "/:id",
    protect,
    authorize("employer"),
    updateJob
);

router.delete(
    "/:id",
    protect,
    authorize("employer"),
    deleteJob
);

module.exports = router;