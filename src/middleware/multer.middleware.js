import multer from "multer";

// Set up storage configuration for multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Specify the destination directory for uploaded files
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    // set the filename for the uploaded file

    cb(null, `$(Date.now())-${file.originalname}`);
  },
});

// Create the multer instance with the storage configuration
const upload = multer({ storage });
