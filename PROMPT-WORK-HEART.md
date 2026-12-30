# Claude Code prompt: add the "heart" listing images to the Work page

Paste everything below into Claude Code, from the website's project folder.

---

Add a new set of listing images to the **Work page** (`portfolio.html`), in the **Listing Images** section. The images are in a zip file I put in the `assets` folder: `listing images heart.zip` (the name has spaces; find it with a search if it is not directly in `assets`).

## 0. Rules

- Change only what this brief names. Do not touch any other section, page, style or script. Do not change the homepage or its strip of work images.
- Work locally on a **new branch** (for example `work-heart`). Do not push and do not deploy. Tell me the commands to preview and to merge.
- No new dependencies in the repo. You may use any tool already installed on this machine for image conversion, or install one temporarily outside the repo.
- Never print, log or commit a secret. Do not touch `.env*` files.
- Treat the zip as untrusted: unzip it into a new empty temporary folder **outside the repo**, not into `assets` or the site.

## 1. Look first

- Read `portfolio.html`, especially the **Listing Images** section. As of today it has two sets of nine images (one for Bloom Greens & Superfoods, one for The Yorkie Chew, named `/images/portfolio/listing/bloom-01-main.webp` to `bloom-09-guarantee.webp` and `yorkie-01-main.webp` to `yorkie-09-promise.webp`), followed by **nine empty "Add sample" slots marked 1:1**. Confirm that this is still what the page has, and tell me about any difference.
- Study how an existing set is built: the wrapper and any set heading or label, the markup of each image (attributes such as `width`, `height`, `loading`, `decoding`, `alt`), the CSS and any placeholder styling. The new set must be built in **exactly the same way**.
- Look at the existing `.webp` files: their pixel size, file size and quality. Your output must match them.
- Open the zip contents and **look at every image** (you can view images). Report how many there are, their formats and dimensions, any files that are not images (ignore those, such as `__MACOSX` or `.DS_Store`), and what each image shows.

## 2. Decide the brand name and order

- The zip name suggests the set is for a brand or product called "heart". Read the images to find the **exact brand and product name** as it appears on them, and use that name consistently in the file names and alt text. If it is not clear, use "Heart" and flag it in your report so I can correct it.
- Put the images in a sensible order: the main image first, then the others in the same story order the existing sets follow (main image, benefits, key details, lifestyle, trust and guarantee at the end). Use the numbering from the zip file names if it already gives an order, and tell me which order you chose.

## 3. If the numbers do not fit, stop

- Nine images fit the nine empty slots. **If the zip has any other number of images, or any that are not square (1:1), stop before changing the page** and tell me what you found and what you propose. Do not crop, stretch or invent images.

## 4. Prepare the images

- Convert each image to `.webp` with the **same pixel size, quality and approximate file size as the existing Bloom and Yorkie images**. If a source is larger, scale it down to match. Strip metadata. Do not upscale. Do not alter the design in any way.
- Name them following the existing pattern: `<brand>-NN-<slug>.webp`, for example `heart-01-main.webp`, where `NN` is `01` to `09` and the slug says what the image is, in the same style as `guarantee` and `promise` in the existing names. Put them in `/images/portfolio/listing/` next to the others.
- Do not commit the extracted originals or the zip contents.

## 5. Put them on the page

- Replace the nine empty "Add sample" slots with the nine new images, built exactly like the existing sets: same wrapper, same attributes, same lazy-loading, with explicit `width` and `height` matching the files so the page does not jump while loading.
- If the existing sets have a label or heading naming the brand, add the same kind of label for this set, in the same style, with the brand name from section 2.
- **Alt text** follows the pattern of the existing sets: it names the brand and describes the image in a short sentence (for example the Bloom ones start with the brand). Write each one from what the image actually shows. Do not copy text that appears inside the image word for word, and do not repeat the same alt text twice.
- Remove only the nine "Add sample" placeholders of this Listing Images section, and any placeholder-only CSS **if nothing else on the site uses it** (check the Storefront Design placeholder before you remove anything shared). Do not touch the Storefront Design placeholder.
- Do not add a lightbox, filter, caption or any other new feature.

## 6. Do not publish the zip by accident

The zip is in `assets`. Check whether that folder is deployed as part of the site, and whether the zip is tracked by git:
- If the zip would be publicly downloadable from the website, or is tracked in git, **do not delete it**. Tell me, and recommend where it should live instead (outside the deployed folder, or in `.gitignore`).
- Do not commit the zip.

## 7. Verify

Run the site locally and check the Work page at widths 390, 768, 1280 and 1920:
- the new set looks exactly like the Bloom and Yorkie sets: same sizes, spacing, rhythm, alignment and borders
- all nine images load, none returns a 404, there is no console error and no horizontal scroll
- images below the fold are lazy loaded, and the page does not shift while loading
- the total size added to the page (list each new file's size and the total)
- the other sections of the page (A+ Content, Brand Story, Storefront Design, header, footer, the anchor links at the top) look and work exactly as before. Compare before-and-after screenshots at the four widths.
- the anchor link "Listing Images" at the top of the page still jumps to the right place

If Playwright or a similar tool is already in the repo or easy to use temporarily, use it for screenshots. Do not add test tooling to the repo.

## 8. Report back

1. What the zip contained (count, formats, sizes, what each image shows) and the order and brand name you chose.
2. The files you added and changed, one line each, with the size of each new image.
3. How the new set is built compared with the existing ones, and anything that differs.
4. The alt text you wrote for each image.
5. What happened with the zip (location, tracked or not, deployed or not) and your recommendation.
6. Test results and screenshots, and anything you could not do or had to decide.
