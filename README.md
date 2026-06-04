# MobileMart — Frontend

Daraz-style e-commerce frontend — **Next.js 15** + Tailwind CSS + Zustand.

## Local setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Vercel deploy (production)

### 1. Environment variables (Vercel Dashboard → Settings → Environment Variables)

| Variable | Example |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | `https://your-backend.onrender.com/api` |

Required — without this, products and login will not work on the live site.

### 2. Redeploy

After adding env vars: **Deployments → Redeploy**.

### 3. Backend + database

Deploy the `backend` folder to [Render](https://render.com) (see `../backend/render.yaml`) and use **MongoDB Atlas** for `MONGO_URI`.

Set on Render:

```env
FRONTEND_URL=https://your-vercel-domain.vercel.app
ALLOW_VERCEL_PREVIEWS=true
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development |
| `npm run build` | Production build |
| `npm start` | Run production build |

## Repo

[github.com/alizahoor7867/Ecormnecestore-ali](https://github.com/alizahoor7867/Ecormnecestore-ali)
