const express = require("express");

const router = express.Router();

const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus,
} = require("../controllers/applicationController");

const {
    protect,
    authorize,
} = require("../middleware/authMiddleware");

router.get(
    "/my-applications",
    protect,
    authorize("student"),
    getMyApplications
);

router.post(
    "/:jobId",
    protect,
    authorize("student"),
    applyForJob
);

router.get(
    "/job/:jobId",
    protect,
    authorize("employer"),
    getJobApplications
);

router.patch(
    "/:applicationId",
    protect,
    authorize("employer"),
    updateApplicationStatus
);

module.exports = router;