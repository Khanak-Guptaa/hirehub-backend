const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/profilePictures");
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "_" + file.originalname);
    },
});

const profilePictureUpload = multer({
    storage,

    fileFilter: function (req, file, cb) {
        if (file.mimetype === "image/jpeg" || 
            file.mimetype === "image/png" || 
            file.mimetype === "image/webp"
        ) {
            cb(null, true);
        } else {
            cb(new Error("Only JPEG, PNG and WEBP files are allowed."));
        }
    },

    limits: {
        fileSize: 2 * 1024 * 1024,
    },
});

module.exports = profilePictureUpload;