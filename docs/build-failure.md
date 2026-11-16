# Vercel Preview build failure — `feat/codex-old-strapi-api-ids`

## What is known

The only deployment log line available to this checkout is the line supplied by
the project owner:

```text
Command "npm run build" exited with 1.
```

The checkout is not linked to Vercel, so `vercel env pull .env.preview
--environment=preview` stops before downloading any values with:

```text
Your codebase isn't linked to a project on Vercel. Run vercel link ...
```

That is a local diagnostic limitation, not evidence that a Vercel environment
variable is missing. No `.env.preview` was created and no Vercel setting was
changed.

## Root cause removed

Before this change, selecting `CONTENT_SOURCE=strapi` let static rendering,
metadata, and the sitemap reach Strapi while `next build` collected page data.
That made a Preview build dependent on a reachable CMS, valid `STRAPI_URL`, and
a read token. It also meant an invalid `STRAPI_URL` could throw while loading
`next.config.ts`.

`npm run build` now sets an internal build-only marker and always reads the
reviewed JSON snapshot in `data/mock/`. No Strapi request is made during this
command. Strapi remains available for server-side runtime/ISR reads when an
explicit, complete runtime configuration selects it.

## Preview environment checklist

| Variable | Needed to build a Preview? | Recommended Preview value | Notes |
| --- | --- | --- | --- |
| `CONTENT_SOURCE` | No | `mock` | Build enforces the snapshot even if this is accidentally `strapi`. |
| `NEXT_PUBLIC_SITE_URL` | No | Stable Preview branch URL, if canonical/OG links must use it | It has a safe source fallback; it is public when built. |
| `STUDIO_DEMO` | No | Leave empty/`0`; set `1` only for an approved Studio demo | It gates `/studio` at request time and does not affect static generation. |
| `STRAPI_URL` | No | Set only for runtime Strapi/ISR verification | Must be an absolute `http(s)` URL. |
| `STRAPI_API_TOKEN` | No | Set only with `STRAPI_URL` for runtime Strapi/ISR verification | Server-only; never prefix it with `NEXT_PUBLIC_`. |
| `PREVIEW_SECRET` | No | Required only to exercise Draft Mode | Server-only. |
| `REVALIDATE_SECRET` | No | Required only to accept CMS revalidation webhooks | Server-only. |
| Lead/Turnstile/Upstash variables | No | Configure only when testing their corresponding runtime route | They are not required by static generation. |

For a Production runtime that deliberately selects `CONTENT_SOURCE=strapi`,
`STRAPI_URL` and `STRAPI_API_TOKEN` are required. Missing names are included in
the server error; Preview and Development warn then use the snapshot instead.
