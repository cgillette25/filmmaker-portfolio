# Cohan Co. Productions website

The site at <https://cohanco.com>: a static [Astro](https://astro.build) site hosted on
Netlify, with a content editor at `/admin` ([Sveltia CMS](https://github.com/sveltia/sveltia-cms))
that saves straight to this repository.

There are no forms, cookies, analytics or database. Films are YouTube videos; the site only
links and embeds them.

## Run it locally

```sh
npm ci            # install exactly what package-lock.json says
npm run dev       # http://localhost:4321
npm run build     # builds to dist/
npm run preview   # serves the built site
```

`npm run dev` and `npm run build` first copy the pinned Sveltia CMS bundle into
`public/admin/` (see `scripts/copy-cms.mjs`). Those copies are git-ignored.

## Editing videos (for editors)

1. Go to <https://cohanco.com/admin> and sign in with GitHub.
2. **Videos**: add, change or delete a film. Paste the full YouTube link; the tracking bit on
   the end is ignored. The description is the text shown on the film's card.
3. **Mini-Series**: the shows that episodes belong to.
4. Save. The site rebuilds and usually goes live within a couple of minutes.

Every save publishes straight to the live site. Counts such as "7 films" update on their own.
Each publish uses one Netlify deploy, so on a free plan it is worth making several edits
before saving rather than saving after each one.

## Where things live

| What | Where |
| --- | --- |
| Films and series (the content) | `src/content/videos`, `src/content/series` |
| Site name, email, team bios, legal details | `src/lib/site.ts` |
| Page templates | `src/pages`, `src/layouts`, `src/components` |
| Colours, type, spacing | `src/styles/global.css` |
| Privacy, Terms, Accessibility pages | `src/pages/privacy.astro`, `terms.astro`, `accessibility.astro` |
| Security headers and CSP | `public/_headers` |
| CMS fields | `public/admin/config.yml` |
| Image sources and licences | [`CREDITS.md`](CREDITS.md) |

If you add a new top-level page, add its path to the public CSP rules in `public/_headers`,
otherwise it is served without a Content-Security-Policy.

## Ownership and handover

The site, its content and the videos belong to Cohan Co. Productions. The videos are hosted by
YouTube; this site only links to and embeds them, and the company is responsible for what it
publishes there, including captions.

For now the site is built and hosted by its builder, Chaz Gillette, on the company's behalf and
"as is":

- GitHub repository: owned by the builder's account (`cgillette25`)
- Netlify site: held by the builder's account
- Domain: registered at GoDaddy

The intended end state is for the repository and the Netlify site to move to accounts the company
owns. GitHub (Settings, Transfer ownership) and Netlify (Team settings, Transfer site) both support
this and the live site stays up while it happens.
