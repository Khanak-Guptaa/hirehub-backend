const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/resumes");
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "_" + file.originalname);
    },
});

const resumeUpload = multer({
    storage,

    fileFilter: function (req, file, cb) {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed."));
        }
    },

    limits: {
        fileSize: 5 * 1024 * 1024,
    },
});

module.exports = resumeUpload;