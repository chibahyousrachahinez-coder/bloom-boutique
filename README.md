# Bloom Boutique

A full-stack fashion & beauty e-commerce website with a cute blush & rose gold aesthetic.

## Features

- Animated splash loading screen with scroll animations (Framer Motion + Lenis)
- Product catalog with categories, search, and filters
- Shopping cart & wishlist (persisted in localStorage)
- User authentication (email/password + Google OAuth)
- Stripe Checkout payments with webhook order processing
- Order history & confirmation emails (Resend)
- Admin dashboard (products CRUD, order management, sales analytics)
- Google Analytics 4 + Vercel Analytics

## Tech Stack

- **Next.js 15** (App Router, Server Actions)
- **PostgreSQL** via Neon + **Prisma**
- **Auth.js v5** (NextAuth)
- **Stripe** payments
- **Uploadthing** image uploads
- **Tailwind CSS** + custom Blush & Rose Gold theme

## Getting Started

### 1. Clone and install

```bash
cd bloom-boutique
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required services (all have free tiers):
- [Neon](https://neon.tech) — PostgreSQL database
- [Stripe](https://stripe.com) — payments
- [Uploadthing](https://uploadthing.com) — image uploads
- [Resend](https://resend.com) — transactional email
- [Google Cloud Console](https://console.cloud.google.com) — OAuth (optional)

Generate `AUTH_SECRET`:
```bash
openssl rand -base64 32
```

### 3. Set up the database

```bash
npm run db:setup
```

This pushes the schema and seeds sample products + admin account.

**Demo accounts:**
- Admin: `admin@bloomboutique.com` / `admin123`
- User: `demo@bloomboutique.com` / `demo1234`

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Stripe webhooks (local testing)

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the webhook signing secret to `STRIPE_WEBHOOK_SECRET` in `.env.local`.

## Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example`
4. Set `NEXT_PUBLIC_APP_URL` to your production URL
5. Add Stripe webhook endpoint: `https://your-domain.com/api/stripe/webhook`
6. Run `npm run db:setup` against your production database

## Project Structure

```
src/
├── app/           # Pages & API routes
├── components/    # UI, store, animations
├── actions/       # Server actions
├── lib/           # Utilities, auth, prisma, stripe
├── store/         # Zustand cart & wishlist
└── types/         # TypeScript declarations
```

## Theme

**Blush & Rose Gold** palette:
- Background: `#FDF8F6`
- Blush: `#F4A6B8` → `#E8879B`
- Rose Gold accent: `#C9956C`
- Typography: Playfair Display + DM Sans + Quicksand
