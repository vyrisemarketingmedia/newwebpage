# Aureliya Premium Business Website

Premium, conversion-focused marketing website for Aureliya built with Next.js App Router, Tailwind CSS v4, and Supabase-ready lead capture.

## Existing Site Audit

### Current live sitemap

- `/`
- `/about/`
- `/services/`
- `/contact/`

### Current homepage/content structure

- Basic navbar with `Home`, `About`, `Services`, and `Contact`
- Hero with the Aureliya brand line and a single contact CTA
- About section with generic agency copy
- Six service blocks:
  - Video Production
  - Social Media Management
  - Website Design
  - Business Strategy
  - Advertisement
  - Content Writing
- Brand statement / manifesto section
- "Our Other Wing" production mention
- Team / people-powering-us section
- Generic contact close and footer

### Main problems found

- Weak visual hierarchy and dated layout structure
- Thin trust signals and no strong conversion architecture
- Generic copy that does not feel premium or differentiated
- No meaningful lead capture UX
- Limited SEO structure and no scalable content architecture
- Weak mobile polish and not enough spacing / alignment refinement

## New Sitemap

- `/`
- `/about`
- `/services`
- `/portfolio`
- `/login`
- `/leads`
- `/services/brand-growth-strategy`
- `/services/performance-marketing`
- `/services/video-production`
- `/services/video-editing-design`
- `/services/influencer-marketing`
- `/services/company-branding`
- `/services/website-funnel-building`
- `/services/content-writing`
- `/services/technology-innovation`
- `/contact`

## Improvements Added

- Premium dark hero with stronger CTA placement and brand-led visual direction
- Top ribbon with Bangalore positioning and social links
- Sticky glassmorphism-style header with polished mobile menu
- Rewritten conversion-focused copy based on the original site and client document
- Dedicated About, Services, Contact, Portfolio, Login, Leads, and individual service detail pages
- Home hero background slider and testimonial slider
- Expanded service architecture based on the client document
- Reusable components for layout, buttons, forms, headings, reveals, and global widgets
- Contact form, chatbot lead capture, and newsletter endpoint wired to Supabase server routes
- Vertical WhatsApp action button with env-based number configuration
- Smaller AI/chatbot placeholder widget with predefined quick questions
- Metadata helpers, `robots.ts`, and `sitemap.ts`
- SQL schema file and `.env.example`
- Clearly marked placeholders where the original site lacked verified business details

## Tech Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS v4
- Supabase JavaScript client
- Vercel-ready deployment structure

## Project Structure

```text
src/
  app/
    about/
    api/
      chatbot/
      contact/
      newsletter/
    contact/
    leads/
    login/
    portfolio/
    services/
      [slug]/
    globals.css
    layout.tsx
    loading.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    forms/
    global/
    home/
    layout/
    marketing/
    ui/
  data/
    site.ts
  lib/
    metadata.ts
    supabase.ts
    validation.ts
public/
  brand/
supabase/
  schema.sql
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env.local
```

3. Fill these values in `.env.local`:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

4. Create the Supabase tables by running the SQL in [`supabase/schema.sql`](./supabase/schema.sql).

5. Start the dev server:

```bash
npm run dev
```

## Supabase Notes

- The public forms post to secure Next.js route handlers.
- Inserts are performed server-side using `SUPABASE_SERVICE_ROLE_KEY`.
- RLS is enabled in the schema. The service role bypasses it for server-side inserts.
- Tables included:
  - `contact_leads`
  - `chatbot_leads`
  - `newsletter_subscribers`

## Deployment on Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add all environment variables from `.env.example`.
4. Run the SQL schema in Supabase before enabling production forms.
5. Set the production domain in `NEXT_PUBLIC_SITE_URL`.
6. Replace placeholder business details in [`src/data/site.ts`](./src/data/site.ts).

## Final Content Checklist Before Client Launch

- Replace placeholder email, phone, and location
- Add final social links
- Add the live WhatsApp number
- Replace the testimonial placeholder slides with approved client quotes
- Replace the portfolio placeholder visuals and service showcase media with final assets
- Replace or refine any placeholder copy if the client provides exact messaging
