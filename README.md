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

Empty fields (`null` or `[]`) are hidden from visitors. Put images in
`public/images`. A project with `status: "draft"` stays off the site until you
change it to `"published"`.

## Deploy

Import the repository in Vercel. No settings or environment variables are needed.
