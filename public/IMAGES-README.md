# Images for Esco Lawn Care and More

Add your actual property and logo images to this folder, then update the references in the components.

## Recommended images

1. **esco-hero.jpg** – Strong hero image (e.g., well-maintained lawn, curb appeal)
2. **esco-property.jpg** – Featured work / results image
3. **esco-logo.png** – Business logo (optional; navbar currently uses text branding)

## Current placeholders

- `esco-hero.svg` – Placeholder used in Hero and FeaturedWork
- `esco-property.svg` – Placeholder used in FeaturedWork

## How to switch to your images

1. Add your `esco-hero.jpg` and `esco-property.jpg` to the `public` folder.
2. In `components/Hero.tsx`, change `src="/esco-hero.svg"` to `src="/esco-hero.jpg"`.
3. In `components/FeaturedWork.tsx`, change both image `src` values to your JPG paths.
4. Remove or keep the SVG placeholders; they will no longer be used.
