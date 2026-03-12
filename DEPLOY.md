# CyberTrack — Production Deployment Guide

> Everything you need to go from files → live app. No assumptions, no gaps.

---

## What you need before starting

- [ ] Node.js 20+ installed (`node -v` to check)
- [ ] A [Supabase](https://supabase.com) account (free)
- [ ] A [Vercel](https://vercel.com) account (free)
- [ ] A [GitHub](https://github.com) account
- [ ] Git installed (`git --version` to check)

---

## Part 1 — Local setup

### 1.1 Install dependencies

```bash
cd cybertrack
npm install
```

### 1.2 Create your environment file

```bash
cp .env.local.example .env.local
```

Leave `.env.local` open — you'll fill it in after setting up Supabase.

---

## Part 2 — Supabase (database + auth)

### 2.1 Create a project

1. Go to [supabase.com](https://supabase.com) → **Sign in** → **New project**
2. Fill in:
   - **Name**: `cybertrack`
   - **Database password**: generate a strong one and save it somewhere safe
   - **Region**: choose `eu-west-1` (Ireland) or the one closest to you
3. Click **Create new project** and wait ~60–90 seconds for it to spin up

### 2.2 Run the database schema

1. In the Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click **New query** (top right)
3. Open the file `supabase/schema.sql` from this project
4. Copy the **entire contents** and paste it into the SQL editor
5. Click **Run** (or press `Cmd/Ctrl + Enter`)
6. You should see: `Success. No rows returned`

> If you see an error like "type already exists", the schema was partially run before.
> Click the **×** next to the query tab, create a new query, and run only the failing part.

### 2.3 Verify the schema

Still in SQL Editor, run this to confirm:

```sql
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
```

You should see `applications` in the results.

```sql
SELECT policyname FROM pg_policies WHERE tablename = 'applications';
```

You should see 4 policies: view, insert, update, delete.

### 2.4 Get your API keys

1. In the left sidebar → **Project Settings** (gear icon at bottom)
2. Click **API**
3. Copy these two values:

| Value | Where to find it |
|-------|-----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | **Project URL** (looks like `https://abcdefghij.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | **anon public** key (long JWT string) |

4. Paste them into your `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2.5 Configure auth redirect URLs

This is required for magic links and email confirmation to work.

1. In Supabase dashboard → **Authentication** (left sidebar)
2. Click **URL Configuration**
3. Set **Site URL** to `http://localhost:3000` for now (you'll update this after deploy)
4. Under **Redirect URLs**, click **Add URL** and add:
   - `http://localhost:3000/auth/callback`
5. Click **Save**

### 2.6 Configure email auth settings (optional but recommended)

1. Authentication → **Providers** → **Email**
2. Make sure **Enable Email provider** is ON
3. For a personal app, you can disable **Confirm email** to skip the confirmation step
   (or leave it on for proper security — your choice)
4. Click **Save**

---

## Part 3 — Test locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

You should be redirected to `/login`. 

1. Click **Sign Up**, enter your email and a password, click **Create account**
2. If email confirmation is ON: check your inbox and click the link
3. Sign in with the same credentials
4. You should land on the dashboard

If it works locally, move to deployment.

---

## Part 4 — Deploy to Vercel

### 4.1 Push the project to GitHub

```bash
cd cybertrack
git init
git add .
git commit -m "feat: initial production version"
```

Create a new repo on GitHub (go to github.com → **New repository**):
- Name: `cybertrack`
- Visibility: **Private** (recommended)
- Do NOT initialize with README or .gitignore

Then push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/cybertrack.git
git branch -M main
git push -u origin main
```

### 4.2 Import to Vercel

1. Go to [vercel.com](https://vercel.com) → **Dashboard** → **Add New** → **Project**
2. Click **Import Git Repository**
3. Connect your GitHub account if not already connected
4. Find `cybertrack` in the list and click **Import**

### 4.3 Configure the Vercel project

On the configuration screen:

- **Framework Preset**: Next.js (auto-detected — leave it)
- **Root Directory**: `.` (leave it)
- **Build Command**: leave empty (uses `next build` automatically)
- **Output Directory**: leave empty

### 4.4 Add environment variables in Vercel

Still on the configuration screen, scroll down to **Environment Variables**.

Add these three variables one by one (click **Add** after each):

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `NEXT_PUBLIC_APP_URL` | `https://your-project.vercel.app` (use `https://cybertrack.vercel.app` if you know the name, or set it after first deploy) |

> For the `NEXT_PUBLIC_APP_URL`, if you don't know your Vercel domain yet, deploy first without it, 
> then add it after Vercel assigns you a URL.

### 4.5 Deploy

Click **Deploy**.

Vercel will:
1. Clone your repo
2. Run `npm install`
3. Run `npm run build`
4. Deploy to a CDN

This takes about 60–90 seconds. When it's done, you'll see a green checkmark and a URL like `https://cybertrack-abc123.vercel.app`.

---

## Part 5 — Post-deployment steps

### 5.1 Update Supabase with your production URL

Now that you have your Vercel URL:

1. Supabase dashboard → **Authentication** → **URL Configuration**
2. Update **Site URL** to `https://your-project.vercel.app`
3. Under **Redirect URLs**, add:
   - `https://your-project.vercel.app/auth/callback`
   
   Keep the `localhost` entries too (for local development).
4. Click **Save**

### 5.2 Update NEXT_PUBLIC_APP_URL in Vercel

1. Vercel dashboard → your project → **Settings** → **Environment Variables**
2. Edit `NEXT_PUBLIC_APP_URL` → set it to `https://your-project.vercel.app`
3. Click **Save**
4. Redeploy: go to **Deployments** → click the three dots on your latest deployment → **Redeploy**

### 5.3 Verify the production app

1. Open your Vercel URL
2. You should see the CyberTrack login page
3. Create an account and add a test application
4. Open the same URL on your phone — it should work identically

---

## Part 6 — PWA install (mobile home screen)

The app is already PWA-configured. To install it on your phone:

**iPhone (Safari)**:
1. Open the app URL in Safari
2. Tap the **Share** icon (box with arrow)
3. Scroll down → **Add to Home Screen**
4. Tap **Add**

**Android (Chrome)**:
1. Open the app URL in Chrome
2. Tap the **three dots menu**
3. Tap **Add to Home Screen** (or you may see an install prompt automatically)

> For the icon to look correct, add `icon-192.png` and `icon-512.png` to the `/public/` folder.
> You can generate these at [favicon.io/favicon-converter](https://favicon.io/favicon-converter)
> using any 512×512 image (a shield emoji on indigo works well).

---

## Environment variables — complete reference

### `.env.local` (local development)

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Vercel (production)

| Variable | Value | Notes |
|----------|-------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxx.supabase.co` | From Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | From Supabase → Settings → API → anon public |
| `NEXT_PUBLIC_APP_URL` | `https://your-project.vercel.app` | Your Vercel domain |

> These are the **only** three variables needed. No secret server keys are required
> because Row Level Security enforces all data isolation at the database level.

---

## Commands to run before every deployment

```bash
# 1. Type-check the entire codebase
npx tsc --noEmit

# 2. Run the linter
npm run lint

# 3. Test the production build locally
npm run build
npm run start
# → open http://localhost:3000 and verify it works

# 4. If everything is clean, push to GitHub
git add .
git commit -m "your commit message"
git push
# → Vercel auto-deploys from main branch
```

---

## Ongoing deployments (after initial setup)

Every push to the `main` branch on GitHub triggers an automatic Vercel deployment.
You don't need to do anything in the Vercel dashboard after the initial setup.

```bash
# Make changes, then:
git add .
git commit -m "feat: added X"
git push
# → Vercel builds and deploys automatically in ~60 seconds
```

---

## Troubleshooting

### "Invalid API key" error on login
→ Check your `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel env vars. Make sure there are no extra spaces.

### Redirected to /login after logging in (loop)
→ Check that your Supabase **Redirect URLs** include `https://your-domain.vercel.app/auth/callback`.

### Magic link doesn't work
→ Make sure **Site URL** in Supabase is set to your production URL, not localhost.

### "relation applications does not exist" DB error
→ The schema wasn't run. Go to Supabase SQL Editor and run `supabase/schema.sql` again.

### Build fails on Vercel with TypeScript error
→ Run `npx tsc --noEmit` locally first. Fix all errors before pushing.

### Data not appearing / empty dashboard
→ Check Row Level Security: you must be logged in. The RLS policy scopes all data to `auth.uid()`.
   Open the browser console and look for Supabase error messages.
