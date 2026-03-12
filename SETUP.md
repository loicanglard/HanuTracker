# CyberTrack — Setup & Deployment Guide

## What you need

- Node.js 20+
- A [Supabase](https://supabase.com) account (free tier is fine)
- A [Vercel](https://vercel.com) account (free tier is fine)
- A GitHub account (to connect Vercel)

---

## Step 1 — Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Choose a name (e.g. `cybertrack`), set a strong password, pick a region close to you (e.g. `eu-west-1` for France)
3. Wait ~2 minutes for the project to spin up

### Run the schema

1. In your Supabase dashboard → **SQL Editor** → **New Query**
2. Paste the entire contents of `supabase/schema.sql`
3. Click **Run**
4. You should see: `Success. No rows returned`

### Get your API keys

Go to **Project Settings** → **API**:

- Copy `Project URL` → this is your `NEXT_PUBLIC_SUPABASE_URL`
- Copy `anon public` key → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Configure auth

Go to **Authentication** → **URL Configuration**:

- Set **Site URL** to your production URL (e.g. `https://cybertrack.vercel.app`)
- Add to **Redirect URLs**: `https://cybertrack.vercel.app/auth/callback`
- Also add for local dev: `http://localhost:3000/auth/callback`

---

## Step 2 — Local development

```bash
# Clone or enter the project folder
cd cybertrack

# Install dependencies
npm install

# Create your .env.local
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

```bash
# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

You'll be redirected to `/login`. Create your account with email + password or magic link.

---

## Step 3 — Deploy to Vercel

### Option A: Via GitHub (recommended)

1. Push your project to a GitHub repo:
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/yourusername/cybertrack.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your GitHub repo

3. In the Vercel configuration:
   - Framework: **Next.js** (auto-detected)
   - Root directory: `.` (default)

4. Add environment variables (Settings → Environment Variables):
   ```
   NEXT_PUBLIC_SUPABASE_URL     = https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your-anon-key
   NEXT_PUBLIC_APP_URL          = https://your-vercel-domain.vercel.app
   ```

5. Click **Deploy**

### Option B: Via Vercel CLI

```bash
npm i -g vercel
vercel
# Follow the prompts, add env vars when asked
```

---

## Step 4 — Update Supabase redirect URL

After Vercel gives you a domain (e.g. `cybertrack.vercel.app`):

1. Supabase → **Authentication** → **URL Configuration**
2. Update **Site URL** to `https://cybertrack.vercel.app`
3. Add to **Redirect URLs**: `https://cybertrack.vercel.app/auth/callback`

---

## PWA install (mobile)

The app is PWA-ready. On mobile (iOS Safari or Android Chrome):
- Open the app URL
- Tap **Share** → **Add to Home Screen**
- It will install as a native-looking app

To fully enable PWA, add icon files to `/public/`:
- `icon-192.png` (192×192)
- `icon-512.png` (512×512)
- `favicon.ico`

You can generate these from any 512×512 image at [favicon.io](https://favicon.io).

---

## Architecture summary

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Main tracker page (protected)
│   ├── login/page.tsx      # Auth page
│   ├── auth/callback/      # Supabase auth callback
│   ├── layout.tsx          # Root layout + fonts
│   └── globals.css         # Tailwind + global styles
│
├── components/
│   ├── ui/                 # Atomic: StatusBadge, PriorityDot, Modal
│   ├── views/              # DashboardView, TableView, KanbanView
│   ├── AppForm.tsx         # Create/edit form
│   ├── AppDetail.tsx       # Detail drawer
│   ├── FiltersBar.tsx      # Search + filters
│   ├── Sidebar.tsx         # Desktop sidebar
│   └── MobileNav.tsx       # Mobile top/bottom nav
│
├── hooks/
│   └── useApplications.ts  # All state + CRUD logic
│
├── lib/
│   ├── api/
│   │   └── applications.ts # Supabase CRUD functions
│   ├── supabase/
│   │   ├── client.ts       # Browser Supabase client
│   │   └── server.ts       # Server Supabase client
│   ├── constants.ts        # Statuses, platforms, etc.
│   └── utils.ts            # cn(), dates, mappers
│
├── types/
│   └── index.ts            # All TypeScript types
│
└── middleware.ts            # Auth guard + session refresh
```

---

## What to do manually

1. **Create Supabase project** and run `supabase/schema.sql`
2. **Copy API keys** to `.env.local`
3. **Configure auth redirect URLs** in Supabase
4. **Push to GitHub** and connect to Vercel
5. **Add env vars in Vercel** dashboard
6. **Add PWA icons** (optional but nice on mobile)

---

## Future improvements (non-breaking)

These can be added without touching the core architecture:

- **CSV export** — a simple `downloadCSV()` on the filtered table
- **Activity log** — a separate `activity_log` table with `app_id`, `action`, `at`
- **Supabase Realtime** — add `.channel().on('postgres_changes', ...)` in the hook for live cross-device sync
- **Duplicate detection** — query before insert for matching `company + title`
- **Email reminders** — a Supabase Edge Function triggered by a cron on `follow_up_date`
- **Dark mode** — Tailwind `dark:` classes + `next-themes`
- **Kanban drag-and-drop** — replace click-to-change-status with `@dnd-kit/core`
