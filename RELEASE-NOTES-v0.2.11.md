# Notelle* v0.2.11 — Heartfelt Notes, Shared Memories & Fullscreen Letters ♡

**Release date:** December 6, 2026  
**Release type:** Feature and patch consolidation  
**Project:** Notelle*, formerly Dearplume

*A little note, a lot of heart.*

This release brings together today's updates to Notelle*: a warmer design, note-specific occasion themes, more flexible photo presentations, sharper encrypted shared galleries, protected QR delivery, and an immersive fullscreen reading experience.

## Highlights

### A more personal Notelle*

- Rebranded Dearplume to **Notelle*** with updated app identity, logo, SVG icon and favicon.
- Refined the romantic, scrapbook-inspired UI and spread gentle animated decorations throughout the background.
- Added **Wedding**, **Confession**, **Friendship**, and **Thank You** color themes for individual notes, while keeping custom app colors available.
- Improved mobile, tablet, and desktop layouts.

### Photos, stories and occasions

- Added image drag-and-drop support in the note composer.
- Added note-specific message placement and picture presentation choices.
- Supported **ASCII first, then slideshow** and **slideshow while typing** modes.
- Kept slideshow rotation running after the message has finished typing, with manual Previous, Next, Pause and Resume controls.
- Increased the quality of compressed photos in newly generated protected links.
- Enlarged photo and message regions and replaced white side gaps around portrait photos with soft photo-based backgrounds.
- Introduced a **focus carousel** in **Big slideshow above the message**: a sharp centered picture, blurred neighboring memories, smooth transitions, and continuous looping. Other placements retain the layered scrapbook slideshow.

### More useful reading and fullscreen modes

- Reworked the shared letter into a larger desktop reading layout with an independently scrolling message area.
- Added a fullscreen paper view with **Exit fullscreen** and **Esc** support.
- Kept typing and slideshow progress intact when entering or leaving fullscreen.
- Hid unrelated page panels in fullscreen so the letter stays the focus.
- Kept the existing music component mounted across fullscreen transitions without automatically issuing a pause command. Uploaded MP3s can continue looping in the background.

### Background soundtracks

- Consolidated playback into a single floating music player and removed duplicate music sections.
- Removed the extra Hide controls button.
- Added a YouTube playback attempt on unlock with a muted-autoplay fallback when the browser blocks sound autoplay.
- Configured YouTube single-video repeat behavior and preserved native MP3 looping.
- **Note:** YouTube and Spotify may restrict hidden playback, autoplay, or repeat. Continuous hidden playback is not guaranteed for provider embeds; uploaded MP3 is the reliable audio-only option.

### Private delivery and sharing

- Added QR-ready quick-open links that help recipients access notes from another device.
- Moved QR generation into the browser so quick-open credentials do not need to be sent to an external QR image service.
- Preserved password-protected, access-salt-based encrypted short links stored with private Vercel Blob.
- Redesigned the sharing, Settings, and View Note dialogs with more balanced responsive columns and less wasted space.
- Updated note previews and sharing information exports.

### Quality, security and compatibility

- Addressed the reported React/ESLint and TypeScript issues from the earlier updates.
- Updated direct dependencies and vulnerable transitive packages; local checks on v0.2.3 reported **0 vulnerabilities** at that point.
- Preserved existing notes, encrypted links, QR links, backups, expiration options, and legacy data formats.
- No account system or database migration is required for this release.

## Verification

Across the updates, encrypted-sharing tests, TS/TSX syntax checks, and CSS parsing were reported passing. The locally run v0.2.3 `npm run test:share`, `npm run typecheck`, `npm run lint`, `npm run build`, and `npm audit` checks passed, with zero vulnerabilities at that point. Later fullscreen continuity changes were tested with sharing tests and syntax checks, but still need a final local build and browser check before publishing this consolidated release.

## Upgrade notes

- Apply the latest v0.2.10 source or update patch before preparing the release.
- Increment the patch version from `0.2.10` to `0.2.11` with `npm version patch --no-git-tag-version`.
- Generate new share links to benefit from the improved photo resolution; older links retain their existing compressed images.
- Check the focus carousel, fullscreen, slideshow, QR unlock and music playback in your target browsers. Provider autoplay restrictions still apply.

---

**Tag:** `v0.2.11`  
**Release title:** `Notelle* v0.2.11 — Heartfelt Notes, Shared Memories & Fullscreen Letters ♡`
