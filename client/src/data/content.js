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

// status (optional): "live" | "in-progress" | "archived" — omit to hide the badge
export const projects = [
    {
        id: "proj-ai",
        title: "AI Code Review & Security Analysis Agent",
        year: "2026",
        status: "in-progress",
        stack: ["Python", "FastAPI", "RAG", "ChromaDB", "JavaScript"],
        description:
            "A multi-agent code review system: users submit code, and separate security, quality and remediation agents, coordinated by an orchestrator, analyse it and suggest fixes grounded in a searchable knowledge base.",
        highlights: [
            "Built a FastAPI backend with a code-submission module (language detection, validation, compile check) and Java parsing via javalang.",
            "Added a retrieval pipeline (chunking, sentence-transformer embeddings, ChromaDB) so reviews can draw on a knowledge base, with an evaluation script and pytest tests.",
        ],
        repoUrl: "https://github.com/atchutavyshnavi-hue/AI-Code-Review-Security-Analysis-Agent",
        liveUrl: "",
    },
    {
        id: "proj-01",
        title: "SmartServe",
        year: "2026",
        stack: ["React", "Node.js", "MongoDB", "Redis"],
        description:
            "A food-ordering platform with separate apps for customers, restaurant owners and delivery partners, plus a multi-language interface.",
        highlights: [],
        repoUrl: "https://github.com/atchutavyshnavi-hue/nosql_project",
        liveUrl: "https://nosql-project-seven.vercel.app/",
    },
    {
        id: "proj-02",
        title: "ShopZone",
        year: "2026",
        stack: ["Angular", "TypeScript", "i18n"],
        description:
            "An Angular e-commerce store with internationalisation, letting shoppers switch between English and Hindi.",
        highlights: [],
        repoUrl: "https://github.com/atchutavyshnavi-hue/ecommerce1-i18n",
        liveUrl: "",
    },
    {
        id: "proj-03",
        title: "LiteIE++",
        year: "2026",
        stack: ["Python", "Deep Learning", "Image Processing"],
        description:
            "A reproduction of the LiteIE low-light image enhancement paper, extended with a new method aimed at improving its results.",
        highlights: [],
       // repoUrl: "https://github.com/atchutavyshnavi-hue?tab=repositories",
        liveUrl: "",
    },
    {
        id: "proj-04",
        title: "HomeVibes",
        year: "2025",
        stack: ["Angular", "CSS", "JavaScript"],
        description:
            "A food-learning and ingredient-ordering concept that helps users explore recipes, calculate ingredient quantities, and manage a cart.",
        highlights: [],
        repoUrl: "https://github.com/Atchuta-Vyshnavi/home-vibes",
        liveUrl: "",
    },
    {
        id: "proj-05",
        title: "Vijaya Fabrics",
        year: "2026",
        stack: ["Web Development", "UI Design", "GitHub"],
        description:
            "An online clothing-store project with product categories, a customer browsing experience, and an order-status workflow.",
        highlights: [],
        repoUrl: "https://github.com/atchutavyshnavi-hue/Vijaya-Fabrics",
        liveUrl: "https://vijaya-fabrics.onrender.com/",
    },
    {
        id: "proj-06",
        title: "SAQMAPS Navigation Shoes",
        year: "2025",
        stack: ["Arduino", "Sensors", "Embedded Systems"],
        description:
            "A navigation-shoe concept using sensors and alerts to help detect nearby obstacles and environmental conditions.",
        highlights: [],
       // repoUrl: "https://github.com/atchutavyshnavi-hue?tab=repositories",
        liveUrl: "",
    },
    {
        id: "proj-07",
        title: "Full-Stack Portfolio",
        year: "2025",
        status: "live",
        stack: ["React", "Node.js", "Express", "MongoDB"],
        description:
            "This portfolio: a full-stack site with a working contact-form API. Messages are validated on the backend, stored in MongoDB, and trigger an email notification.",
        highlights: [
            "Built the contact form's backend from scratch — validation, persistence, rate limiting, and email notification via Nodemailer.",
            "Responsive layout tested across mobile, tablet, and desktop breakpoints.",
        ],
        repoUrl: "https://github.com/atchutavyshnavi-hue/FUTURE_FS_01",
        liveUrl: "https://atchuta-vyshnavi.vercel.app/",
    },
];