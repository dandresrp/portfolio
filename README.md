# dandresrp.dev

Personal site of Diego Rios, full-stack developer. One landing page in Spanish at `/` and English at `/en/`, with sections for About, Projects, Services and Contact.

## Stack

- [Astro 6](https://astro.build) for static pages and i18n routing
- [Tailwind CSS 4](https://tailwindcss.com) through `@tailwindcss/vite`
- TypeScript

## Where the content lives

- `src/i18n/es.ts` holds the Spanish text and defines the shape every locale follows
- `src/i18n/en.ts` holds the English text
- `src/i18n/projects.ts` holds the project cards in both languages
- `src/components/` renders those strings, one component per section

## Commands

Requires Node 22 (see `.node-version`) and pnpm.

| Command        | What it does                                 |
| :------------- | :------------------------------------------- |
| `pnpm install` | Install dependencies                         |
| `pnpm dev`     | Start the dev server at `localhost:4321`     |
| `pnpm build`   | Build the static site into `./dist/`         |
| `pnpm preview` | Serve the built site locally                 |
