const express = require("express");
const multer = require("multer");
const path = require("path");
const { generateResumePDF } = require("../services/pdfService");
const { extractTextFromPDF } = require("../utils/parser");
const { optimizeResume } = require("../services/aiService");
const { fillResumeTemplate } = require("../services/templateService");
const { generatePDFfromHTML } = require("../services/htmlPdfService");
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    const filePath = req.file.path;

    const text = await extractTextFromPDF(filePath);

    res.json({
      message: "File uploaded & parsed successfully",
      extractedText: text, 
    });
  } catch (error) {
     console.error("PDF PARSE ERROR:", error);
    res.status(500).json({ error: "Error parsing PDF" });
  }
});
router.post("/job-description", (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required" });
    }

    res.json({
      message: "Job description received successfully",
      jobDescription,
    });
  } catch (error) {
    res.status(500).json({ error: "Error processing job description" });
  }
});

router.post("/optimize-resume", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({
        error: "resumeText and jobDescription are required",
      });
    }

    const optimizedResume = await optimizeResume(resumeText, jobDescription);

    res.json({
      message: "Resume optimized successfully",
      optimizedResume,
    });
  } catch (error) {
    console.error("OPENAI ERROR:", error);
    res.status(500).json({ error: "Error optimizing resume" });
  }
});


router.post("/generate-resume", upload.single("resume"), async (req, res) => {
  try {
    const jobDescription = req.body.jobDescription;

    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required" });
    }

    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required" });
    }

    const filePath = req.file.path;
    const resumeText = await extractTextFromPDF(filePath);

    const optimizedResumeData = await optimizeResume(resumeText, jobDescription);

    const htmlContent = fillResumeTemplate(optimizedResumeData);

    const outputFileName = `optimized-resume-${Date.now()}.pdf`;
    const outputPath = path.join("uploads", outputFileName);

    await generatePDFfromHTML(htmlContent, outputPath);

    res.json({
      message: "Resume generated successfully",
      optimizedResume: optimizedResumeData,
      downloadUrl: `http://localhost:5000/uploads/${outputFileName}`,
    });
  } catch (error) {
    console.error("GENERATE RESUME ERROR:", error);
    res.status(500).json({ error: "Error generating resume" });
  }
});
module.exports = router;