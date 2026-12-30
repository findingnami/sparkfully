# Claude Code prompt: turn thesparkfully.com into a one-page site (plus the Work page)

Paste everything below into Claude Code, from the website's project folder.

---

Restructure the website so it is **one main page plus the Work page**. The navigation scrolls down the homepage instead of opening separate pages, and visitors can subscribe directly from the pricing section of the homepage.

## 0. Rules for this whole job

- **Do not change the design, copy or behaviour of anything that is not named in this brief.** This is a restructure: move content, change links, add anchors. Do not rewrite copy, restyle sections, or "improve" anything. If you think a copy or design change is needed, list it in your report and leave it alone.
- Work locally on a **new branch** (for example `one-page`). Do not push, do not deploy. Tell me the commands to preview and to merge.
- No new dependencies, frameworks or build steps.
- Never print, log or commit a secret, key or token. Do not touch `.env*` files. **Do not make any live purchase or payment.** You will move the existing checkout, not test it by paying.

## 1. First, understand the site

Read the whole repository before you change anything. What I know about it today (confirm it, and tell me about any difference):

- It is static HTML. Pages: `index.html`, `portfolio.html` (the Work page), `pricing.html`, `privacy.html`, `terms.html`.
- Nav: Services (`/index.html#services`), Work (`/portfolio.html`), Pricing (`/pricing.html`), FAQ (`/index.html#faq`), and a "Get Started →" button (`/pricing.html`). The footer repeats these, plus links to Privacy Policy and Terms of Service. There is a "Skip to content" link (`#main`).
- Homepage sections, in order: hero (with the strip of work images), "What we deliver" (services), "Built for agencies, not sellers", "How it works", "Simple monthly plans" (Starter, Growth and Scale, each with a "See full pricing →" link to `/pricing.html#plans`), FAQ, closing call to action, footer.
- The FAQ mentions that checkout is through PayPal. The real checkout is presumably on `pricing.html`, which I have not seen. **Find out exactly how it works** (PayPal subscription buttons, payment links, a script with a client id, a form, or something else) and which plan each button is tied to.

Also find: how the site is hosted and whether it has redirect configuration (`vercel.json`, `netlify.toml`, `_redirects`, `CNAME` for GitHub Pages, an `.htaccess`, or none), `sitemap.xml`, `robots.txt`, canonical tags, structured data, and every place that links to `pricing.html` or `#plans`.

## 2. Target structure

**Pages after the change:**
1. `index.html`: the one-page homepage.
2. `portfolio.html`: the Work page, which stays a separate page. It showcases our work and does not belong in the homepage. Keep it exactly as it is except for its navigation and footer links (section 4).
3. `privacy.html` and `terms.html`: legal pages. They stay as they are, linked from the footer, except for their navigation and footer links.
4. `pricing.html`: **retired**. Its content moves into the homepage (section 3), and the old URL redirects (section 5).

**Homepage section order stays as it is today**, with one change: the "Simple monthly plans" section becomes the single **Pricing** section described in section 3. Do not add, remove or reorder any other section. The hero strip of work images stays exactly as it is.

## 3. The Pricing section (this replaces "Simple monthly plans")

- It is **one section on the homepage**, with `id="pricing"`. Keep an inner element with `id="plans"` as well, so old `#plans` links still land in the right place.
- It must contain **everything that is on `pricing.html` today**: plan details, credit information, notes, anything a visitor needs to decide, in the same order and wording. Where the homepage teaser and `pricing.html` say the same thing twice, keep one version. Keep the most complete one, and list every merge you made in your report. Do not shorten or rewrite copy.
- Use the **existing look** of the homepage's "Simple monthly plans" cards and the site's own components for anything else. The "See full pricing →" links go away, because the full pricing is now there.
- **Direct subscribe.** Each plan card (Starter, Growth, Scale) gets its subscribe action, using **exactly the checkout mechanism that `pricing.html` uses today** (same PayPal buttons or links, same plan identifiers, same amounts, same ids, same target). Move that markup and any script it needs onto the homepage. Do not replace, re-create or reconfigure the payment flow, and do not add a new payment provider. If the checkout script must load on the homepage, load it only once and only when needed, so it does not slow the rest of the page.
- If the current checkout cannot work from the homepage without a change that is more than moving markup and scripts (for example it depends on a page URL, a return URL pointing at `pricing.html`, or a script that is page-specific), **stop and tell me exactly what is needed** before changing anything.
- Button wording: use whatever wording `pricing.html` already uses for its subscribe/checkout buttons. If it has none, use "Subscribe".
- I noticed this inconsistency in the live copy: the plans section says "pay upfront" while the FAQ says billing is monthly with a 1–2 month minimum. **Do not change either one.** List it in your report, quoting both lines, so I can decide.

## 4. Navigation and links

Everything below must point at the new homepage sections. Update every page and every shared partial or script, not only the header.

**Header nav, on the homepage (same-page anchors):**
- Services → `#services`
- Work → `portfolio.html` (a real page)
- Pricing → `#pricing`
- FAQ → `#faq`
- "Get Started →" → `#pricing`
- Logo → top of the homepage

**Everywhere that says "Get Started" or "See pricing" or points to `pricing.html`** (hero buttons, closing call to action, footer, any other) → `#pricing` on the homepage.

**On `portfolio.html`, `privacy.html` and `terms.html`** the same links must work from another page, so they use the full form: `index.html#services`, `index.html#pricing`, `index.html#faq`, and `index.html` for the logo, with Work staying `portfolio.html`. Check how the current header marks the current page (for example an "active" class) and keep that behaviour.

**Footer:** same targets as the header, plus the Privacy Policy and Terms of Service links unchanged.

**Behaviour of the anchors:**
- Clicking a nav item scrolls the page to the section. Use CSS (`scroll-behavior: smooth` inside `@media (prefers-reduced-motion: no-preference)`) rather than JavaScript where possible.
- If the header is sticky or fixed, every target section needs `scroll-margin-top` equal to the header height so the section heading is not hidden under it. Check this at every viewport width.
- On a phone, if the nav is a menu, it closes after a link is tapped.
- The "Skip to content" link must still work.
- Keyboard focus must land sensibly after a jump: the section heading or the section itself should receive focus (add `tabindex="-1"` to the target if needed) so keyboard and screen reader users are not left at the top.
- The URL hash updates when a link is used, and loading `/#pricing` directly scrolls to the pricing section.
- Do not add scroll-spy, highlight effects or animations. Not needed.

Section ids: the sections that nav items point to need stable ids: `services`, `pricing`, `faq` (`services` and `faq` exist already; keep them).

## 5. Retiring `pricing.html` and keeping old links working

- Old links, bookmarks and search results to `pricing.html` and `pricing.html#plans` must land on the homepage pricing section.
- If the hosting configuration supports redirects (any of the files in section 1), add a permanent (301) redirect from `/pricing.html` (and `/pricing`) to `/#pricing` there.
- If it does not, **replace the content of `pricing.html` with a minimal redirect page**: a `<meta http-equiv="refresh" content="0; url=/index.html#pricing">`, a one-line JavaScript redirect that preserves the hash target, a `<link rel="canonical" href="https://thesparkfully.com/">`, `<meta name="robots" content="noindex">` and a plain "Taking you to pricing…" fallback link. Keep it tiny.
- Update `sitemap.xml` (remove `pricing.html`; keep the others), `robots.txt` if it names it, canonical tags, Open Graph URLs and structured data that mention pricing.
- Search the whole repository for `pricing.html`, `#plans`, `/pricing` and any older links, and fix every one.

## 6. SEO and accessibility basics (keep what exists, fix only what this change breaks)

- The homepage has one `<h1>`. Keep the heading order sensible after the merge (a `<h2>` for the Pricing section, `<h3>` for plan names, matching the rest of the page).
- Update the homepage `<title>` and meta description **only if** they describe pricing as being on another page. Otherwise leave them.
- Every link that is an anchor has a target that exists.

## 7. Verify

Run the site locally and check at widths 390, 768, 1280 and 1920:
- every link on every page goes where section 4 says (write a small throwaway script in a scratch folder, not in the repo, that parses all `.html` files and checks that every internal `href` and `#hash` resolves to a file or an id)
- nothing links to `pricing.html` any more except the redirect itself
- the sections the nav jumps to are not hidden under the header, and Get Started lands on the pricing section
- the pricing section contains everything the old `pricing.html` had (diff the old page's text content against the new section and show me anything that is missing)
- the checkout markup, ids, plan identifiers and scripts on the homepage are identical to the ones on the old `pricing.html` (show the diff). **Do not click through to pay.**
- there is no horizontal scroll, no console error and no 404 on any page
- the rest of the homepage (hero with its image strip, services, agencies, how it works, FAQ, closing call to action, footer) is unchanged. Compare before-and-after screenshots at the four widths.
- the Work, Privacy and Terms pages look and behave as before, and their nav and footer links work
- keyboard: Tab through the header, use a nav link, check where focus lands
- `prefers-reduced-motion: reduce`: no smooth scrolling

If Playwright or a similar tool is already in the repo or easy to use temporarily, use it for screenshots. Do not add test tooling to the repo.

## 8. Report back

1. The pages before and after, and a table: old URL → what happens now.
2. The files you changed or added, one line each, and the redirect method you used and why.
3. A list of every nav, button and footer link and its new target, per page.
4. How the checkout works, what you moved, and the diff proving it was not altered.
5. Every content merge or duplicate you removed from the old teaser versus the old pricing page.
6. The "pay upfront" versus "billed monthly" inconsistency and any other copy problem you saw, quoted, untouched.
7. Test results and screenshots, and anything you could not verify (for example the payment itself).
8. Decisions you made and anything you could not do.
