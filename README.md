# KUTZ documentation

The user manual for **KUTZ**, the slicer and sampler by Monkey Business Soundsystem.

Live at **https://antik79.github.io/kutz-docs/**

Built with [Astro Starlight](https://starlight.astro.build/) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

## Working on the docs

```sh
npm install
npm run dev        # http://localhost:4321/kutz-docs/
npm run build      # static site in dist/
```

- Pages: `src/content/docs/**.md(x)`. The sidebar order is in `astro.config.mjs`.
- Screenshots: `src/assets/screens/`. Reference them with a relative path,
  e.g. `![Pads](../../../assets/screens/pads.png)`; Astro optimises them at build time.
- Theme (colours, fonts, header stripe): `src/styles/kutz.css`, using the MBSS palette and
  IBM Plex Sans Condensed, like the plugin.

## Retaking screenshots

The screenshots show the editor at 100 % size (1280 × 940), rendered headless by a test in the KUTZ
repository, with an original drum loop it synthesises (`break_170bpm.wav`, no third-party audio). One command
retakes all of them, straight into this folder:

```sh
KZ_DOCS_SCREENS=<kutz-docs>/src/assets/screens ./build/debug/Tests/KutzTests "[.docs]"   # in the KUTZ repo
```

Each picture's state (selected slice, slicing mode, tab, switches) and crop is set in KUTZ's
`Tests/DocsScreens.cpp`; add a new screenshot there.

Two images live outside that folder; redo them too when KUTZ's look changes:

- `public/hero.webp`, the front page's window: `main.png` saved as WebP (quality 85).
- `public/kutz-bg.jpg`, the site background: KUTZ's `Resources/Images/kutz-background.jpg` at 1920 × 1433.

## Custom domain

To serve the docs from your own domain: set `site` to the domain and remove `base` in `astro.config.mjs`,
replace `/kutz-docs/` in links and `src/styles/kutz.css`, add `public/CNAME`, and set the domain under the
repo's **Settings → Pages**.
