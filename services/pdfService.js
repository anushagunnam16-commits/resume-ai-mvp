const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generateResumePDF = (resumeText, outputPath) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      margin: 50,
      size: "A4",
    });

    const stream = fs.createWriteStream(outputPath);

    doc.pipe(stream);

    doc
      .font("Times-Roman")
      .fontSize(11)
      .text(resumeText, {
        align: "left",
        lineGap: 4,
      });

    doc.end();

    stream.on("finish", () => resolve(outputPath));
    stream.on("error", (error) => reject(error));
  });
};

module.exports = { generateResumePDF };