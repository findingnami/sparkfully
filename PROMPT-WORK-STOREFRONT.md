# Claude Code prompt: add the two storefront mockups to the Work page

Paste everything below into Claude Code, from the website's project folder.

---

Add two storefront mockups to the **Storefront Design** section of the **Work page** (`portfolio.html`). The images are in a zip file I put in the `assets` folder: `storefront.zip` (find it with a search if it is not directly in `assets`).

## 0. Rules

- Change only what this brief names. Do not touch any other section, page, style or script. Do not change the homepage or its strip of work images.
- Work locally on a **new branch** (for example `work-storefront`). Do not push and do not deploy. Tell me the commands to preview and to merge.
- No new dependencies in the repo. You may use any tool already installed on this machine for image conversion, or install one temporarily outside the repo.
- Never print, log or commit a secret. Do not touch `.env*` files.
- Treat the zip as untrusted: unzip it into a new empty temporary folder **outside the repo**, not into `assets` or the site.

## 1. Look first

- Read `portfolio.html`, especially the **Storefront Design** section. As of today it has a short intro, **one placeholder marked "Sample to be added"**, and a bulleted list naming three pages (Home, Category page, Product page). Confirm that this is still what the page has, and tell me about any difference.
- The **Basic A+ Content** and **Premium A+ Content** sections already show tall, full-page samples with a "Scroll to view full page" note. Study exactly how those are built: the wrapper, the scrolling box and its height, the image markup (`width`, `height`, `loading`, `decoding`, `alt`), the CSS, and the note's markup. Storefront mockups are most likely the same kind of tall, full-page image, so the new ones should be built **the same way**. Tell me if the storefront images turn out to be a different shape and what you did about it.
- Look at the existing A+ `.webp` files: pixel width, pixel height, file size and quality. Your output must match them in width, quality and approximate file size per pixel.
- Open the zip contents and **look at every image** (you can view images). Report how many there are, their formats and dimensions, any files that are not images (ignore those, such as `__MACOSX` or `.DS_Store`), and what each image shows (for example a home page, a category page, a product page).

## 2. If the numbers do not fit, stop

- Two images are expected. **If the zip has any other number of images, stop before changing the page** and tell me what you found and what you propose.
- WebP has a hard limit of 16,383 pixels on each side. If a tall image would exceed that after matching the width of the existing A+ images, **stop and tell me**, with the dimensions, and propose options (for example a lower width, or JPEG for that one image). Do not split, crop or stretch the design on your own.

## 3. Prepare the images

- Convert each image to `.webp` with the **same pixel width, quality and approximate file size per pixel as the existing A+ images**. If a source is wider, scale it down to match. Do not upscale. Strip metadata. Do not alter the design in any way.
- Name them in the style of the existing files, in a new `storefront` subfolder next to the existing `listing` and `brand-story` ones: `/images/portfolio/storefront/storefront-01-<slug>.webp` and `storefront-02-<slug>.webp`, where the slug says what the page is (for example `home`, `category`, `product`), based on what you see.
- Do not commit the extracted originals or the zip contents.

## 4. Put them on the page

- Replace the "Sample to be added" placeholder with the two mockups, built exactly like the A+ full-page samples, including the "Scroll to view full page" note in the same style and position. The order is the page order of the site: Home, then Category, then Product, using whichever two the images are. If both are the same kind of page, keep the zip's own order and tell me.
- Keep the bulleted list of the three pages (Home, Category page, Product page) and the section intro **unchanged**, and tell me in the report if the two mockups do not match any of the three names.
- **Alt text** follows the A+ pattern: describe the modules or sections visible on the page, in a short sentence or two, written from what each image actually shows. Do not name a brand in visible text on the page if the A+ samples do not (check how they do it). Do not copy long text out of the image, and do not give both images the same alt text.
- Remove the "Sample to be added" placeholder and any placeholder-only CSS **only if nothing else on the site uses it**. Check shared styles first. The nine empty "Add sample" slots in the Listing Images section are not part of this job, so leave them as they are.
- Do not add a lightbox, filter, caption, link or any other new feature.

## 5. Do not publish the zip by accident

The zip is in `assets`. Check whether that folder is deployed as part of the site, and whether the zip is tracked by git:
- If the zip would be publicly downloadable from the website, or is tracked in git, **do not delete it**. Tell me, and recommend where it should live instead (outside the deployed folder, or in `.gitignore`).
- Do not commit the zip.

## 6. Verify

Run the site locally and check the Work page at widths 390, 768, 1280 and 1920:
- the two storefront mockups look and scroll exactly like the A+ samples (same box height, spacing, borders, alignment and note), and the full page of each mockup can be scrolled to the bottom
- both images load, none returns a 404, there is no console error and no horizontal scroll
- the images are lazy loaded, and the page does not shift while loading
- list each new file's pixel size and file size, and the total added to the page
- the other sections of the page (Listing Images, A+ Content, Brand Story, header, footer, the anchor links at the top) look and work exactly as before. Compare before-and-after screenshots at the four widths.
- the anchor link "Storefront Design" at the top of the page still jumps to the right place

If Playwright or a similar tool is already in the repo or easy to use temporarily, use it for screenshots. Do not add test tooling to the repo.

## 7. Report back

1. What the zip contained (count, formats, sizes, what each image shows) and the order you chose.
2. The files you added and changed, one line each, with the size of each new image.
3. How the new section is built compared with the A+ samples, and anything that differs.
4. The alt text you wrote for each image.
5. Whether the mockups match the three page names in the list.
6. What happened with the zip (location, tracked or not, deployed or not) and your recommendation.
7. Test results and screenshots, and anything you could not do or had to decide.
