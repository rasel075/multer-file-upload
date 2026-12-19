
const fs = require("fs");
const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

// Automatically create uploads folder
const uploadDir = path.join(__dirname, "uploads");

fs.mkdirSync(uploadDir, { recursive: true });

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Multer storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

// Multer configuration
const upload = multer({
    storage: storage
});

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Single file upload
app.post("/single", upload.single("file"), (req, res) => {
    res.send("Single file uploaded successfully!");
});

// Multiple file upload
app.post("/multiple", upload.array("files", 5), (req, res) => {
    res.send("Multiple files uploaded successfully!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
