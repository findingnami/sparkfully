# Spark Brand Media — Website Copy & Build Reference

> Reference doc for building the site. Contains: brand direction, site structure, full page copy, and component notes. Written for a single Claude Code build pass — copy is final-ish, structure is suggested and flexible.

---

## 1. Brand Direction

**Visual language:** Notion-inspired minimalism — black, white, and grayscale only. No brand color. Let typography, whitespace, and content hierarchy do all the work.

- **Background:** Pure white (`#FFFFFF`)
- **Primary text:** Near-black (`#111111` or `#1A1A1A` — avoid pure `#000` for less harshness)
- **Secondary text / muted:** Mid gray (`#6B6B6B`)
- **Borders / dividers:** Light gray (`#E5E5E5`)
- **Accent (sparing use only — buttons, links, active states):** Keep it black-on-white (inverted fill) rather than introducing a color. If a single accent is wanted, a warm off-black or a single muted amber ("spark") used *very* sparingly (e.g. one underline, one icon) is on-brand with the name without breaking the monochrome feel.
- **Typography:** One clean sans-serif (Inter, Söhne, or system-ui stack). Generous line-height. Headlines bold/tight tracking; body text regular weight, comfortable measure (~65-75 characters per line).
- **Layout:** Generous whitespace, max-width content containers (~1100-1200px), lots of breathing room between sections. No gradients, no drop shadows beyond subtle 1px borders or very soft elevation on cards. No stock photography — favor simple line icons, abstract geometric shapes, or plain text-led sections.
- **Motion:** Minimal — fade/slide-in on scroll at most. Nothing flashy.
- **Tone of voice:** Direct, confident, low-hype. Short sentences. No exclamation points. Speaks agency-to-agency, not agency-to-consumer.

## 2. Site Structure

Recommend 3 pages to keep it minimal and fast to build:

1. **Home** (`/`) — everything a prospective agency needs to decide to sign up
2. **Pricing** (`/pricing`) — the plans, standalone (linkable, shareable), with self-serve checkout
3. **Checkout** — no separate page needed; Lemon Squeezy opens as an overlay directly from the plan buttons on the Pricing page
4. **Onboarding** (`/onboarding`) — shown immediately post-payment; collects brand guidelines, NDA signature, and portal setup info before any production work begins

Optional 5th page if useful later: **FAQ** (`/faq`) — copy included below in case you want it standalone instead of embedded on Home.

**Flow logic:** payment happens *before* onboarding, but production doesn't start until onboarding (NDA + brand guidelines) is complete. This gets cash in hand fast while still protecting you from starting unbriefed, unprotected work.

No blog, no case studies page yet — add these later once you have real partner results.

---

## 3. HOME PAGE

### 3.1 Nav
```
Spark Brand Media          Services   Pricing   FAQ          [Get Started →]
```
Sticky, minimal, white background, thin bottom border on scroll.

### 3.2 Hero

**Eyebrow tag:** `For Amazon Agencies`

**Headline:**
> Your design bench, behind the scenes.

**Subheadline:**
> White-label creative for Amazon agencies. Listing images, A+ Content, storefronts, video, and copy — delivered unbranded, on your timeline, under your name.

**CTA:** `Get Started →`   (secondary link: `See pricing`)

**Visual note:** No hero image/illustration needed — let typography and whitespace carry it, Notion-style. Optional: a simple minimal diagram/graphic showing "Agency → Spark → Deliverable" as a clean 3-step horizontal flow, in black/white line style.

### 3.3 The Problem (short, sets up the pitch)

**Section heading:**
> Design is the bottleneck agencies don't talk about.

**Body:**
> You've got strategy, PPC, and ops dialed in. But creative keeps getting duct-taped together — a freelancer here, a designer "pretty good at Photoshop" there. Deadlines slip. Quality drifts. And every new client means another vendor search.
>
> Spark is the backend creative team you don't have to hire, manage, or explain your brand to twice.

### 3.4 What We Do (Services)

**Section heading:** `What we deliver`

Present as a clean grid (3 columns x 2 rows, or a simple list with icons — keep icons monochrome line-style):

1. **Listing Images**
   Hero image, infographics, lifestyle shots — a full 10-image set built to convert and stay compliant.

2. **A+ Content**
   Basic and Premium A+ page design, built around a real conversion sequence, not just modules filled in order.

3. **Brand Story**
   A cohesive brand narrative module that ties your client's catalog together.

4. **Storefront Design**
   Multi-page storefront builds, including embedded video.

5. **Highlight Video**
   Product highlight videos built for the listing and storefront.

6. **Optimized Copy**
   Keyword research, titles, bullets, and descriptions — written to sell, not just to fill space.

**Small note under the grid:**
> Every project starts with a creative brief, so design and copy are never guessing at each other.

### 3.5 Why Agencies Work With Us

**Section heading:** `Built for agencies, not sellers`

Four short points, presented as a clean list or 2x2 grid — no heavy icons needed, just bold micro-headline + one line:

- **Fully white-label**
  No watermarks, no branded file names, no Spark mentioned anywhere. NDA on every partnership.

- **One team, every client**
  A dedicated design slot assigned to your agency — consistent style and brand memory across your whole roster.

- **You set the terms**
  We talk to you, not your client. Briefs, revisions, and delivery all route through your team.

- **Built to scale with you**
  Monthly plans mean you're not re-negotiating a quote every time you land a new account.

### 3.6 How It Works

**Section heading:** `How it works`

Simple numbered horizontal steps (4 steps), text-led:

1. **Choose a plan**
   Pick the plan that fits your client roster and pay upfront — no sales call required.

2. **Onboard**
   Right after payment, share your brand guidelines, tone, and preferred formats. We build your dedicated portal, sign the NDA, and set up your Drive structure.

3. **Submit briefs**
   Every project starts as a ticket — brief, references, deadline. Simple, trackable, async.

4. **Get unbranded deliverables**
   Draft delivered to your shared folder for review. Revisions handled the same way. Final files, ready to hand off.

### 3.7 Pricing Preview (short — full detail lives on /pricing)

**Section heading:** `Simple monthly plans`

**Body:**
> Pick a plan, pay upfront, and get access to the full range of listing images, A+ Content, storefronts, video, and copy — mixed and matched however your clients need.

Three-column preview cards (Starter / Growth / Scale), minimal — price, one-line "roughly covers," and a `See full pricing →` link to `/pricing`. Keep this section short; don't duplicate the full pricing page here.

### 3.8 FAQ (short version — can embed top 4-5, link to /faq for rest)

See Section 5 below for full FAQ copy — pull top 4 for homepage: white-labeling, turnaround time, minimum commitment, and billing/payment.

### 3.9 Final CTA

**Section heading:**
> Ready to stop duct-taping your creative?

**Subtext:**
> Choose a plan and get onboarded today — no sales call, no waiting on approval.

**CTA:** `Get Started →`

### 3.10 Footer

```
Spark Brand Media
White-label creative for Amazon agencies.

Services      Pricing      FAQ      Get Started

© [year] Spark Brand Media. All rights reserved.
```
Keep footer minimal — no social icons needed unless you're actually active on a platform. If you are, list only that one.

---

## 4. PRICING PAGE

### 4.1 Header

**Headline:**
> Wholesale pricing, built for markup.

**Subhead:**
> Choose a plan, pay upfront, and use your credits on whatever your clients need this month.

### 4.2 Plan Cards

Three cards, side by side, minimal bordered boxes (no colored "recommended" badge — keep it black/white; if you want to highlight one plan, use a subtle "Most agencies choose this" text label instead of a colored ribbon).

**Starter**
`$399/mo`
`24 credits`
Roughly covers 1 listing image set + 1 brand story, or 1 Premium A+ page + 1 video.
`Choose Starter →`

**Growth**
`$699/mo`
`48 credits`
Roughly covers 4–6 active client accounts.
`Choose Growth →`

**Scale**
`$1,499/mo`
`112 credits`
Roughly covers 10+ active client accounts.
`Choose Scale →`

Each button leads directly to checkout for that plan — no application step first.

**Below cards, small text:**
> Need more than 112 credits/month? [Contact us](mailto:hello@sparkbrandmedia.com) for an Enterprise plan with a dedicated queue.

### 4.3 What a Credit Buys (Service → Credit Table)

Render as a clean table. This shows credit cost per service only — do not reference hours or production time anywhere on the site; credits are presented as their own unit, not tied to labor time.

| Service | Credits |
|---|---|
| Optimized Listing Copy | 1 |
| Listing Image Set (10 images) | 8 |
| Brand Story | 4 |
| Basic A+ Content | 6 |
| Premium A+ Content | 8 |
| Storefront Design | 4 |
| Highlight Video | 4 |
| Social Creative Pack | 6/week |

**Note below table:**
> Every design deliverable includes a short creative brief before production starts, at no extra cost.

### 4.4 Billing Details (short, plain-text section, no card styling needed)

**Heading:** `Billing`
- Pay upfront by card at checkout; billed monthly thereafter
- Onboarding (NDA + brand guidelines) begins right after payment — production starts once onboarding is complete
- Unused credits roll over one month, then expire
- Additional credits billed automatically at $20/credit, no work stoppage
- Cancel anytime; 1–2 month minimum commitment applies to new partnerships

### 4.5 CTA
> Ready to get started? Choose a plan above.

---

## 5. FAQ (full — embed on Home top 4-5, or use as standalone /faq page)

**Is this really white-label?**
Yes. No watermarks, no file metadata, no mention of Spark anywhere in the deliverable. Every partnership starts with an NDA.

**Do you talk to our clients directly?**
No. All communication runs through your team. We never contact your end client.

**How fast is turnaround?**
Most projects: 2–5 business days. A rush tier is available for tighter deadlines — details shared during onboarding.

**What if we go over our monthly credits?**
No work stoppage. Extra credits are billed automatically at $20/credit and invoiced at month-end.

**Do unused credits roll over?**
Yes, for one month. After that, they expire.

**Is there a minimum commitment?**
Yes, 1–2 months, given the setup involved in onboarding a new agency (brand guidelines, portal, NDA).

**How do we pay?**
By card at checkout, billed monthly. No invoicing wait — you're set up the same day you sign up.

**Where is Spark based?**
We're based in the Philippines, working async-friendly hours with solid overlap for US teams. All communication and delivery happens through Zoho Desk, so time zone is rarely a bottleneck.

---

## 6. ONBOARDING PAGE (`/onboarding`) — shown post-payment

**Headline:**
> You're in. Let's get you set up.

**Subhead:**
> A few details so we can start producing your first project — this takes about 5 minutes.

**Form fields (suggested):**
- Agency name
- Your name
- Email
- Website
- Brand guidelines (file upload, optional — a link works too)
- Preferred file formats / naming conventions (optional)
- What do you need first? (multi-select: Listing Images, A+ Content, Brand Story, Storefront, Video, Copywriting, Social Creatives, Not sure yet)
- NDA acknowledgment (checkbox + e-signature or link to signed doc)
- Anything else we should know? (optional, open text)

**Submit button:** `Complete Onboarding`

**Below form, small reassurance line:**
> Once this is submitted, we'll confirm your dedicated portal within [X] business hours and you can start submitting briefs.

---

## 7. Build Notes for Claude Code

- Keep the whole build to the 3 pages above (Home, Pricing, Onboarding) + optional /faq — resist adding sections not listed here to keep it genuinely minimal
- No client logos, testimonials, or case studies sections yet — leave room in the layout to add a simple "Trusted by" strip later, but don't fake placeholder logos now
- **Checkout: Lemon Squeezy.** This is a static site (GitHub Pages), and Lemon Squeezy works on static sites with no backend required:
  - Add this script tag once, in the `<head>` or before `</body>` on every page with a plan button (Home pricing preview + full Pricing page): `<script src="https://app.lemonsqueezy.com/js/lemon.js" defer></script>`
  - Do not self-host or bundle this script — Lemon Squeezy advises against it since it may miss feature/security updates
  - Each plan button (`Choose Starter →`, `Choose Growth →`, `Choose Scale →`) should be an `<a>` tag with class `lemonsqueezy-button`, `href` set to that plan's Lemon Squeezy checkout URL (to be generated in the Lemon Squeezy dashboard per product/variant — placeholder URLs for now, flag as TODO)
  - Clicking the button opens the checkout in an overlay automatically — no custom JS needed for the basic flow
  - In the Lemon Squeezy product settings, set the **post-checkout redirect URL** to `/onboarding` so agencies land there immediately after paying
  - No webhook/serverless function is needed for this basic flow (redirect-only). Note as a future enhancement: a webhook listener (e.g. a Cloudflare Worker) could auto-provision the Zoho Desk portal on `Checkout.Success`, but that's out of scope for the initial static build
- Onboarding form should submit to [Zoho Form / Formspree / your choice] — flag this as a TODO if no backend is wired up yet
- **Do not reference hours, production time, or labor cost anywhere in the public copy.** Credits are presented purely as a billing unit tied to services, not to internal time estimates.
- All copy above is close to final; light edits for length/rhythm are fine, but keep the no-hype, direct tone
- Suggested font pairing if using Google Fonts: **Inter** for everything (headlines + body), varying only weight — keeps it clean and Notion-like without introducing a second typeface
