# Portfolio

A full-stack personal portfolio: React + Vite frontend, Express + MongoDB +
Nodemailer backend for the contact form.

```
portfolio/
├── client/   ← React app (Vite)
└── server/   ← Express API (contact form: validate → save to MongoDB → email notify)
```

## 1. Server setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env`:

- **`MONGODB_URI`** — required. Easiest option: a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster. Create a cluster, add a database user, allow your IP, and copy the connection string.
- **`SMTP_*`** — optional. Leave blank and the server still works; it just skips sending the notification email (the message is still saved to MongoDB). To enable email with Gmail: turn on 2-Step Verification, then create an [App Password](https://myaccount.google.com/apppasswords) and use that as `SMTP_PASS`.

Run it:

```bash
npm run dev
```

Server starts on `http://localhost:5000`. Check `http://localhost:5000/api/health` → `{"status":"ok"}`.

## 2. Client setup

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

`client/.env` only needs `VITE_API_URL` — defaults to `http://localhost:5000`, which matches the server's default port. Change it once you deploy the server somewhere else.

Client runs on `http://localhost:5173`.

## 3. Make it yours

Edit `client/src/data/content.js` — it's the single file with your name, bio, skills, projects, and links. Everything else reads from it.

Drop your resume PDF at `client/public/resume.pdf` to match the `resumeUrl` default.

## 4. Deploying

- **Client**: any static host (Vercel, Netlify) — set `VITE_API_URL` to your deployed server's URL in the host's environment variables.
- **Server**: any Node host (Render, Railway, Fly.io) — set the same env vars from `.env` in the host's dashboard, and set `CLIENT_ORIGIN` to your deployed frontend's URL (for CORS).

## Notes on the contact form

- Validation runs on both the client (`required` attributes) and server (Mongoose schema) — never trust the client alone.
- Messages are rate-limited per IP (5 per 15 minutes) to deter spam/abuse — see `server/src/middleware/rateLimit.js`.
- A failed email send never blocks a successful save — the message is in MongoDB either way; email is best-effort.