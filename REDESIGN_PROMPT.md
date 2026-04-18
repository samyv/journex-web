# Redesign Prompt — journex.us (gpt-taste)

Invoke the `gpt-taste` skill and fully redesign the Journex marketing website at `/Users/samy/Business/journex/gpt_website/`.

## Context
Journex is an iOS fitness/wellness app (workout tracker + nutrition logging + personalized health news + community) by Esntl Systems LLC. The app itself is extremely minimalistic — clean, editorial, no clutter, built for logging mid-set. The current site (journex.us) is nice but the client wants a full revamp to convert harder: a more striking, confident, modern minimalist site that actually pulls users into downloading the app.

## Source of truth
Read `/Users/samy/Business/journex/consolidated.md` first. Everything you need is there: positioning, taglines ("Your fitness journey, no bull****.", "Less noise. More progress.", "Nutrition made simple.", "Community featured."), section copy, brand colors, asset paths (hero + nutrition iPhone mockups in `sources/images/`), and the full verbatim content for every supporting page.

**Strict rule:** Do NOT invent any numbers, statistics, user counts, ratings, testimonials, features, dates, or any other information that is not explicitly present in the current markdown files. No fabricated "10,000+ users", no made-up press quotes, no invented awards, no placeholder metrics. If it isn't in `consolidated.md` (or another markdown file in this repo), it doesn't go on the site.

## Required pages
1. **Home** — hero, News, Nutrition, Community, Reviews, footer, App Store CTA
2. **Support** — verbatim content from consolidated.md "Full Page: Support"
3. **Privacy Policy** — verbatim content from consolidated.md "Full Page: Privacy Policy"
4. **Terms & Community Guidelines** — verbatim content from consolidated.md "Full Page: Terms & Community Guidelines"

## Must include on the homepage
All 6 customer reviews from consolidated.md — verbatim, with title, 5-star rating, and date (September 2026, July 2026 ×3, December 2026, May 2026). Reviews must feel like a real, credible testimonial section, not a generic card grid.

## Must include across the site
- Every legal/info page fully populated with the exact wording from consolidated.md — do not summarize, paraphrase, or cut sections.
- Footer: "Inspired by 44 in Stockholm, Sweden." + © 2026 Esntl Systems LLC.
- App Store download link: `https://apps.apple.com/app/journex/id6758165724`
- Contact surfaces: Instagram `@journexapp`, in-app Settings → Contact Us flow.
- Consistent nav across all pages: Home, Download, Privacy, Support, Terms.

## Design direction
Editorial minimalism — warm monochrome, generous whitespace, confident typography, quiet motion, product-first imagery. Mobile-first. Use the existing iPhone mockups (`hero-iphone-mockup.png`, `nutrition-iphone-mockup.png`). Brand colors are in consolidated.md — feel free to refine them within a minimalist palette.

## Deliverable
A working redesigned site in `/Users/samy/Business/journex/gpt_website/`. After building, launch the local dev server and verify every page renders, every review is present, and the legal pages contain the full verbatim text.
