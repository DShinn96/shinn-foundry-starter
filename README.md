# Shinn Foundry Starter

A free, fast Next.js website starter for local service businesses, by [Shinn Foundry](https://shinnfoundry.com).

**[See the full kits with live demos →](https://shinnfoundry.com/kits)** Roofing, HVAC, remodeling, med spa, auto repair, barbershop, and landscaping.

**Stack:** Next.js 16 App Router, React 19, Tailwind CSS 4, TypeScript, Resend.

## What's inside

- Home, Services with a page per service, About, Contact, Privacy, Terms, and a 404
- LocalBusiness, Service, FAQ, and Breadcrumb schema, a sitemap, robots, llms.txt, Open Graph image, and app icons
- A lead form with server validation, spam protection, a rate limit, and email delivery through Resend
- Security headers and a Content Security Policy built from your config
- Accessible by default: skip link, labelled fields, focus rings, and 44px tap targets
- One typed config file, `src/site.config.ts`, runs the whole site

## Quick start

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000, then edit `src/site.config.ts` with your business details.

## Deploy

Any host that runs Next.js works: Vercel, Netlify, Render, Railway, Cloudflare, or your own server. Add the environment variables from `.env.example`, set `NEXT_PUBLIC_SITE_URL` to your domain, and run `npm run build` then `npm run start` (most hosts do this for you).

## Want the full kit?

The paid Shinn Foundry kits are built around one trade each (roofing, HVAC, remodeling, med spa, auto repair, barbershop, landscaping) and add:

- A page for every town you serve, for local search
- Gallery with lightbox, reviews page, and an MDX blog
- Trade specific sections: emergency bars, booking wizards, before and after sliders, price menus, maintenance plans
- Real photos, a photo shot list, free updates, and email support

Live demos and pricing: **[shinnfoundry.com/kits](https://shinnfoundry.com/kits)**

Rather not set it up yourself? [Done for you setup](https://shinnfoundry.com/setup).

## License

MIT. See `LICENSE`.
