require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/jobs");
const interviewRoutes = require("./routes/interview");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());   // VERY IMPORTANT

app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/interview", interviewRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});