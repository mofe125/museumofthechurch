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

## Project rules
- Site facts (contact email, support options) live in `src/lib/site.ts`; pages read from there so one edit updates every page.
- Pictures are committed as real files in `src/assets/images/` and imported directly, because the owner wants the images stored in their GitHub repository rather than on Lovable's CDN.
- Support actions use prefilled mailto links rather than collecting contact details, so inquiries go directly to the team.
- Scroll animation is capped at three headings per page through `useScrollReveal`, after hydration, to keep motion restrained.
- Background audio lives in the shared root layout with playback controls, so music continues during navigation and handles browser autoplay restrictions.
- Import background audio directly from a committed file in `src/assets/audio/`, so the song travels with the website through Git sync rather than depending on a CDN pointer.
- Keep the transparent favicon source in repository images and its square browser-sized PNG in `public/`, referenced by the shared root head, so every page uses the same icon.
- Location budgets live in shared site facts, so pages and the combined total stay consistent.
- Sponsorship tier data lives in shared site facts and is rendered by a shared SponsorshipTiers component on Home and Support, so amounts and email enquiries stay consistent.
