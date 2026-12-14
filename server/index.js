
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");

const app = express();
const PORT = 5000;

const uploadFolder = path.join(__dirname, "uploads");
const outputFolder = path.join(__dirname, "outputs");

fs.mkdirSync(uploadFolder, { recursive: true });
fs.mkdirSync(outputFolder, { recursive: true });

app.use(cors());
app.use(express.json());
app.use("/outputs", express.static(outputFolder));

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, uploadFolder);
  },
  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const name = `${Date.now()}-${file.fieldname}${extension}`;
    callback(null, name);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (file.mimetype.startsWith("video/")) {
      callback(null, true);
    } else {
      callback(new Error("Only video files are allowed."));
    }
  },
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Shoot to Edit backend is running.",
  });
});

app.post(
  "/api/edit",
  upload.fields([
    { name: "originalVideo", maxCount: 1 },
    { name: "referenceVideo", maxCount: 1 },
  ]),
  (req, res) => {
    const original = req.files?.originalVideo?.[0];
    const reference = req.files?.referenceVideo?.[0];

    if (!original || !reference) {
      return res.status(400).json({
        error: "Please upload both original and reference videos.",
      });
    }

    const outputName = `${Date.now()}-edited.mp4`;
    const outputPath = path.join(outputFolder, outputName);

    const ffmpeg = spawn("ffmpeg", [
      "-y",
      "-i", original.path,
      "-vf",
      "eq=contrast=1.05:brightness=0.02:saturation=1.1,scale=1280:-2",
      "-c:v", "libx264",
      "-preset", "veryfast",
      "-crf", "23",
      "-c:a", "aac",
      "-b:a", "128k",
      "-movflags", "+faststart",
      outputPath,
    ]);

    let errorMessage = "";

    ffmpeg.stderr.on("data", (data) => {
      errorMessage += data.toString();
    });

    ffmpeg.on("error", (error) => {
      console.error("FFmpeg could not start:", error);

      res.status(500).json({
        error: "Could not start FFmpeg. Check your FFmpeg installation.",
      });
    });

    ffmpeg.on("close", (code) => {
      if (res.headersSent) return;

      if (code === 0 && fs.existsSync(outputPath)) {
        return res.json({
          status: "success",
          message: "Your video has been processed successfully.",
          outputUrl: `http://localhost:${PORT}/outputs/${outputName}`,
        });
      }

      console.error("FFmpeg processing failed:", errorMessage);

      return res.status(500).json({
        error: "Video processing failed. Please check the video format.",
      });
    });
  }
);

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  res.status(400).json({
    error: error.message || "An upload error occurred.",
  });
});

app.listen(PORT, () => {
  console.log(`Shoot to Edit backend running at http://localhost:${PORT}`);
});
