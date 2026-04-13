# A2B Experiences — Production Platform

The Airbnb for elevated culinary and bar experiences. Full-stack marketplace with real auth, database, payments, and AI concierge.

## Tech Stack
- **Frontend:** Next.js 14 + React 18 + Tailwind CSS
- **Database:** Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Payments:** Stripe + Stripe Connect
- **AI:** Claude API (Sonnet) for AI Concierge
- **Hosting:** Vercel

---

## 🚀 Deploy in 30 Minutes

### Step 1: Create Accounts (5 min)

1. **GitHub** — github.com (if you don't have one)
2. **Supabase** — supabase.com → New Project → choose a region close to Miami
3. **Stripe** — stripe.com → create account
4. **Vercel** — vercel.com → sign up with GitHub
5. **Anthropic** — console.anthropic.com → get API key (for AI Concierge)

### Step 2: Set Up Supabase Database (10 min)

1. Go to your Supabase project → **SQL Editor**
2. Paste the contents of `supabase/schema.sql` and click **Run**
3. Paste the contents of `supabase/functions.sql` and click **Run**
4. Go to **Authentication → URL Configuration** and add:
   - Site URL: `http://localhost:3000` (dev) or your production URL
   - Redirect URLs: `http://localhost:3000/auth/callback`
5. Go to **Storage** and create these buckets:
   - `avatars` (public)
   - `experience-photos` (public)
   - `experience-videos` (public)
   - `logos` (public)
6. Go to **Settings → API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - service_role key → `SUPABASE_SERVICE_ROLE_KEY`

### Step 3: Set Up Stripe (5 min)

1. Go to stripe.com → **Developers → API Keys**
2. Copy:
   - Publishable key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - Secret key → `STRIPE_SECRET_KEY`
3. Go to **Developers → Webhooks → Add endpoint**
   - URL: `https://your-domain.com/api/webhooks/stripe`
   - Events: `payment_intent.succeeded`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`
   - Copy signing secret → `STRIPE_WEBHOOK_SECRET`

### Step 4: Push to GitHub (2 min)

```bash
cd a2b-experiences
git init
git add -A
git commit -m "Initial commit: A2B Experiences platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/a2b-experiences.git
git push -u origin main
```

### Step 5: Deploy to Vercel (3 min)

1. Go to vercel.com → **New Project**
2. Import your GitHub repository
3. Add environment variables (from steps 2-3 above):
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=...
   STRIPE_SECRET_KEY=...
   STRIPE_WEBHOOK_SECRET=...
   ANTHROPIC_API_KEY=...
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```
4. Click **Deploy**

### Step 6: Custom Domain (optional)

1. In Vercel → Settings → Domains → add `elevatedexperiences.com` (or your domain)
2. Update DNS at your domain registrar per Vercel instructions
3. Update Supabase redirect URLs to include your custom domain

---

## Local Development

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/a2b-experiences.git
cd a2b-experiences

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Fill in your values in .env.local

# Run development server
npm run dev

# Open http://localhost:3000
```

---

## Project Structure

```
a2b-experiences/
├── app/
│   ├── api/
│   │   ├── checkout/route.ts          # Stripe payment creation
│   │   ├── ai-concierge/route.ts      # Claude API for AI Concierge
│   │   └── webhooks/stripe/route.ts   # Stripe webhook handler
│   ├── globals.css                     # Tailwind + custom styles
│   ├── layout.tsx                      # Root layout
│   └── page.tsx                        # Main page
├── components/
│   └── A2BApp.tsx                 # Complete platform UI
├── lib/
│   ├── data.ts                         # Experience data + bottle libraries
│   ├── types.ts                        # TypeScript interfaces
│   ├── supabase-browser.ts             # Supabase client (browser)
│   └── supabase-server.ts             # Supabase client (server)
├── supabase/
│   ├── schema.sql                      # Full database schema
│   └── functions.sql                   # RPC functions (points, bonuses)
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

---

## Business Model Reference

| Revenue Stream | Rate |
|---|---|
| Private Bookings | 15% invisible markup |
| Ticketed Experiences | 10% host-side commission |
| Reserve Subscription | $10/mo |
| Vault Subscription | $25/mo |
| Featured Slots | $50-$100/mo (10 slots) |
| Point Purchases | $55-$480 |
| Bottle Redemptions | 25% over retail (Retail × 12.5 = points) |

## Points System

| Tier | Earning | Monthly | Birthday | Holiday |
|---|---|---|---|---|
| Free | 1 pt/$1 | — | — | — |
| Reserve | 2 pts/$1 | 50 pts | 200 pts | 100 pts flat |
| Vault | 3 pts/$1 | 100 pts | 500 pts | 250 pts flat |

---

## After Launch Checklist

- [ ] Consult alcohol beverage attorney (Florida) re: points redemption model
- [ ] Formalize Vintage Liquor partnership agreement
- [ ] Set up Stripe Connect for host payouts
- [ ] Add real host photos (replace gradient placeholders)
- [ ] Set up Supabase pg_cron for monthly bonus point distribution
- [ ] Configure email templates in Supabase (booking confirmation, welcome, etc.)
- [ ] Add Terms of Service and Privacy Policy pages
- [ ] Test all flows end-to-end on iPhone
- [ ] Set up Stripe products for Reserve ($10/mo) and Vault ($25/mo) subscriptions
