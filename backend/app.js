import express from "express";
import bodyParser from "body-parser";
import resumeRoutes from "./routes/resume.js";
import emailRoutes from "./routes/email.js";

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/api/resume", resumeRoutes);
app.use("/api/email", emailRoutes);

app.listen(3001, () => console.log("✅ Backend running at http://localhost:3001"));
