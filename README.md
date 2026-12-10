# Diya Abdul Shyam — portfolio

Open the Figma Make preview to view the site. For local development, run `pnpm dev`; use `pnpm build` to create the static deployment files in `dist`.

## Personalize the site

- Put photographs and screenshots in `public/`, then add paths to `images` in `src/content.ts`, for example `portrait: '/diya.webp'`. Image keys are `portrait`, `about`, `water`, `sensor`, `flight`, `records`, `activities`, `events`, `karate`, and the achievement category names.
- Add real contact URLs to `links` with keys `Email` (a `mailto:` URL), `LinkedIn`, `GitHub`, or `Other professional links`. Project links use `tone:label` keys, such as `'water:Source code'`. Missing URLs are displayed as placeholders, not broken links.
- Use `dates` to add education and activity dates, keyed by entry title. Project years, skill lists, and descriptions are in `src/content.ts`. Intro copy, services, and achievement entries are in `src/App.tsx`.
- The reusable web design system is defined by CSS tokens and typography in `src/index.css` and by the heading, image placeholder, navigation, button, tag, timeline, and project patterns in `src/App.tsx`.

The site is frontend-only. No contact details or personal images are fabricated, and no form submissions are collected.
