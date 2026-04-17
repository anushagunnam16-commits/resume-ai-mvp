const fs = require("fs");
const path = require("path");
const formatBullets = (text) => {
  if (!text) return "";

  // split lines and convert "-" into bullet list
  const lines = text.split("\n").filter(line => line.trim() !== "");

  if (lines.every(line => line.trim().startsWith("-"))) {
    return "<ul>" + lines.map(line => `<li>${line.replace("-", "").trim()}</li>`).join("") + "</ul>";
  }

  return `<div>${text}</div>`;
};

const fillResumeTemplate = (data) => {
  const templatePath = path.join(__dirname, "..", "templates", "resumeTemplate.html");
  let html = fs.readFileSync(templatePath, "utf-8");

  html = html.replace("{{name}}", data.name || "");
  html = html.replace("{{contact}}", data.contact || "");
  html = html.replace("{{summary}}", data.summary || "");
  html = html.replace("{{skills}}", data.skills || "");
  html = html.replace("{{experience}}", formatBullets(data.experience));
  html = html.replace("{{projects}}", formatBullets(data.projects));
  html = html.replace("{{education}}", data.education || "");
  html = html.replace("{{achievements}}", data.achievements || "");

  return html;
};

module.exports = { fillResumeTemplate };