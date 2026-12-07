# Claude Code prompt: "Selected work" carousel under the homepage hero

Paste everything below into Claude Code, from the website's project folder. Paste the mockup link or a screenshot of the mockup in the same message.

---

Add a **"Selected work" carousel** to the homepage of thesparkfully.com, placed **immediately below the hero section and above the section that follows it** (the one that begins with the short label row and "Design is the bottleneck agencies don't talk about"). It is a **plain visual divider** between the hero and the next section: just the moving strip of images with one small row of controls above it. There is **no heading, no eyebrow and no intro text**, and no extra section styling. It must not read as part of the hero or as a new section with its own title. Match the approved mockup that comes with this message.

**This is an addition only. Do not change the existing layout, copy, styles or behaviour of any other part of the website.** The only edits outside the new section are the markup insertion point on the homepage and, if the site's CSS/JS are in shared files, the new rules and script for this section, namespaced so they cannot affect anything else. Do not restyle, reorder or "tidy" existing code. In the mockup, the dashed boxes labelled "existing hero" and "existing next section" stand for the real sections, which stay exactly as they are.

## 1. First, look before you build

- Read the repository. The public pages look like plain static pages (`index.html`, `portfolio.html`, `pricing.html`). Confirm the stack. Use the site's **existing** CSS variables, fonts, colours, button styles, spacing scale and container width. Do not introduce a new font, colour or framework. The mockup uses placeholder colours, so the site's real tokens win wherever they differ.
- Look at `portfolio.html` (the "Work" page) so you know the correct URL for the "See all work →" link. Do not change that page.
- If the site is not static HTML, adapt to its real stack and tell me what you found. Do not add dependencies. No carousel library: use plain HTML, CSS and a small amount of vanilla JavaScript in the site's existing script/CSS structure.
- Do not change any other section or page. The only edit outside the new section is the insertion point on the homepage. The "See all work →" link points to the existing Work page, which stays unchanged.

## 2. Behaviour

**The strip moves continuously by itself, and the visitor can also move it by hand.**

- **Continuous movement.** The cards drift slowly to the left, about 45px per second, in a seamless loop (when the last card leaves, the first is already behind it). Build it with `requestAnimationFrame` moving `scrollLeft` of the scrolling container, so the same container also supports manual scrolling. Do not use a CSS keyframe marquee, because it cannot be scrolled by hand. Make the loop with duplicated sets of cards (three copies in total), mark the extra copies `aria-hidden="true"` with no focusable controls, and when the position leaves the middle copy, jump back by exactly one set's width so it is invisible.
- **A fixed-height strip with variable-width cards.** Our images have mixed shapes (square, wide banners). Every card has the same **height** and a width that follows the image's own aspect ratio (`aspect-ratio`), so nothing is cropped or stretched. Height: about 380px on desktop (≥1024px), 300px on tablet, 220px on phones. Gap 16px.
- **Alignment.** The first card starts aligned with the left edge of the site's content (the same left edge the hero's text uses) and the strip runs off both edges of the screen. Fade the last 80px on each side with a mask so cards slide in and out softly.
- **Manual control.** Previous / next buttons are round 48px outlined buttons in a controls row directly above the strip (see section 3). Each moves the strip by one card with a smooth scroll. Touch swipe, trackpad and mouse wheel work natively. Mouse drag works on desktop (pointer events, with a drag threshold so a drag never counts as a click). Keyboard: with the strip focused, Left/Right arrows move by one card.
- **It pauses whenever the visitor is interacting**, and resumes by itself afterwards:
  - while the pointer is over the strip (resume 0.8s after it leaves)
  - while it has keyboard focus
  - while a finger is on it, and 2.5s after the finger lifts
  - while dragging, and 2.5s after
  - for 4s after an arrow click and 2.5s after any manual scroll (detect this by comparing the real `scrollLeft` with your own position)
  - while the lightbox is open
  - while the tab is hidden or the section is off screen (use `document.hidden` and IntersectionObserver, so it does no work when nobody sees it)
- **A pause/play button** is a round 48px outlined button in the same row, to the left of the previous button (pause icon while moving, play icon while paused, `aria-pressed` and a label that changes between "Pause movement" and "Play movement"). It is required because content that moves by itself for more than 5 seconds must be pausable (WCAG 2.2.2).
- **`prefers-reduced-motion: reduce`:** no automatic movement at all. The strip is a normal manually scrollable strip, the pause button is hidden, and scrolling is instant instead of smooth.
- **Click a card** to open it larger in a simple lightbox: dark backdrop, the image at its natural shape (no caption), previous/next, a close button, Esc to close, focus trapped inside and returned to the card on close, body scroll locked while open. On mobile it fills the screen. Use the 1400px image there.
- **A "See all work →" link** in the controls row, pointing to the existing Work page (`portfolio.html`). Do not change that page.
- **Not wanted:** no labels, captions or watermarks on the images, no heading or intro text above or below the strip, no counter or numbers like "01 / 10", no progress bar, no dots, no decorative accents, no entrance animation. The mockup shows exactly what is wanted.

## 3. Layout

There is **no heading and no intro copy** in this section. There is the strip, and one row of controls above it.

**Controls row.** Directly above the strip, aligned to the site's content container and right-aligned, in this order from left to right: the text link `See all work →` (underlined, small and semi-bold, using the site's link style), then the pause/play button, then the previous button, then the next button. 20px between the link and the buttons, 10px between the buttons. The left side of the row is empty. Previous and pause/play are outlined round buttons (transparent fill, 1.5px border in the text colour); next is a filled round button (text colour fill, light icon). 36px between the row and the strip.

**Cards show the image only.** No caption, no label, no badge, no watermark and no overlay of any kind on or over the images, and no text under them. Use the alt text from the table in section 4 for accessibility.

Vertical spacing: about 48px above the controls row and about 72px below the strip (or the site's own section spacing if it is smaller), so it reads as a divider and not a new section. The strip sits on the site's page background, with no borders. Use only the site's own colours: no new accent colour. Cards have the site's corner radius (use 12px if none is defined) and a very soft shadow.

## 4. Images

I am giving you 10 web-ready JPEGs (max 1400px on the longest side) in `carousel-images.zip`. Put them in the site's existing assets/images folder under a new `work/` subfolder, using these names:

Keep this exact order. It alternates square and wide images, and alternates the bold, colourful or dark images with the softer, muted ones, and it loops back to the first card cleanly.

| Order | File | Shape | Alt text |
|---|---|---|---|
| 1 | `trevi-wide.jpg` | wide | Four colourful electrolyte drink sticks surrounded by splashing water, ice and fruit |
| 2 | `bloom-lifestyle.jpg` | square | A woman at a wooden table holding a glass of green drink beside a tub of greens powder, with coconut and spinach |
| 3 | `mugs-wide.jpg` | wide | A set of six colourful patterned ceramic mugs stacked on a slate board with coffee beans around them |
| 4 | `yorkie-square.jpg` | square | A Yorkshire terrier sitting next to a jar of soft chews on a marble stand |
| 5 | `nubest-wide.jpg` | wide | A bottle of kids' probiotic gummies with three icons for immunity, digestion and nutrient absorption on a bright background |
| 6 | `bloom-ingredients.jpg` | square | A tub of greens powder surrounded by coconut, spinach, blueberries, raspberries and a spoon of green powder |
| 7 | `backpack-wide.jpg` | wide | A woman in a trench coat walking down a city street wearing a floral quilted backpack, with a close-up of the fabric |
| 8 | `yorkie-promise.jpg` | square | A woman holding a Yorkshire terrier, with quality badges beside them |
| 9 | `mintoiro-wide.jpg` | wide | A desk with colour swatches, a trend report and skincare products in soft window light |
| 10 | `mugs-square.jpg` | square | Two patterned ceramic mugs of coffee on a wooden counter with a pour-over coffee maker and croissants |

Performance and layout stability:
- If the repo's tooling allows it without adding a heavy build step, also generate 800px-wide versions and WebP, and serve them with `srcset`/`sizes` and `<picture>`. If not, serve the JPEGs as they are and say so in your report.
- Every `<img>` has explicit `width` and `height` attributes matching its real size, plus CSS `aspect-ratio`, so the page never jumps while images load (target CLS 0 for this section).
- `loading="lazy"` and `decoding="async"` on all images (the section is below the hero). Do not preload any. The duplicated cards reuse the same image files, so there are no extra downloads.
- No images may be loaded by JavaScript that aren't already in the markup.

## 5. Accessibility

- The strip has `role="region"`, `aria-roledescription="carousel"` and `aria-label="Selected work"`. There is no visible heading, so give the wrapping `<section>` no label of its own, to avoid two landmarks with the same name.
- Each card is a real `<button>` (not a div) containing the image, with the alt text from the table in section 4; the button is named by that alt text, so it has no extra label.
- Previous/next buttons have `aria-label`s ("Previous work", "Next work"); the pause/play button as described above. The controls are real `<button>` and `<a>` elements, reachable by Tab, with visible focus styles. Nothing in the strip is an `aria-live` region.
- The duplicated cards are `aria-hidden` and not focusable, so a screen reader and the Tab key meet each work once.
- Colour contrast at least 4.5:1 for text and controls; focus styles visible on every control.
- Test with keyboard only.

## 6. Test

Run the site locally. Check at widths 390, 768, 1280 and 1920:
- no horizontal page scroll (only the strip scrolls), no layout shift, the cards slide in and out softly at both edges
- it moves on its own, the loop is seamless in both directions (let it run through at least two full loops, and scroll backwards past the start), and the jump back is invisible
- it pauses on hover, focus, touch, drag, arrow click, lightbox open, hidden tab and the pause button, and resumes as described
- swipe (use device emulation), mouse drag, wheel, buttons and keyboard
- the rest of the homepage is pixel-identical to before: compare screenshots of the hero and the following section before and after, at the same four widths
- the lightbox: open, previous/next, Esc, focus trap and return, scroll lock
- `prefers-reduced-motion` on (no movement, no pause button) and off
- no console errors and no 404s for the images
If Playwright or a similar tool is already in the repo or easy to use, take screenshots at the four widths. Do not add test frameworks to the site just for this.

## Hard rules

- Never print, log or commit a secret, token or key. Do not touch `.env*` files.
- Work locally. Do not deploy and do not push. Make the commits on a new branch (for example `work-carousel`) and tell me the commands to preview and to merge.
- Do not touch any other section, page or shared style beyond what the first section of this brief allows. If something in the existing code gets in the way, tell me instead of changing it.
- The movement is time-based only. Do not link it to the page scroll.
- Do not add optional extras (filters, categories, video, counters, progress bars, dots, decorative elements). If something is ambiguous, choose the smallest change that matches this brief and list it under "Decisions".

## Report back

1. The stack you found, and the files you changed or added, one line each.
2. Which existing CSS variables, fonts and components you reused.
3. Whether you generated 800px and WebP versions, and the total size of the work images.
4. Test results and the screenshots (or why you couldn't take them).
5. Decisions you made, and anything you could not do.
