# global-amaka-portfolio
Interactive portfolio showcasing Global Amaka’s instructional design, curriculum development, learning simulations, K–12 experiences and AI-powered learning platforms.


## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build with type checks
```

## Edit the content

| To change | Open |
| --- | --- |
| Projects, case studies and pathways | `src/data/projects.ts` |
| Hero, video, contact links, process, academy, about | `src/data/site.ts` |
| Colours and type | `src/app/globals.css` |

Empty fields (`null` or `[]`) show a labelled placeholder, never a dead link.
Put images in `public/images`. Set a project's `status` to `"published"` when its
case study is ready; until then it is labelled and hidden from search engines.

## Deploy

Import the repository in Vercel. No settings or environment variables are needed.
