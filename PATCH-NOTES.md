# v0.2.11 — Focus carousel for the big slideshow (2026-12-06)

- **Big slideshow above the message** now uses a focus carousel: one crisp centered memory with the previous and next pictures softly blurred at the sides.
- Automatic looping, Previous/Next, and Pause/Resume are preserved. Both ASCII-first and slideshow-while-typing modes work without changing the encrypted note format.
- The side-by-side photo/message placement keeps its original stacked scrapbook design.
- Responsive carousel sizing adapts to phones and desktop; reduced-motion users see instant slide changes.
- No dependencies, storage migration, or new environment variables.

# v0.2.10 — Fullscreen soundtrack continuity (2026-12-06)

- Removed the app's forced YouTube pause when entering or leaving paper-only fullscreen.
- Keep the Spotify embed mounted across fullscreen transitions instead of replacing it.
- Preserve the single music player, loop settings, current playback state and paper-only fullscreen layout without remounting.
- Uploaded MP3s continue playing and looping in fullscreen. YouTube/Spotify playback when hidden is provider- and browser-dependent and is not an officially supported YouTube audio-only mode.
- Existing notes, short links, QR links and encryption remain unchanged.

## v0.2.9 — Paper-only fullscreen

- **Fullscreen shows just the paper:** The entire recipient side panel, including the YouTube/Spotify video player, is hidden while viewing the letter fullscreen on desktop, tablet, or mobile. The photo slideshow and typewriter message remain visible.
- **Respect provider playback requirements:** YouTube is paused when the player is hidden, and Spotify's embed is unloaded. Leave fullscreen and press Play to resume provider music. Uploaded MP3s can keep looping without a visible control.
- **No data migration:** Existing notes, themes, protected links, and QR codes still work. This is a presentation change only.

## v0.2.8 — Fullscreen letter view and repeating soundtrack

- **Fullscreen letter:** The opened note has a **Fullscreen** button at the top-right of the paper. It uses the browser Fullscreen API when supported, and a screen-filling fallback on other browsers. **Exit fullscreen** or **Esc** returns to the standard reader. This affects only the viewing experience, not the note, sharing link, or saved settings.
- **Keep reading and playing:** The typing animation, ASCII reveal, and endless photo slideshow continue in fullscreen. Long text still scrolls inside the paper. Exiting fullscreen does not reset the message or soundtrack.
- **MP3 soundtrack:** Uploaded MP3s already use native `<audio loop>` and continue playing when the visual controls are hidden in fullscreen; exit fullscreen to pause or change volume.
- **YouTube repeat:** The official YouTube iframe player now requests single-video looping (`loop=1` with its own `playlist` ID) and also replays from the start if the API reports a video-end event. Manual Pause still works. Autoplay with sound may be blocked by the browser.
- **Official embeds stay visible:** When YouTube or Spotify is attached, a small portion of the fullscreen reader retains the official provider player. YouTube requires its video viewport to stay visible; Spotify playback and repeat depend on Spotify's own controls and policies.
- **Preserved data:** No encryption, note, backup, short-link, or QR changes. No new packages or environment variables.

Manual browser checks recommended: open a password-protected note, choose fullscreen, verify Esc/exit, start an MP3 or YouTube track, let it reach the end, and confirm the slideshow and letter do not reset.

## v0.2.7 — Occasion Themes & Balanced Modals

- Added four note-specific occasion palettes: **Wedding** (champagne gold), **Confession** (blush rose), **Friendship** (apricot lilac), and **Thank You** (sage green).
- Choose a palette in the composer or change it directly on each saved note card. **My colors** keeps the global custom palette from Settings.
- Occasion styles carry into new password-protected shares, and the recipient's paper and background reflect the selected note theme. Old links retain their original colors.
- Preserved theme selection in local IndexedDB notes and JSON backup imports/exports, including validation of unknown themes.
- Reworked the share confirmation into compact side-by-side link controls and a QR section, removing the large empty QR space.
- Reworked the View Note modal with a large main image, selectable thumbnails, soundtrack grouped with media, and an independent scrollable message column.
- Added automated encryption and legacy-compatibility checks for all four themes.
- No new packages, services, or environment variables.

# v0.2.6 — Balanced recipient reading desk (2026-12-06)

- Moved the "Unlocked with love" badge and "Just for you" heading to the right-side control rail, above the music player.
- Moved the typing progress, Show all / Replay buttons, shared-link expiration, Create your own note CTA, and Notelle footer below the same music player.
- In the large-photo-above-message mode, the note title is now inside the paper above the slideshow. The letter body scrolls in its own area below the photos.
- Side-by-side photo/message notes keep the note title above the message text.
- Desktop uses a main paper column and a dedicated companion rail; tablet and mobile stack the sections while keeping the reader within the viewport.
- No encrypted share changes, new dependencies, storage changes, or migrations.

# v0.2.5 — Wider modals and roomier reader layout (2026-12-06)

- Expanded the wide modal shell so sharing, settings, and note preview dialogs can use substantially more horizontal space on desktop while staying responsive on tablets and phones.
- Reworked modal grids for better symmetry: note preview now opens in a wider two-column layout, sharing fields use a broader desktop grid, and the QR quick-open section now places the explanation and QR side by side when space allows.
- Improved the settings dialog layout so its option cards breathe more and make better use of wide screens.
- Refined the unlocked shared-note layout to use available space more naturally. The message column is less constrained, and the top-photo presentation stretches more cleanly across the letter.
- Removed blank white side panels from portrait/landscape slideshow cards using a blurred photo backdrop, while keeping the original image uncropped.
- Responsive behavior remains intact: mobile stacks into one column, tablet keeps comfortable spacing, and desktop uses the wider layouts.

## v0.2.4 — Always-visible music player and continuous slideshow (2026-12-06)

- Removed the **Hide controls** button. The floating bottom-right soundtrack player stays visible and mounted throughout the recipient experience.
- All picture modes now continue rotating through the photo collection after the typing animation is complete.
- Slideshow while typing keeps its 2.3-second interval; ASCII-first mode starts the 3.5-second slideshow when the text finishes.
- Previous/Next and Pause/Resume remain available whenever there are at least two visible photos, including after the letter finishes.
- Updated tests and labels. No encrypted payload changes, storage migrations, new secrets, or dependencies.

## v0.2.3 — Spacious Reader & YouTube Muted-Autoplay Fallback (2026-12-06)

- Expanded the recipient letter to occupy the available desktop screen instead of limiting it to a narrow fixed panel.
- Enlarged the photo-stack column in side-by-side mode (58% of the paper width) and made photo-first layouts use available vertical space.
- Kept the main opened page fixed to the viewport. Long text scrolls inside the letter's message column; typing follows the latest lines unless the reader has scrolled upward.
- Improved responsive sizing so the same dedicated inner scroll works on smaller screens.
- When YouTube sound autoplay is rejected, try muted autoplay using the official IFrame Player API; added an **Enable sound** button that uses a direct user gesture.
- Added a delayed, one-time muted retry if a browser silently blocks the first playback request without raising the YouTube autoplay-blocked event.
- Maintained the official, visible YouTube iframe (280 × 200). Browser autoplay policy still decides whether audible playback is allowed.
- Did not change stored note formats, encrypted share payloads, short links, or local database keys.

**Verification:** Existing encrypted-sharing suite and 28-file TypeScript syntax scan passed; CSS syntax passed. Full typecheck, ESLint and production build must still run locally with installed dependencies. Live YouTube autoplay needs testing in a real browser.

## v0.2.2 hotfix — TypeScript and vulnerable transitive Zod (2026-12-06)

- Fixed recipient background appearance typing by specifying `useMemo<SharedAppearance>`. The floating music placement string now retains its literal type and Next.js compilation can proceed.
- Added a targeted npm override for `@vercel/cli-config` → `zod: ^4.6.7`, replacing the vulnerable transitive Zod 4 branch. This avoids downgrading `@vercel/blob` to 2.4.0.
- **Verification required locally:** Run `npm install` to refresh your lockfile, followed by `npm ls zod`, `npm audit`, `npm run typecheck`, and `npm run build`. This environment could not contact the npm registry, so dependency resolution and a clean audit are not yet confirmed.
- Existing encrypted links, storage keys, photos, note settings, and QR links remain unchanged. No migration or environment variable changes are needed.

## v0.2.2 — High-quality memories, floating music only, security & lint fixes (2026-12-06)

- Increased shared gallery image size and rendering resolution; new shares now deliver sharper photos (still compressed, not originals).
- Raised the encrypted share size and API validation limits with bounds against excessive requests or decompression.
- Removed duplicate music rendering and music placement menus; bottom-right floating dock is always used.
- Corrected JSX apostrophe escaping and queued QR auto-unlock to satisfy the React hooks lint rule.
- Replaced remote QR generation with local `qrcode.react`, preventing quick-open credentials from being sent to a QR generation service.
- Updated direct dependencies and overrides for reported Next.js, cross-spawn, and minimatch security advisories. Re-run `npm audit` after installing.
- Added an eight-photo high-quality share test while preserving legacy share and gallery validation.

## v0.2.1 — Floating music dock and individual note layouts (2026-12-06)

- Added a floating, fixed bottom-right music dock in recipient messages while preserving legacy below/above-picture options.
- YouTube requests playback on unlock and uses the official visible iframe. Sound autoplay may be blocked by browser policy. Collapsing the dock keeps the iframe mounted, and YouTube must remain visible while playing.
- Added three per-note overrides: message placement, music player placement, and picture presentation. Select them while composing/editing or directly on a saved note card; global settings remain defaults.
- The share dialog copies the note's saved choices, while allowing per-link overrides. Existing share links are immutable snapshots and are unaffected.
- Bigger image area for notes positioned above their message, with mobile-responsive sizing.
- Added backup validation of per-note settings and extended sharing tests for floating music and two picture modes.

## v0.1.10 — Personal note expiration and scrapbook themes (2026-11-14)

- New per-note local expiration policy (inherit global / never / fixed duration), independent of encrypted link expiration.
- Editing without changing a duration preserves the previously saved deadline.
- Added backup import validation and export support for custom per-note expiration.
- Added three color suggestions: Rose Letter, Moonlit Lilac and Sage Garden, plus custom background, flying object and text colors.
- Adjusted rendered text contrast on colored page backgrounds and white paper without overwriting the selected color.
- Included optional text color in new encrypted share appearance while accepting older links.
- Added tape-like paper corners, irregular note-card edges and layered shadows.
- Extended share tests for note expiration, color validation, accessibility contrast, presets and legacy compatibility.

**Verification:** Share/expiration/color tests passed with global TypeScript. TS/TSX syntax checks and CSS parsing passed. Full Next.js build, typecheck, lint and browser validation still require local dependencies.

---

## v0.1.9 — Multiple-photo memories

- Added multi-select picture attachment with eight-photo and size limits.
- Added an explicit **Main ASCII** photo selection, plus editor thumbnails and removal.
- Added a looping, layered photo stack that starts **only after** typing completes; replay resets it.
- Added slideshow pause/next/previous controls and reduced-motion transition support.
- Updated local IndexedDB models, import/export backups, and recipient view without removing legacy single-photo compatibility.
- Extended encrypted private-Blob shares for an array of validated, downsized previews.
- No new environment variables or dependencies.

# Dearplume Patch Notes

## v0.1.8 — Left-aligned music dock and persistent playback (2026-11-07)
- Replaced the top-right picture overlay with a compact top-left control **above** the picture, so expanding it pushes the photo down instead of covering the artwork.
- Collapsing the controls no longer unmounts the audio element or provider iframe. MP3 music continues until the recipient pauses it; Spotify may continue, subject to embed/browser behavior.
- YouTube keeps its official 280 × 200 video visible after collapsing (only extra controls hide) because hidden/audio-only YouTube playback is not allowed by YouTube’s policies.
- Renamed the stored `top-right` preference to `top-left` when loading local settings. Older encrypted shares with `top-right` also render the dock in the new left position.
- The media player loads only after the recipient first opens the controls. Browser autoplay with sound and provider playback limits still apply.
- New shares use `top-left` for dock placement; existing links, MP3 attachments, Spotify/YouTube IDs, passwords, salts, and stored notes need no migration.


## v0.1.7 — Layout preferences and floating music control (2026-11-07)
- Added **Message placement** under Settings: below picture, or right of picture on desktop (automatically stacked on smaller screens).
- Added **Music player placement** under Settings: below picture or a compact top-right button over the picture. The picture-corner control expands only when clicked; closing it unmounts and stops the embedded player.
- New preferences persist in localStorage and are included in new encrypted shares; they are validated server-side. Older links without these fields retain their original below-picture layout.
- MP3 attachments remain audio-only. YouTube's video must stay visible when playing via its official player; the floating control does not bypass that rule. Spotify's official embed can play only a preview for some listeners, and autoplay with sound is not guaranteed for either provider.
- No new dependencies, storage migrations, or secrets. Tested share creation/unlock including new/invalid layout values, plus TypeScript/TSX syntax checking; full Next.js lint/build are to be run on your device.

## v0.1.6 — ESLint cleanup and React effect fixes (2026-11-07)
- Fixed the 17 errors and one warning reported by ESLint on v0.1.5 without disabling application lint rules.
- Made settings hydration wait for IndexedDB initialization, preserving the server-rendered defaults until browser settings load.
- Updated picture/MP3 preview URL effects to publish object URLs asynchronously and revoke them during cleanup.
- Reset the typing animation from unlock/replay actions instead of synchronously resetting React state in an effect.
- Replaced internal `<a href="/">` navigation with Next.js `Link` and escaped JSX apostrophes.
- Migrated the share test to ESM (`tests/short-share.mjs`); retained a minimal `.cjs` compatibility launcher so existing installs do not retain an old lint-failing test after applying the patch.
- Added an expiration assertion to the share test; no changes to encrypted payloads, local storage keys, link formats, or required secrets.
- Local encryption/short-link tests and TypeScript transpilation passed. Full lint/typecheck/build must be rerun after dependencies are installed.

## v0.1.5 — Short encrypted links and compact streaming players (2026-11-07)
- New links are short `/s#r_<expiration>_<random>` references, backed by an encrypted snapshot in private Vercel Blob storage. Existing long links continue to work.
- Password and generated access salt still required; encryption and expiry are verified server-side. The original picture and note remain local until explicitly shared.
- Private Blob storage is now required for every newly generated short link, not just uploaded MP3 files.
- The daily protected cleanup endpoint now removes expired encrypted snapshots and MP3 objects; `CRON_SECRET` is still required. Expired shares are rejected immediately at unlock even if cleanup is delayed.
- Streaming music UI uses a smaller panel. YouTube has Play/Pause and volume controls via the official IFrame API, with a visible 280 × 200 video viewport due to YouTube's minimum player dimensions. Spotify uses a compact 152px embed. After unlocking, provider embeds load and YouTube attempts playback only when more than half of its player is visible. Browsers may still block sound autoplay; the recipient is told to use Play.
- Existing saved notes, passwords, salts, long links, MP3 files, backups, and settings remain compatible.

## v0.1.4 — YouTube and Spotify music links (2026-11-07)
- Added optional YouTube (`youtu.be` and `youtube.com/watch`) and Spotify track (`open.spotify.com/track`) links as an alternative to MP3 uploads.
- Music source selector in note creation/editing with link validation and an opt-in embedded-player preview.
- Encrypted share URLs store only the validated provider and media ID; no audio download, external fetch, or Vercel Blob required for links.
- Recipient chooses to load the official provider player after unlock; music won't silently autoplay. A provider-page link is included for embed failures.
- MP3 uploads remain available, using private Vercel Blob storage as before.
- Maintains compatibility with existing saved notes, older encrypted links, MP3s, JSON backups, and link expiration.
- Fixed setup guidance for missing `@vercel/blob` package: run `npm install @vercel/blob@^2.8.2` from the project root.



## v0.1.3 — Theme-matched accents and background MP3
- Pink accent text, buttons, tab states, icons and highlights now derive from the selected flying-object color, including recipient view.
- Optional MP3 up to 2 MB for each locally saved note, with local preview, editing, backup and restore.
- Sharing a music-attached note encrypts and stores MP3 in private Vercel Blob storage, requires `BLOB_READ_WRITE_TOKEN`; recipient retrieves it after password/salt unlock.
- Recipient audio controls with looping; playback is user-triggered to respect browser autoplay rules.
- Scheduled expired-MP3 cleanup endpoint authenticated with `CRON_SECRET`.
- Backward-compatible with v0.1.2 local notes and share links.



## v0.1.2 — ASCII-to-color reveal (2026-11-07)

- Shared photos now start as ASCII art while the message types, then fade into a color version once the final character appears.
- Show all immediately completes typing and reveals the photo; Replay restores ASCII and restarts both effects.
- New encrypted links include a small WebP/JPEG color preview together with ASCII, without a media server or database.
- Original full-resolution photo stays in local IndexedDB; an optimized preview is sent to the app server only when the creator explicitly shares the note.
- Old encrypted links without color previews remain backward compatible (ASCII only).
- Updated share validation and user documentation. No added dependencies or new environment variables.


## v0.1.1 — Butterfly icon compile fix (2026-11-07)

- Fixed the `lucide-react` import error: `Butterfly` is not exported by the installed icon package.
- Added a built-in outline butterfly SVG; no extra dependency is needed.
- Kept the `butterfly` preference, all eight flying icon options, and existing saved settings unchanged.
- Clarified that local-network development origin warnings are separate from compile errors.
- No data migration or environment-variable changes required.


## v0.1.0 — Initial Dearplume release (2026-11-07)

- Added a pastel, responsive message-writing app with live note preview.
- Added local notes + image Blobs in IndexedDB; Created notes tab appears after first save.
- Added view/edit/delete, JSON backup import/export, clear-data confirmation.
- Added independent local retention and shared-link retention preferences.
- Added background and flying icon/color customization, with bottom-right-to-upper-left animation.
- Added typing-speed preference used in shared links.
- Added password-protected, encrypted, stateless share links with generated access salts and optional random password generation.
- Added local photo-to-ASCII conversion and read-only recipient view with typing effect, replay, and skip.
- Added Markdown export for share link and unlocking details.
- Added README, security guidance, env sample, and Next.js/Vercel setup.

### Known limitations

- Stateless links cannot be revoked early.
- Link length varies with message size; share only one message at a time.
- Public deployments require an external rate limiter for unlock attempts.

## v0.2.1 — Music and picture playback modes (2026-12-06)

- Attempt YouTube autoplay on recipient unlock by mounting the official player immediately. Video remains visible; autoplay with sound can be blocked by browsers or YouTube.
- Display an explicit fallback message when the YouTube IFrame API reports blocked autoplay.
- Add **ASCII first → Slideshow after typing** and **Slideshow while typing → Stop at the end** picture options.
- Add a default setting plus a per-share override. The chosen mode travels inside the encrypted share's appearance settings.
- Preserve older links and legacy settings by defaulting to the original ASCII-first mode.
- Extend encryption/share validation tests for both modes and invalid values.
