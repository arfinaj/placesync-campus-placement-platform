
import express from "express";
import multer from "multer";

const router = express.Router();

console.log("RESUME ROUTES FILE LOADED");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.post("/analyze", upload.single("resume"), async (req, res) => {
  console.log("1. Express received resume analysis request");

  try {
    const { job_description } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a resume PDF.",
      });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        message: "Only PDF files are accepted.",
      });
    }

    if (
      typeof job_description !== "string" ||
      !job_description.trim()
    ) {
      return res.status(400).json({
        message: "Job description is required.",
      });
    }

    const formData = new FormData();

    formData.append(
      "resume",
      new Blob([req.file.buffer], {
        type: "application/pdf",
      }),
      req.file.originalname
    );

    formData.append("job_description", job_description);

    console.log("2. Sending request to Python API");

   const RESUME_ENGINE_URL = process.env.RESUME_ENGINE_URL;

if (!RESUME_ENGINE_URL) {
  throw new Error("RESUME_ENGINE_URL is not configured.");
}

const response = await fetch(
  `${RESUME_ENGINE_URL}/analyze`,
  {
    method: "POST",
    body: formData,
  }
);

    console.log("3. Python responded with status:", response.status);

    const responseText = await response.text();

    console.log("4. Python response:", responseText);

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error("Python API returned an invalid JSON response.");
    }

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.json(data);

  } catch (error) {
    console.error("Resume analysis failed:", error.stack || error);

    return res.status(503).json({
      message: "Resume analysis service is unavailable. Please try again.",
    });
  }
}
);
console.log("REQUEST REACHED RESUME ROUTE");

export default router;
