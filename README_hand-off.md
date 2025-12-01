Urban Restaurant — Hand-off Guide
==================================

Files included:
- index.html             -> Main single-page landing page (drop into site root)
- css/style.css          -> Stylesheet
- js/main.js             -> Lightweight interactions (review carousel, lightbox, reserve link)
- images/*.svg           -> Placeholder images (replace with real photos, keep same filenames)

Quick deploy:
1. Upload the entire folder contents to your hosting public folder (e.g., public_html).
2. Ensure index.html is at the root (or point your domain to the folder).
3. Replace the images in /images with your optimized photos (JPEG/WebP). Keep file names or update references in index.html.
4. Update the reservation action in js/main.js (function openBooking) to integrate your booking provider (OpenTable, Resy, Google Bookings or an embedded widget).
5. For WordPress: this HTML can be added to a theme's custom page, or converted into a template. Alternatively, use Elementor and re-create the sections.

Performance & SEO notes:
- Replace SVG placeholders with compressed WebP/JPEG and add width/height attributes for layout stability.
- Add server-level caching (e.g., gzip/brotli, cache-control).
- If images are large, use lazy-loading. This static page keeps resources minimal.

Accessibility notes:
- Skip link included.
- Lightbox uses role="dialog" and aria-hidden toggles.
- Buttons have aria-labels. Improve by adding focus-trap if the lightbox becomes complex.

Need me to:
- Replace placeholders with your real photography (I can optimize + swap in).
- Wire up a real booking widget (OpenTable/Resy/Google) or build a small booking form with backend.
- Convert to WordPress/Elementor with editable fields.

Contact:
- reservations@urban.example
