# GPlates Portal Next.js

A separate frontend app for gradually migrating the legacy Django portal to a modern Next.js interface.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

Before pushing, run `npm run lint` and `npm run typecheck`; CI runs both plus `npm run build` on every pull request.

## Notes

- This project is intentionally isolated from the legacy Django repo.
- Keep it as a frontend shell while old pages are migrated one by one.
- Connect it to the GPlates web service API as endpoints are extracted.

## Paleomap Maker (`/map`)

The new Paleomap Maker (previously the separate `michaelchin/new-paleomap-maker` repo) now lives under `src/app/map`, merged with its full git history:

- `/map` – paleomap maker
- `/map/r12ntree` – reconstruction tree
- `/map/timescale` – geological timescale

These pages use Tailwind CSS (config in `tailwind.config.js`, scoped to `src/app/map`), d3 and react-ga4. The rest of the portal does not load Tailwind. Shared types for these pages are in `src/app/map/types.ts`.

## Dynamic topography (`/dynamic_topography_cesium`)

The viewer (rewritten without Dojo), plus the model lists at `/portal/dt` and `/portal/dynamic_topography_model_list`. Old `?model=...&name=...` links still work.

- **Model list**: `src/lib/dynamicTopography/models.json`, built from the old portal by `scripts/build_dt_models.py`. Public models only.
- **Profile**: generated sample values for now, labelled as such in the chart and the CSV. Set `NEXT_PUBLIC_DT_PROFILE_SOURCE=gws` once GWS has the endpoint described in `docs/dynamic-topography-gws-api.md`.
- **Globe images**: still served by the old portal, through the `/legacy-portal` rewrite in `next.config.mjs` (it sends no CORS header). After the JPEGs are copied to the data server, set `NEXT_PUBLIC_DT_RASTER_SOURCE=tiles` and remove the rewrite.

## Landing page (`/`)

Styled after the [Regna](https://bootstrapmade.com/demo/Regna/) one-page template (issue #18). Content (apps, people, sponsors and the app filter categories) lives in `src/app/landingData.ts`; styles are in `src/app/landing.css`, scoped under `.landing`. `SiteHeader variant="overlay"` and `SiteFooter variant="static"` are used only here; other pages keep the default header and footer.

The hero image `public/img/landing/hero-earth.*` is rendered by `scripts/render_hero_image.py` from NOAA ETOPO1 relief and the Bird (2002) PB2002 plate boundaries; see the script header for the inputs. The call-to-action band reuses the SW Indian Ridge vertical gravity gradient render.
