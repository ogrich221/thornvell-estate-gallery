<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project decisions
- Visitor text lives in `src/lib/i18n/<lang>.ts`, never inline: `en.ts` defines the shape and a test fails when any language misses a text.
- Language and theme are cookies read in the root `beforeLoad` (`src/lib/preference.ts`), so the server sends the right version without a flash.
- `ink` is navy as text or lines and flips in the dark theme; `navy` is a surface and stays dark. Use `text-ink`, not `text-navy`, except on gold or ivory surfaces.
- Enquiries: every form posts to `sendEnquiry` (`src/lib/enquiry.functions.ts`), which saves to Lovable Cloud first and emails second, so a failed email never loses a lead.
- The public contact address is only ever read from `CONTACT` in `src/lib/data.ts`, so it changes in one place.
- Sitemap static paths come from the router via `src/lib/sitemap.ts`; every route must set `staticData.sitemap` to keep discovery decisions explicit. Demo property details stay excluded until replaced by verified listings.
