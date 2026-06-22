// ─────────────────────────────────────────────────────────────────
// EDIT THIS FILE WITH YOUR REAL INFORMATION.
// This is the only file you need to touch to make the portfolio yours.
// Everything below is a placeholder — replace it with your actual
// name, bio, skills, and projects before you deploy.
// ─────────────────────────────────────────────────────────────────

export const profile = {
    name: "Atchuta Vyshnavi",
    role: "Full Stack Web Developer",
    tagline: "I build web apps end to end — from the database schema to the pixel on screen.",
    location: "Chirala, India",
    email: "atchutavyshnavi@gmail.com",
    resumeUrl: "/resume.pdf", // drop your resume PDF in client/public/resume.pdf
    social: {
        github: "https://github.com/atchutavyshnavi-hue",
        linkedin: "https://www.linkedin.com/in/atchuta-vyshnavi-283668323",
        twitter: "", // optional — leave blank to hide
    },
};

export const about = {
    summary: [
        "I'm a full stack developer who likes the unglamorous parts of software as much as the polished UI — schema design, error states, the contact form that actually sends an email instead of just looking like it does.",
        "Right now I'm building real projects (including the ones below from my Future Interns track) to get hands-on with the full pipeline: frontend, backend, database, and deployment.",
        "I'm looking for my first full-time role or freelance project where I can keep doing exactly that.",
    ],
    goals:
        "Short term: land a junior/intern full-stack role where I can ship real features. Long term: own a product end to end, from architecture to the customers using it.",
};

export const skills = [
    {
        category: "Frontend",
        items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Vite", "Responsive / Mobile-first design"],
    },
    {
        category: "Backend",
        items: ["Node.js", "Express", "REST API design", "Authentication (JWT)"],
    },
    {
        category: "Database",
        items: ["MongoDB", "Mongoose", "MySQL", "Basic schema design"],
    },
    {
        category: "Tools & Workflow",
        items: ["Git & GitHub", "VS Code", "Postman", "npm", "Deployment (Vercel / Render / Netlify)"],
    },
];

// status: "live" | "in-progress" | "archived"
export const projects = [
    {
        id: "proj-01",
        title: "Future Interns — Task 1",
        year: "2026",
        status: "live",
        stack: ["React", "Node.js", "Express", "MongoDB"],
        description:
            "A full-stack personal portfolio with a working contact-form API: messages are validated on the backend, stored in MongoDB, and trigger an email notification.",
        highlights: [
            "Built the contact form's backend from scratch — validation, persistence, and email notification via Nodemailer.",
            "Responsive layout tested across mobile, tablet, and desktop breakpoints.",
        ],
        repoUrl: "https://github.com/atchutavyshnavi-hue/FUTURE_FS_01",
        liveUrl: "",
    },
    {
        id: "proj-02",
        title: "Future Interns — Task 2",
        year: "2026",
        status: "in-progress",
        stack: ["React", "CSS"],
        description:
            "Replace this with the real name and description of your first Future Interns task. What did it ask for, and what did you actually ship?",
        highlights: [
            "Replace with a specific, honest detail about what you built or learned.",
            "Replace with a second concrete detail — a bug you fixed, a decision you made, a tradeoff.",
        ],
        repoUrl: "https://github.com/yourusername/future-interns-task-1",
        liveUrl: "",
    },
    {
        id: "proj-03",
        title: "Project Name",
        year: "2025",
        status: "archived",
        stack: ["JavaScript", "HTML", "CSS"],
        description:
            "Replace with a real small project — even a tiny one counts. A to-do app, a weather widget, a calculator. Recruiters want proof you've shipped something, not just tutorials followed.",
        highlights: [
            "Replace with what this project actually does.",
            "Replace with something you'd do differently if you rebuilt it today — this shows growth.",
        ],
        repoUrl: "https://github.com/yourusername/project-name",
        liveUrl: "",
    },
];