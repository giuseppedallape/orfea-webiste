# Orfea's website

The site of [Orfea](https://github.com/giuseppedallape/orfea), a native music player for Plex, Jellyfin and Navidrome. Static pages, without a framework: the home, the list of every feature, the [privacy policy](src/pages/privacy.mjs) and [support](src/pages/support.mjs). No cookies, no statistics, nothing loaded from other sites.

## Run it with Docker

```bash
docker compose up -d --build
```

It answers on http://localhost:8080. Two settings, both optional, can go in a `.env` file next to `compose.yaml`:

| Setting | What it does |
|---|---|
| `SITE_URL` | The site's public address, e.g. `https://orfea.app`, for the canonical address, the picture shown when the link is shared, `robots.txt` and the sitemap. Left out, they follow the address each visit comes to. Set it if the site answers at more than one. Rebuild after changing it |
| `PORT` | The port on the host. 8080 if you leave it out |

The container runs nginx without root and with a read-only disk. It speaks plain HTTP: put it behind your own reverse proxy (Caddy, Traefik, nginx…) for HTTPS. The proxy has to pass on `Host` and `X-Forwarded-Proto`: Caddy and Traefik do by themselves, nginx needs `proxy_set_header`.

The App Store asks for two addresses: they are `/privacy/` and `/support/`.

## Work on it

With Node 22 or later, and nothing to install:

```bash
npm run serve
```

It builds the site in `dist/` and serves it on http://localhost:4173.

| File | What's in it |
|---|---|
| `src/config.mjs` | GitHub link, contact address and the line about the release: what changes at launch |
| `src/pages/index.mjs` | Text and structure of the home |
| `src/pages/features.mjs` | The list of every feature |
| `src/pages/privacy.mjs` | The privacy policy. It has to match what the app does |
| `src/pages/support.mjs` | Support and common questions |
| `src/style.css` | The look. Each section has its own colour (`--h`) |
| `src/js/` | The three demos: Signal Path, equalizer, Wallpaper Studio |
| `src/covers.mjs` | The invented sleeves drawn for the demos |
| `src/shots.mjs` | The screenshots: number, device, alternative text, retouches |
| `images/` | The screenshots ready to serve, made by `screens.mjs` |

The demos follow the app's code: the verdicts come from `SignalPathView.swift`, the twenty presets from `Equalizer.swift`, the drawings from `StudioArt.swift`. When those change, they need changing here too.

## Change a screenshot

Run `npm install` once, put the original in `screens/` with its number as the name (`02.png`), then:

```bash
npm run build
```

Only what changed is made again, in several widths, as AVIF with WebP to fall back on. Commit `images/`; the originals in `screens/` stay out of the repository.

## Credits

The typeface is Mona Sans, under the SIL Open Font License (`src/fonts/OFL.txt`). Album covers and artist photos in the screenshots belong to their owners. Orfea isn't affiliated with Plex, Jellyfin or Navidrome.
