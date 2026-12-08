<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Site branding (name, phone, city) lives in src/lib/site.ts and service content in src/lib/services.ts; edit there, not in pages.
- Keep section and service-use photo mappings in src/lib/services.ts alongside their content so pages reuse the existing gallery assets consistently.
- Keep gallery selection in the homepage so service entries can open their matching photo category without duplicating galleries.
- Keep public URL and confirmed address in src/lib/site.ts; src/lib/seo.ts supplies leaf metadata and homepage LocalBusiness data to avoid conflicting identities and duplicate canonicals.
- Keep the homepage search title separate from the business name in src/lib/site.ts so search wording can change without changing the confirmed business identity.
- Maintain public/sitemap.xml for every public content route without synthetic lastmod dates; update its URLs when public routes or the primary domain change.
- Independent service pages use named leaf routes and consume service content from src/lib/services.ts so navigation and SEO describe the same service.
- Campaign keyword views consume a dated snapshot and shared filtering helpers from src/lib/campaign-keywords.ts; never imply automatic Ads synchronization or infer delivery from enabled status alone.
- Google Ads uses one verified destination in src/lib/google-ads.ts; initialize consent defaults in the root head and gate loading through src/lib/consent.ts to block regional, unresolved and opted-out traffic before transmission.
- The privacy page owns advertising withdrawal; disable the Google destination before consent updates and preserve other purposes so a refusal cannot enable cookieless advertising measurement.

- Keep per-photo descriptions, materials, and uses in the shared gallery entries so captions remain tied to the matching image; do not infer certifications or warranty terms from photos.

- Reference-style presentation uses global light-theme brand tokens and shared SiteLayout; homepage service tiles and slideshow reuse shared service photo mappings to avoid divergent galleries.

- Service navigation and named service leaf pages consume servicePages in src/lib/services.ts; shared ServicePage and WorkPhotoCard keep content and per-photo details consistent.
- Service illustration images stay separate from the uploaded-work gallery and are labeled as illustrative so they are not presented as completed business projects.
