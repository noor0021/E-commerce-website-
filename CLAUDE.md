# e-com-yt

An e-commerce storefront ("Forever") built while following a YouTube tutorial. Early stage — the
routing shell and Navbar exist; every page is still a placeholder stub.

Not a git repository.

## Layout

```
e-com-yt/
└── frontend/          # the only package; all work happens here
    ├── index.html     # Vite entry, mounts #root
    ├── vite.config.js
    └── src/
        ├── main.jsx           # createRoot + <BrowserRouter> + StrictMode
        ├── App.jsx            # <Navbar /> + all <Route> definitions
        ├── index.css          # @import "tailwindcss" + a few global rules
        ├── components/        # Navbar.jsx (only component so far)
        ├── context/           # EMPTY — ShopContext not created yet
        ├── pages/             # 9 route stubs
        └── assets/            # ~80 PNGs + assets.js
```

## Commands

Run everything from `frontend/`, not the repo root:

```bash
cd frontend
npm run dev      # Vite dev server → http://localhost:5173
npm run build    # type-free build into dist/
npm run lint     # eslint
```

## Stack

React 19 · Vite 8 · react-router-dom 7 · Tailwind CSS v4 · react-toastify (installed, unused).

Tailwind v4 is wired through the `@tailwindcss/vite` plugin — there is **no** `tailwind.config.js`
and no `postcss.config.js`, and there shouldn't be. Config lives in `src/index.css` via
`@import "tailwindcss"`. Don't add a v3-style config; it won't be read.

## `src/assets/assets.js`

Two named exports, both imported directly by components (no fetching, no backend):

- `assets` — an object of imported PNG paths: `logo`, `hero_img`, `cart_icon`, `dropdown_icon`,
  `exchange_icon`, `profile_icon`, `quality_icon`, `search_icon`, `star_icon`, `star_dull_icon`,
  `bin_icon`, `support_img`, `menu_icon`, `about_img`, `contact_img`, `razorpay_logo`,
  `stripe_logo`, `cross_icon`.
- `products` — the seed catalog. Each item:
  `{ _id, name, description, price, image: [png], category, subCategory, sizes: [], date, bestseller }`.
  Note `image` is an **array**; `category` is `"Men" | "Women" | "Kids"`.

## Routes (`App.jsx`)

`/` `/collection` `/about` `/contact` `/product/:productId` `/cart` `/login` `/place-order` `/orders`

Every page in `src/pages/` is currently an 8–9 line stub returning `<div>name</div>`. They export a
**lowercase** function (e.g. `const home = () => ...; export default home`) — harmless since the
import name in `App.jsx` is what's capitalized, but rename to PascalCase when fleshing a page out.

## Gotchas

- **A blank white page at localhost:5173 is almost always a render-time `ReferenceError`.** A typo
  in an identifier (this bit us once with `assests` instead of `assets`) throws during render and
  React unmounts the whole tree rather than showing a partial UI. The real message is in the browser
  DevTools console, not the terminal — Vite's dev server and `npm run build` both stay green because
  it's a runtime error, not a compile error. Check the console first.
- `src/index.css` relies on `a.active hr { display: block }` to draw the underline under the active
  nav item — the `<hr>` elements in `Navbar.jsx` ship with `hidden` and are revealed by NavLink's
  `active` class. Don't remove those `<hr>`s or the `hidden` class.
- `dist/` is committed to disk but gitignored; ignore it when reading the project.

## Conventions

The existing code uses single-quoted `className` strings, spaces around JSX `=` in places, and
2-space indent. Match the surrounding file rather than reformatting it.
