import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import connectDB from "./config/db.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import tpoRoutes from "./routes/tpoRoutes.js";

dotenv.config();

connectDB();

const app = express();

console.log("PLACE SYNC SERVER.JS IS RUNNING");
console.log("SERVER FILE:", import.meta.url);

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.put("/api/auth/test-update", (req, res) => {
  res.json({ message: "PUT route is working" });
});
app.use("/api/test", testRoutes);
app.use("/api/users", userRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/interviews", interviewRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/tpo", tpoRoutes);


app.get("/", (req, res) => {
  res.send("🚀 PlaceSync Backend Running");
});

const PORT = process.env.PORT || 5000;

app.get("/api/test", (req, res) => {
  res.json({
    message: "Test route is working"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});