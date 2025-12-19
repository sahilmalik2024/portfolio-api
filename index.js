const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true, message: "API is healthy" });
});

app.get("/api/projects", (req, res) => {
  res.json([
    {
      name: "Auth + Role-Based API",
      description: "JWT auth, role-based access, and protected endpoints with clean middleware design.",
      tech: ["Node.js", "Express", "JWT", "PostgreSQL"],
      githubUrl: "https://github.com/sahilmalik2024/auth-api",
      liveUrl: "",
    },
    {
      name: "Full-Stack Job Tracker",
      description: "Track applications, statuses, notes, and reminders with a simple dashboard UI.",
      tech: ["Next.js", "Node.js", "PostgreSQL"],
      githubUrl: "https://github.com/sahilmalik2024/job-tracker",
      liveUrl: "",
    },
    {
      name: "Analytics Dashboard",
      description: "Data cleaning + analysis with charts and insights that are easy to explain in interviews.",
      tech: ["Python", "Pandas", "FastAPI"],
      githubUrl: "https://github.com/Sahilmalik2024/analytics-dashboard",
      liveUrl: "",
    },
  ]);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API running on port ${port}`));
