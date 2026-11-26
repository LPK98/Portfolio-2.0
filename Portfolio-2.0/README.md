# Portfolio 2.0 — P.L. Pushpakumaran

Personal developer portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint
```

## Editing content

All content lives in `src/data/`. You never need to touch the components to update text.

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, titles, hero intro, about paragraphs, interests, **email / GitHub / LinkedIn** |
| `projects.ts` | Project names, descriptions, tech stack, `githubUrl`, `liveUrl`, optional `image` |
| `skills.ts` | Skill categories and technologies (with their two-letter tile symbol) |
| `experience.ts` | Timeline entries: role, organization, `period`, `location`, highlights |
| `navigation.ts` | Navbar / footer links |

Empty strings mean "not provided yet". Project and social links that are empty show as
disabled ("coming soon") rather than linking somewhere broken. Empty dates and locations are hidden.

### Still to fill in

- `profile.ts`: `email` (currently a placeholder), `github`, `linkedin`
- `projects.ts`: `githubUrl` / `liveUrl` for each project, plus screenshots if you have them
- `experience.ts`: dates, location and highlights for each entry

### Project screenshots

Put images in `public/projects/` (WebP recommended, 16:10) and set `image: '/projects/teamforge.webp'`.
Without an image, each project shows a generated cover.

### Avatar

`src/assets/avatar.webp` (1024w) and `avatar-640.webp` are optimized versions of
`src/assets/avatar-original.png`. Replace all three if you update the avatar.

## Contact form

There is no backend: the form validates input and opens the visitor's email app with the message
pre-filled (`mailto:`). To send directly from the page, replace `onSubmit` in
`src/components/sections/Contact.tsx` with a call to Formspree, EmailJS or your own API.
