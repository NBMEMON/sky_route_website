# Quickstart: SkyRoute Visa Consultancy Website

**Branch**: `001-skyroute-visa-website` | **Date**: 2026-02-20

## Prerequisites

- Node.js 18.17+ (LTS recommended)
- npm or pnpm
- Supabase account (free tier sufficient)
- SMTP email credentials (Gmail App Password or any SMTP provider)

## 1. Install Dependencies

```bash
npm install
```

## 2. Environment Setup

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env.local
```

Required variables in `.env.local`:

```env
# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your-email@gmail.com
SMTP_PASS=your-app-password

# Site
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 3. Supabase Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the following SQL:

```sql
CREATE TABLE consultation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  visa_type TEXT NOT NULL CHECK (visa_type IN ('study', 'visit', 'family-reunion')),
  country_interest TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Allow anonymous inserts (public form submission)
GRANT INSERT ON consultation_requests TO anon;
```

## 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 5. Verify Setup

1. **Homepage**: All 6 sections render with subtle fade-up animations
2. **Navigation**: All 10 pages accessible via navbar and footer links
3. **Consultation form**: Submit a test entry
   - Check Supabase table for the new row
   - Check your email inbox for the notification
4. **Responsive**: Resize browser to 375px, 768px, 1440px
5. **Visual quality**: Does it feel like Stripe/Linear/Vercel?

## 6. Build for Production

```bash
npm run build
npm start
```

## 7. Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables (same as `.env.local`)
4. Deploy

## Email Configuration (Gmail)

If using Gmail:

1. Enable 2-Step Verification on your Google Account
2. Go to Google Account → Security → App passwords
3. Generate a new app password for "Mail"
4. Use the 16-character password as `SMTP_PASS`
5. Set `SMTP_HOST=smtp.gmail.com` and `SMTP_PORT=587`

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Form submission returns 500 | Check `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env.local` |
| Email not sending | Verify SMTP credentials; check spam folder |
| Fonts not loading | Ensure `next/font` imports are correct in `layout.tsx` |
| Animations janky | Check browser dev tools Performance tab; reduce motion if needed |
| Build fails | Run `npx tsc --noEmit` to check TypeScript errors |
