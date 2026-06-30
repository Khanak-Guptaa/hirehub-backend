const multer = require("multer");

const errorHandler = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                message: "File size cannot exceed 5MB.",
            });
        }

        return res.status(400).json({
            message: err.message,
        });

    } else if (err.message === "Only PDF files are allowed." || err.message === "Only JPEG, PNG and WEBP files are allowed.") {
        return res.status(400).json({
            message: err.message,
        });
        
    } else {
        return res.status(500).json({
            message: "Something went wrong.",
        });
    }
};

module.exports = errorHandler;