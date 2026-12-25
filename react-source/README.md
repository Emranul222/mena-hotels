# MENA Hotels & Resorts — Next.js version

The same site as the HTML version, as a Next.js (React 19) project with a static export.

## Run

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The finished site is written to `out/` and can be hosted on any static host.
When the site lives in a sub-folder, set the folder before building:

```bash
NEXT_PUBLIC_BASE_PATH=/mena-hotels/react npm run build
```

## Structure

| Path | What |
|---|---|
| `pages/*.js` | one component per page (home, about, hotels, dining, franchise, gallery, contact, blog, article, 404) |
| `components/Header.jsx`, `Footer.jsx`, `Layout.jsx` | shared header, mobile menu, footer and page shell |
| `pages/_document.js` | leaf symbol, page loader and the first-visit script |
| `lib/site.js` | interactions: sliders, filters, forms, news, GSAP + SplitText motion, loader |
| `styles/globals.css` | the site stylesheet |
| `public/assets` | images, icons, fonts and the starter news (`data/posts.json`) |

## Notes

- Pages link to each other with plain links (each page is a full load), and `lib/site.js`
  sets up the interactions once per load. It works on the rendered DOM rather than through
  React state, so the pages themselves hold no state.
- News is read from `/api/posts` when a server provides it (see the Node server of the HTML
  version) and otherwise from `public/assets/data/posts.json`.
- The contact and franchise forms post to `/api/enquiries`; on static hosting there is no
  server, so they show the "could not be sent" message.
