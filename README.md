# Pilot Light Apps website

A free static website designed for GitHub Pages. App cards are data-driven so the site can expand without changing the page structure.

## Current public configuration

- Website: `https://pilotlightapps.com/`
- Contact: `support@pilotlightapps.com`
- Wallpaper Pilot 1.0.1: `https://apps.microsoft.com/detail/9NBKPH45G9RM` (7-day trial, then USD1.99 once)
- Wallpaper Pilot on itch.io: `https://echoofhumanity50.itch.io/wallpaper-pilot`
- Display / Audio Switcher 1.0.0: `https://github.com/pilotlightapps/Pilot-Light-Apps/releases/download/display-audio-switcher-v1.0.0/DisplayAudioSwitcher-Windows.zip`
- Display / Audio Switcher on itch.io: `https://echoofhumanity50.itch.io/display-audio-switcher`
- Picture Pilot Sorter 0.5.0: `https://apps.microsoft.com/detail/9PDCPW31CW5G` (7-day trial, then USD1.99 once)
- Donate: `https://buymeacoffee.com/capto50z`
- Wallpaper Pilot status: `Available`
- Display / Audio Switcher status: `Available`
- Picture Pilot Sorter status: `Available`
- Video Pilot status: `Public test — not final`
- Screenshot: `assets/wallpaper-pilot-screenshot.png`
- Switcher screenshot: `assets/display-audio-switcher-screenshot.png`
- Picture Pilot screenshot: `assets/picture-pilot-screenshot.jpg`
- Dedicated pages: `wallpaper-pilot.html`, `display-audio-switcher.html`, `picture-pilot.html`, and `video-pilot.html`

The website uses version-specific GitHub release URLs. This prevents a release
for one app from silently changing another app's Download button. When an app is
updated, publish its new release first, verify the uploaded asset, and then change
only that app's URL in `apps.js`, then run `node scripts/build-product-pages.cjs`.

Once an app is certified and publicly available in Microsoft Store, its website
download uses Store only. Historical GitHub assets and itch pages remain preserved.
Apps not yet live in Store keep their version-specific direct downloads. Keep the
shared app data and generated product page synchronized.

## Add another app later

Open `apps.js`. Copy an existing app object, give it a unique slug and page URL,
and change its information. Copy one of the small dedicated HTML page shells and
set its `data-app-slug` to the same slug. The home directory and full app page
both use the shared data. After editing `apps.js` or the shared `app-detail.js`
renderer, run `node scripts/build-product-pages.cjs` and commit the updated HTML
pages. Run it with `--check` before publishing to catch stale product pages.
The product text, screenshots, and download links are present in the initial HTML
so visitors and search crawlers do not need JavaScript to see them.

Follow `RELEASE_MANAGEMENT.md` for tag names, testing labels, checksums, public
verification, analytics baselines, and the final status change from testing to
available.

## GitHub Pages configuration

The repository publishes from the `main` branch and `/ (root)` folder.
The custom domain is `pilotlightapps.com`; keep the `CNAME` file in the repository root.

## Privacy-focused website analytics

The public site uses Cloudflare Web Analytics to understand aggregate traffic,
referrers, general device/browser information, and site performance. The website
privacy disclosure is in `privacy.html`. Wallpaper Pilot itself does not send
usage analytics to Pilot Light Apps.

The website's Cloudflare DNS records are DNS-only so GitHub Pages remains the
direct host. Keep the manual Cloudflare beacon on every public HTML page. If the
website is intentionally moved behind Cloudflare's proxy and automatic analytics
is enabled later, remove the manual beacon first so visits are not counted twice.

GitHub release-asset download counts are used as an approximate download measure.
See `ANALYTICS_BASELINE.md` for the starting count and its limitations.

## Preview on your computer

Double-click `index.html`. The site can also be previewed with a local web server, but one is not required for basic review.

## Video Pilot public-test release

Video Pilot 0.1.0-beta.8 uses tag `video-pilot-v0.1.0-beta.8-public-test` and
portable asset `VideoPilot-Windows-0.1.0-beta.8.zip`. Its dedicated page is
`video-pilot.html` and screenshot is `assets/video-pilot-screenshot-beta8.png`.
The prerelease includes separate third-party source ZIP parts, SHA-256 checksums,
tester instructions, privacy and release notes. Publish and verify the assets
before deploying the listing. Keep the existing stable app marked Latest.
VEGAS import/render, physical restart/resume, another PC and AMD hardware remain
tester acceptance targets; keep Video Pilot labeled Public test — not final.
