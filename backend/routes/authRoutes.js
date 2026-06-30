const express = require("express");
const router = express.Router();

const {protect} = require("../middleware/authMiddleware");

const resumeUpload = require("../middleware/resumeUploadMiddleware");
const profilePictureUpload = require("../middleware/profilePictureUploadMiddleware");
const { 
    registerUser, 
    loginUser,
    getProfile,
    updateProfile,
    uploadResume,
    uploadProfilePicture
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile" , protect , getProfile);
router.patch("/profile" , protect , updateProfile);
router.patch(
    "/resume",
    protect,
    resumeUpload.single("resume"),
    uploadResume
);

router.patch(
    "/profile-picture",
    protect,
    profilePictureUpload.single("profilePicture"),
    uploadProfilePicture
);
module.exports = router;
