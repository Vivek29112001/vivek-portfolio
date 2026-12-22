# vivekwork.vyteq.in

Source for my portfolio: [vivekwork.vyteq.in](https://vivekwork.vyteq.in).

Next.js (App Router) and TypeScript, exported as a fully static site. No server, database, analytics or API keys.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm test           # browser tests on desktop and phone sizes, needs Chrome and a build
```

## Change something

| What | Where |
| --- | --- |
| Email, phone, links | `src/content/profile.ts` |
| Platform story, results, career | `src/content/work.ts` |
| Projects | `src/content/projects.ts` |
| Questions in the evidence panel | `src/content/evidence.ts` |
| Skills, education, certificates | `src/content/background.ts` |
| Resume | Replace `public/Vivek_Sharma_AI_Engineer_Resume.pdf`, same file name |

## Decisions

- **Content is typed data, not markup.** An update touches one file, and a missing field fails the build.
- **The evidence panel is scripted, and says so.** It costs nothing to run and cannot make things up about me. Each record must trace back to the resume or a public repository.
- **Animation explains something or it goes.** Claims get verified in the hero, bars show what is left, the diagram follows the scroll. Plain CSS, one canvas and small React components, with no animation library.
- **Reduced motion and no JavaScript both work.** Every panel is in the HTML from the start.
- **The redactor is real**, written for this page. It runs in the browser and sends nothing.
- **Estimates are labelled as estimates**, in the same words as the resume.
- **Tests cover what would cost me an interview**: the resume download, stale contact details, broken in-page links, accessibility, and sideways scrolling on phones.

## Deploy

Vercel builds every push to `main`. Security headers are in `vercel.json`.
