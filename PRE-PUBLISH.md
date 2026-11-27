# Pre-publication checklist

The design and content were retained. Project PNG files were losslessly optimized. Basic Person structured data was added to the homepage.

## After selecting the actual public URL
- Add absolute canonical URLs and og:url, and convert og:image and twitter:image to absolute URLs on each page.
- Generate sitemap.xml for the homepage, projects index, seven case studies and CV; exclude 404. Add robots.txt at the domain root referencing the sitemap. For a GitHub Pages subpath, coordinate robots.txt with the host root.
- Verify the public site in Google Search Console and submit the sitemap.

## Manual checks
- Run Start Website.command on macOS; test Safari and Chrome, both languages, widths 320–1440px, keyboard navigation, image enlargement and Escape, CV open/download, contact and copy actions.
- Run Chrome DevTools Lighthouse on the public URL for mobile and desktop; review accessibility and performance findings.
- Confirm rights to publish the bundled fonts and project screenshots; review personal contact details and the CV before publishing.

## Verified in this review
- 11 HTML pages: local links, resources and fragment targets resolve.
- site.js passes Node syntax check.
- Chromium navigation was blocked by environment administrator policy; rendered layouts and Lighthouse scores are not verified.
