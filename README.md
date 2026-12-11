# Marcus Cheshari: Portfolio

Vite + React + TypeScript. No UI library, no router: one page, fast build.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
npm run preview    # test the production build locally
```

## Edit it
- **Content:** everything (bio, skills, projects, education, contact) is in `src/data/content.ts`.
  Add a project by adding an object to `projects`; set `link` to show a "View project" button.
- **Look:** colours, spacing and fonts are CSS variables at the top of `src/styles.css`.
- **Structure:** one component per section in `src/components/`.

## Deploy (free)
- **Netlify:** drag the `dist` folder into app.netlify.com/drop.
- **Vercel:** import the GitHub repo; framework preset "Vite" is detected automatically.
- **GitHub Pages:** `base` is already `"./"`, so upload `dist` contents to a Pages branch or use an Actions workflow.
