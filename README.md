# MobileMart — Frontend

Daraz-style e-commerce frontend built with **Next.js 15**, **Tailwind CSS**, and **Zustand**.

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run production build |

## Pages

- Store: Home, Shop, Product detail, Cart, Checkout
- Auth: Login, Register
- Customer: Account, Orders, Track order
- Admin panel: `/admin`
- Rider panel: `/rider`

Backend API runs separately (Express + MongoDB).
