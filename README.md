# Abhinav's portfolio

A frontend portfolio built with React, TypeScript, Vite, Tailwind CSS, Motion, Lucide and React Router. Fonts are self-hosted. No backend, database or API key is needed.

## Run locally

Use Node.js 24 LTS and npm:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. To verify the production output:

```sh
npm test
npm run build
npm run preview
```

The production files are in `dist/`. Hosting, Docker, Nginx and automated deployment are intentionally left for the next stage.

## Edit your content

**Edit `portfolio.config.json` in the project root.** You do not need to edit any React files. Saving updates the running development preview. For production, rebuild after saving.

| Config key                        | What it controls                                                  |
| --------------------------------- | ----------------------------------------------------------------- |
| `profile`                         | Name, location, introduction, email, GitHub, LinkedIn and CV path |
| `site`                            | Browser title, search/social description and footer copy          |
| `navigation`                      | Navigation labels and supported section links                     |
| `hero`                            | Greeting, headline, portrait, sticker and discipline list         |
| `work`                            | Projects section heading and intro                                |
| `projects`                        | All projects, images, categories, links and detail-page content   |
| `about`                           | About heading, paragraphs and education/location facts            |
| `experienceSection`, `experience` | Experience heading, employers, dates, roles and highlights        |
| `skillsSection`, `skills`         | Toolkit heading, groups, technologies and learning notes          |
| `contact`                         | Contact heading and invitation text                               |

Keep JSON strings in double quotes, separate entries with commas, and avoid trailing commas. Use `\n` inside a string for a line break. The included JSON schema provides autocomplete and validation in VS Code. Run `npm run validate:config` to check your changes. The same check runs automatically before every production build and reports missing image or CV files.

### Links and CV

Set `profile.email`, `profile.github`, `profile.linkedin`, and `profile.cvUrl` as needed. Empty strings or omitted optional properties hide those controls. External links must use `https://`.

The supplied PDF is at `public/cv.pdf`. Replace that file when updating your CV, or use another filename and update `profile.cvUrl`. Paths start at `public`: `public/images/portrait.jpg` becomes `/images/portrait.jpg` in the config.

### Add a project

Copy an existing entry in `projects` and give it a unique `id` and `slug`. The slug creates `/projects/your-slug` automatically. Add a real screenshot to `public/images/projects/` and set `thumbnail` and `imageAlt`.

Choose one or more categories from `Full Stack`, `Data Engineering`, `Backend`, and `DevOps`. The first is the display category; all are used by the filters. `featured: true` gives a project the larger editorial layout. Set `published: false` to hide unfinished work from the showcase and project routes. A draft can contain just `id`, `slug`, `title`, and `published` until ready.

These fields are optional and only render when supplied:

- `githubUrl`, `liveUrl`
- `overview`, `features`, `attribution`
- `architecture`, `implementation`, `decisions`, `challenges` — arrays of `{ "title": "...", "body": "..." }`
- `gallery` — an array of `{ "src": "/images/...", "alt": "...", "caption": "..." }`
- `architectureDiagrams` — an array of `{ "src": "/images/...", "alt": "..." }`

Set `experience[].current` to `true` for the current-role badge, and `false` for previous roles. Skill group icons can be `workflow`, `server`, `code`, `database`, or `terminal`.

## Before hosting

Configure your web server to serve `index.html` for paths that do not match a static file so direct visits to `/projects/shoply` work. Keep real missing static assets as 404s.

Set absolute production Open Graph image/canonical URLs once the portfolio domain is known. The build already inserts the configured title and description into the initial HTML; project metadata updates on navigation. No portfolio domain is assumed in this local build.

## Content sources

Profile and professional experience use the supplied brief. Project descriptions and stacks use the supplied screenshots and the public [Shoply](https://github.com/AbhinavDen/Shoply), [Rently](https://github.com/bestabhinav97/Rently2.0) and [Booking](https://github.com/bestabhinav97/ProjectBooking2.0) repositories. The three supplied live project URLs returned HTTP 200 on 4 December 2026. Project claims do not include unverified performance figures or private company architecture.

### Enterprise engineering case study

The featured NP Nilson case study is available at `/projects/enterprise-data-warehouse`.
Its card, role, company, year and technologies are configured in `portfolio.config.json`.
Before publication, review the project entry's optional `metrics` and `chunkExample`:
set `metrics` to `[]` (or omit it) to hide the statistic cards; omit `chunkExample`
to replace the source and bucket counts with generic labels. These fields are
validated by the configuration schema. The eight-worker diagram remains an
illustrative example. Technical copy and responsive diagrams live in
`src/components/projects/EnterpriseCaseStudy.tsx`, with scoped styles in
`enterprise.css` and a custom SVG thumbnail under `public/images/projects/`.
