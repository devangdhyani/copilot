const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
const PORT = 4000;
const GITHUB_USERNAME = "devangdhyani";
const PROFILE_NAME = "Devang Dhyani";
const PROFILE_BIO = "AI Student at Manav Rachna";
const PROJECTS = [
  {
    title: "Medical Chatbot",
    tech: "RAG / Python",
    status: "In Progress",
    name: "Medical Chatbot",
    link: "https://github.com/devangdhyani/RAG-MEDICAL-CHATBOT-",
  },
  {
    title: "Who am i?",
    tech: "Stable Diffusion",
    status: "Deployed",
    name: "Who am i?",
    link: "https://github.com/devangdhyani/",
  },
  {
    title: "Credit Card Financial Dashboard",
    tech: "Power BI",
    status: "Deployed",
    name: "Credit Card Financial Dashboard",
    link: "https://github.com/devangdhyani/Credit_Card_Financial_Dashboard",
  },
  {
    title: "R2C Multi Agent System",
    tech: "LangSmith / Python",
    status: "Deployed",
    name: "R2C Multi Agent System",
    link: "https://github.com/devangdhyani/R2C-multi-agent-system",
  },
  {
    title: "YTL agentic ai session dashboard",
    tech: "Agentic AI / Python",
    status: "Building",
    name: "YTL agentic ai session dashboard",
    link: "https://github.com/devangdhyani/emergent-ai-",
  },
];

app.get('/api/github-stats', async (req, res) => {
  try {
    const username = req.query.username || GITHUB_USERNAME;
    const headers = {
      Accept: "application/vnd.github+json",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const userResponse = await axios.get(`https://api.github.com/users/${username}`, {
      headers,
    });

    const data = userResponse.data;

    return res.json({
      name: PROFILE_NAME,
      bio: PROFILE_BIO,
      followers: data.followers,
      projects: PROJECTS,
    });
  } catch (error) {
    return res.json({
      fallback: true,
      name: PROFILE_NAME,
      bio: PROFILE_BIO,
      followers: 0,
      projects: PROJECTS,
    });
  }
});

app.listen(PORT, () => {
  console.log(`GitHub stats API running on http://localhost:${PORT}`);
});
