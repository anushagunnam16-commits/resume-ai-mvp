require("dotenv").config();
const express = require("express");

const app = express();
const PORT = 5000;

const resumeRoutes = require("./routes/resumeRoutes");

app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api", resumeRoutes);

app.get("/", (req, res) => {
  res.send("Resume AI Backend is Running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});