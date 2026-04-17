const pdf = require("html-pdf");

const generatePDFfromHTML = (htmlContent, outputPath) => {
  return new Promise((resolve, reject) => {
    const options = {
      format: "A4",
      border: {
        top: "20px",
        right: "20px",
        bottom: "20px",
        left: "20px",
      },
    };

    pdf.create(htmlContent, options).toFile(outputPath, (err, res) => {
      if (err) {
        return reject(err);
      }
      resolve(res.filename);
    });
  });
};

module.exports = { generatePDFfromHTML };