# Rajesh Sarkar — Portfolio
### Next.js 14 · TypeScript · Tailwind CSS · App Router

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build && npm start
```

---

## Folder Structure

```
src/
├── app/
│   ├── page.tsx                  # Portfolio homepage and Person/WebSite schema
│   ├── about/ projects/ skills/ experience/ contact/
│   ├── services/[slug]/          # Static service detail pages
│   ├── blog/[slug]/              # Technical and service-related articles
│   ├── blog/category/ and tag/   # Published article taxonomy
│   ├── author/rajesh-sarkar/     # Author profile and published articles
│   ├── admin/blog/               # GitHub-protected publishing workspace
│   ├── feed.xml/                 # RSS feed
│   ├── sitemap.ts                # Dynamic XML sitemap
│   └── robots.ts                 # Robots rules
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── ProjectsSection.tsx
│       └── ContactSection.tsx
├── data/
│   ├── portfolio.ts             # Portfolio projects, experience, and skills
│   ├── services.ts              # Service page content and FAQs
│   ├── blog.ts                  # Built-in article content
│   └── blog-covers.ts           # Blog cover image library
├── lib/
│   ├── seo.ts                   # Metadata and JSON-LD helpers
│   └── contact.ts               # Public inquiry links
│   ├── blog-store.ts            # MongoDB-backed publishing and media
│   └── auth.ts                  # GitHub OAuth admin allowlist
├── hooks/
│   ├── useTheme.ts
│   └── useScrollReveal.ts
├── styles/
│   └── globals.css
└── types/
    └── index.ts
```

---

## Design System

| Token         | Value              |
|---------------|--------------------|
| Primary font  | Syne (display)     |
| Body font     | DM Sans            |
| Code font     | JetBrains Mono     |
| Accent        | `#6c63ff` Indigo   |
| Accent violet | `#a78bfa`          |
| Accent sky    | `#38bdf8`          |
| Green         | `#34d399`          |

All colours are CSS custom properties on `:root` / `[data-theme='light']`,
bridged into Tailwind via `bg-[var(--accent)]` syntax.

---

## Customise Content

Open **`src/data/portfolio.ts`** — every section's data lives there:

```ts
export const skills        // Skill bars
export const chips         // Technology chips
export const projects      // Project cards
export const experiences   // Timeline entries
export const certifications
```

Update verified personal details, contact information, and professional profile URLs in `src/data/profile.ts`; the About, Contact, footer, homepage links, WhatsApp link, and SEO identity data consume that shared configuration.

---

## Deploy to Vercel

```bash
npx vercel --prod
```

Or push to GitHub and connect at vercel.com — zero config needed.

---

## Search indexing

- The App Router generates `/sitemap.xml` and `/robots.txt` from `src/app/sitemap.ts` and `src/app/robots.ts`.
- Set `www.rajeshsarkar.services` as the primary Vercel domain and verify the property in Google Search Console before submitting the sitemap.
- After the site is deployed, run `npm run indexnow:submit` to submit sitemap URLs to IndexNow-compatible search engines. IndexNow does not submit URLs to Google.
- Google Tag Manager (`GTM-P3RBSP6C`) loads only after visitors accept optional analytics. Visitors can reject or change their choice using the footer's **Privacy choices** control; advertising and personalization storage remain denied by default.
- Configure every tag in the GTM container to respect consent settings before publishing it. The site does not load the GTM container for visitors who reject analytics.

---

## Technical blog and publishing

- The public blog is at `/blog`; published taxonomy pages are under `/blog/category/[category]` and `/blog/tag/[tag]`.
- The author profile is `/author/rajesh-sarkar`; the RSS feed is `/feed.xml`.
- Built-in articles remain available without a database. The protected CMS at `/admin/blog` requires MongoDB and GitHub OAuth.
- CMS drafts, publication dates, categories, tags, article metadata, and uploaded images are stored in MongoDB. Uploaded images use GridFS and are limited to 4 MB per image.
- Admin API routes check the authenticated GitHub login against the server-only `BLOG_ADMIN_GITHUB_LOGIN` allowlist. Never put OAuth credentials or `NEXTAUTH_SECRET` in a `NEXT_PUBLIC_*` variable.

### CMS setup

1. Create a GitHub OAuth app with callback URL `https://www.rajeshsarkar.services/api/auth/callback/github` (use `http://localhost:3000/api/auth/callback/github` for local development).
2. Add `GITHUB_ID`, `GITHUB_SECRET`, `BLOG_ADMIN_GITHUB_LOGIN`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `MONGODB_URI`, and `MONGODB_DB` to the deployment environment. Set the allowlist to the exact GitHub login authorized to publish.
3. Generate `NEXTAUTH_SECRET` locally with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"` and store it only in the deployment's secret settings and an ignored local `.env.local`.
4. Redeploy, sign in at `/admin/blog`, and test with a draft before publishing. Due scheduled articles appear on the next CMS read after their date; the published content cache revalidates within five minutes.

The CMS editor supports Markdown, code fences, syntax highlighting, preview, categories/tags, related service links, featured covers, image uploads, drafts, publishing, scheduling, search, and deletion of CMS-created articles. Built-in articles can be edited through a MongoDB override; save one as a draft to withdraw it. They cannot be permanently deleted through the editor.

### Editorial plan and measurement

Build authority through connected clusters, not keyword variants: JavaScript fundamentals; React and Next.js rendering/SEO; Node.js APIs and authentication; MERN/database design; SaaS tenancy and school workflows; AI integration and RAG; and performance/security. A 90-day starting cadence is two technically reviewed tutorials and one engineering decision article each week; use every second engineering slot for a case study only when project details and publication permission are verified. Pause or reduce the cadence if technical review cannot keep up.

For each brief, record one primary query, supporting questions, intent, reader, an original outline, code/version checks, internal links to relevant articles/projects/services, and what makes the piece more useful than existing search results. Use Search Console query/impression data and a keyword research tool before assigning search volume or difficulty; neither metric nor ranking is asserted here. Review clicks, impressions, CTR, landing-page engagement, and contact conversions after analytics and consent are configured.

The public EduManage download at `/reports/edumanage-project-report-public.pdf` is a sanitized, image-based 72-page copy. It redacts the student roll number, sample record details, and demo passwords; UI screenshots containing sample records and the source-code appendix are omitted. The accompanying article labels the system as a browser-storage prototype, not production-ready software.
