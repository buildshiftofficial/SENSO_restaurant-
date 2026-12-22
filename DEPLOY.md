# Deploy SENSO

Needs Node 20.6+, Git, and accounts on GitHub, Neon, Render and Vercel.

## 1. Run locally (two terminals)
    cd backend && cp .env.example .env    # paste your Neon connection string into .env
    npm install && npm test && npm run dev

    cd frontend && cp .env.example .env
    npm install && npm run dev            # http://localhost:5173

## 2. Push to GitHub (create an empty repo first), from the project root
    git init && git add . && git commit -m "SENSO"
    git branch -M main
    git remote add origin https://github.com/YOUR_USER/senso.git
    git push -u origin main

## 3. Neon
Create a project and copy the connection string. The table is created when the API first starts.

## 4. Render (backend)
New > Web Service > your repo.
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment: `DATABASE_URL`, `ADMIN_KEY` (long random string), `FRONTEND_URL` (set after step 5)

Check `https://YOUR-API.onrender.com/health`.

## 5. Vercel (frontend)
Add New > Project > your repo.
- Root Directory: `frontend`
- Framework: Vite (build `npm run build`, output `dist`)
- Environment: `VITE_API_URL=https://YOUR-API.onrender.com`

## 6. Connect them
Set Render `FRONTEND_URL` to your Vercel address (no trailing slash) and redeploy. After changing `VITE_API_URL`, redeploy Vercel too.

## View requests
    curl -H "x-admin-key: YOUR_KEY" https://YOUR-API.onrender.com/api/reservations

## Notes
- A free Render service sleeps when idle, so the first request can be slow.
- Without `VITE_API_URL` the form runs as a demo and saves nothing.
- Replace the phone, WhatsApp and email in `frontend/src/data.js`; images in `frontend/public/images`.
- The form collects personal data. Before real use add a privacy notice, delete old records and set up a real confirmation process.
