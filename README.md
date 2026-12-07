# Pastelitos Papichy's — one-page bilingual site

**Project:** Static HTML/CSS/JS website built for the Lutz location (26242 Wesley Chapel Blvd). No frameworks or build tools are required.

## Open locally
Open `index.html` in any modern browser, or serve this folder locally for the closest production behavior:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`.

## Deployment
Upload this folder to any static site host (Vercel, Netlify, Cloudflare Pages, GitHub Pages). Set the root directory to this folder and leave the build command empty. **No public deployment has been performed by this delivery.** For a branded URL such as `papichys-lutz.vercel.app`, connect a publishing account and verify the chosen name is available.

Before public launch, change `og:image` and `twitter:image` meta tag values in `index.html` to **absolute HTTPS URLs** from your published domain for optimal social sharing. Verify the restaurant's current opening hours, prices, reviews, and authorization for use of its branding.

## Assets and production
- `assets/papichys-cinematic-loop.mp4`: custom 1920 × 1080, 24 fps, 10-second seamless animated still-life sequence. Generated from an original AI-created illustration, using motion graphics (not a dedicated text-to-video model); H.264 progressive MP4, muted autoplay.
- `assets/hero-poster.jpg`: poster/fallback frame for the video.
- `assets/the-spread.jpg`: generated editorial food illustration used in the story section.
- `assets/og-image.jpg`: 1200 × 630 Open Graph social share art.
- `assets/favicon.svg`: original vector icon.

Food images are **editorial illustrations**, not photographs of the restaurant's actual dishes. No audiovisual assets are fetched from an external host. Only optional Google Fonts are requested externally; system-font fallbacks keep the site functional offline.

## Features
- English/Spanish language toggle with local preference, translating hero/about/menu/hours/footer; verbatim review excerpts remain in their original English.
- 3-level transform-based scroll parallax (video, grain, foreground/stamp), requestAnimationFrame and passive scroll listeners.
- Mobile drawer navigation, responsive menu filters, view-source accessible and real HTML content.
- `prefers-reduced-motion`: pauses video and disables motion and reveal effects.
- Tap-to-call `tel:+18135769970`, Google Maps directions link, direct link to Uber Eats listing.
- SEO title/description, OG social image, Restaurant schema.org JSON-LD, accessible landmarks and controls.

## Source/accuracy notes
Restaurant location, phone and hours corroborated with a live business lookup; product examples and prices were supplied in the project brief and also appear on third-party ordering pages. Prices may change. The three very short verbatim review highlights appear on the Lutz Uber Eats listing by Brandon D., Rosmery B., and Josee J. Review text is not translated or changed.

Source page: https://www.ubereats.com/store/pastelitos-papichys-lutz/nOubqr_-Ubq1Gq1IvZPNRQ

For a true AI-generated video sequence (as opposed to animated generated stills), generate a 1080p+ clip through a separate video service, replace `assets/papichys-cinematic-loop.mp4`, and test the loop; the site requires no code changes.
