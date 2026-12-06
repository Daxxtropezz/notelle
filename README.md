## v0.2.10 — Preserve soundtrack on fullscreen transitions

- The **Fullscreen** button changes the paper layout without intentionally pausing or resetting the mounted music player.
- Uploaded **MP3** soundtracks keep looping via the browser's native audio element.
- The **Spotify embed** remains mounted when the letter goes fullscreen, rather than being destroyed and re-created. Spotify may pause playback independently.
- Notelle no longer sends a pause command to **YouTube** on entering fullscreen. However, YouTube does **not** officially support hidden audio-only playback and may pause or block playback when the player is not visible. For dependable paper-only fullscreen with continuous soundtrack, use your own licensed/uploaded MP3.
- The right-side controls remain visually hidden in fullscreen. The reader, slideshow and existing links are unchanged.
- No dependencies or storage migrations.

## v0.2.8 — Fullscreen letter view and repeating soundtrack

- **Fullscreen letter:** The opened note has a **Fullscreen** button at the top-right of the paper. It uses the browser Fullscreen API when supported, and a screen-filling fallback on other browsers. **Exit fullscreen** or **Esc** returns to the standard reader. This affects only the viewing experience, not the note, sharing link, or saved settings.
- **Keep reading and playing:** The typing animation, ASCII reveal, and endless photo slideshow continue in fullscreen. Long text still scrolls inside the paper. Exiting fullscreen does not reset the message or soundtrack.
- **MP3 soundtrack:** Uploaded MP3s already use native `<audio loop>` and continue playing when the visual controls are hidden in fullscreen; exit fullscreen to pause or change volume.
- **YouTube repeat:** The official YouTube iframe player now requests single-video looping (`loop=1` with its own `playlist` ID) and also replays from the start if the API reports a video-end event. Manual Pause still works. Autoplay with sound may be blocked by the browser.
- **Official embeds:** YouTube requires its video viewport to stay visible for supported playback. The paper-only fullscreen layout hides the dock, so reliable hidden YouTube playback cannot be guaranteed. Spotify may also pause in fullscreen.
- **Preserved data:** No encryption, note, backup, short-link, or QR changes. No new packages or environment variables.

Manual browser checks recommended: open a password-protected note, choose fullscreen, verify Esc/exit, start an MP3 or YouTube track, let it reach the end, and confirm the slideshow and letter do not reset.

# Notelle* ♡

## What's new in v0.2.6

- **Organized reader:** The "Just for you" heading sits above the music player in a dedicated right-side rail. Show all, Replay, link expiry, the create-note action, and the footer sit below the music player.
- **Photo-first title:** When the note uses the big slideshow above the message, its title now appears immediately above the photos, inside the letter paper. Side-by-side notes keep the title with the message.
- **Responsive reading layout:** The paper stays the primary reading area on desktop and adapts to tablet/mobile. Long letters scroll within the message region, without making the outer recipient page scroll.
- No sharing, encryption, or local-note data format changes.

## What's new in v0.2.4

- **Music controls always visible:** Removed the floating player’s *Hide controls* button. The existing provider/MP3 controls remain visible in the bottom-right dock when a shared note has music. The official YouTube video remains visible, as required by the provider.
- **Endless photo loop in both picture modes:** **ASCII first → slideshow** starts cycling when typing finishes; **Slideshow while typing** starts immediately and continues cycling even after the last character has appeared.
- **Reader controls preserved:** Previous/Next and Pause/Resume remain available for multi-photo messages after typing completes. Pausing is always a reader choice, not an automatic result of finishing the message.
- **No migrations:** Existing notes, encrypted share links, photo previews, music, and retention settings continue working.

## What's new in v0.2.3

- **Bigger reading desk:** Unlocked notes fill the available viewport, with a larger memory slideshow and no document-level scroll in the reading view.
- **Scroll just the letter:** Lengthy messages scroll within the white paper's text column. The pictures and outer page stay put while you read.
- **Better YouTube startup:** Notelle first requests normal autoplay when the unlocked letter loads. If the browser blocks sound, it attempts muted autoplay and offers an **Enable sound** button. Browsers can still require a direct tap before any playback, and Notelle cannot bypass this.
- **Compatible with your old links:** No changes to encrypted snapshots, expiration, photo quality, QR access, or storage configuration. Existing shares use the new layout when opened on the updated application.


## v0.2.2 — Sharper shared photos, one floating soundtrack & cleanup

- **Sharper photos in NEW shares:** Private encrypted Blob snapshots now support previews up to 1280 pixels on their longest edge instead of a forced ~360px/8k-character thumbnail. The browser tries high-quality WebP (JPEG fallback), then scales down only as needed to fit the per-photo byte budget. Up to 8 photos per note; originals remain in IndexedDB, and new links must be created to benefit from the upgrade.
- **Size limits:** Shared photo previews are capped at 350,000 characters each and 1,900,000 characters combined. The encrypted share token is capped at 3,000,000 characters. The combined share request is capped at 4.1 MB, with tighter photo budgets when uploading an MP3. Notelle does not upload original photos.
- **One floating music player:** Every recipient note now uses one bottom-right player. Removed per-note, share-dialog, and global music placement selectors. Existing music placement fields in old settings/shares remain accepted for compatibility but are ignored during playback. The official YouTube video remains visible while playing; browsers may require a tap for autoplay.
- **Lint fixes:** Escaped JSX apostrophes and moved QR auto-unlock into a queued effect callback to avoid React's synchronous state update warning.
- **Local QR generation:** QR codes are now generated in the browser with `qrcode.react`. Previous versions called a third-party QR service with a credential-bearing quick-open URL; use the new version when creating new QR codes and protect existing QR links.
- **Dependency maintenance:** Raised Next.js and `eslint-config-next` to 16.5.0, `@vercel/blob` to ^2.9.0, and pinned patched `cross-spawn` / nested `minimatch` dependencies with npm overrides. A clean `npm audit` is NOT guaranteed until dependencies are reinstalled and audited locally.

### Apply & verify

```bash
npm install
npm run test:share
npm run typecheck
npm run lint
npm run build
npm audit
```

**Compatibility:** Keep your existing `DEARPLUME_SHARE_SECRET` and original private Blob credentials. Previous encrypted links and local IndexedDB notes continue working. Historical sections below describe earlier releases and may mention settings that the current version no longer exposes.

---

## v0.2.1 — Floating soundtrack and note-specific layouts

**Per-note customization:** In **Created notes**, each card includes its own **Message**, **Music**, and **Pictures** selectors. Every note can inherit the app's default or save its own settings, which are preserved in local IndexedDB and exported/imported with JSON backups. Creating a new short share uses the note's settings as defaults. The share dialog also permits one-time overrides, with choices saved into that new encrypted link. Existing links remain unchanged.

**Message and image positioning:** Select **Above message** for a larger, full-width stacked photo area. **Beside message** retains the side-by-side layout on desktop and stacks on smaller screens.

**Music dock (v0.2.1 behavior):** The music player floats at the bottom-right. In v0.2.4, the extra collapse control is removed and the player stays visible. YouTube requires a visible player (minimum 200×200); Spotify and YouTube playback availability depend on their providers.

**Autoplay attempt:** YouTube playback is requested when the recipient unlocks the message. Browsers may block autoplay with sound; recipients can press **Play** if needed. Music may automatically connect to YouTube after unlock, sharing browser/IP information with that provider.

**Picture modes:** **ASCII first → slideshow after typing** or **slideshow while typing → continue looping after completion**. Older encrypted links still default to ASCII first.


*A little note, a lot of heart.*

Dearplume is a cute, local-first message maker for friends, crushes, and loved ones. Write a message, attach pictures, choose your main ASCII image, save it privately, then choose whether to send an encrypted, expiring link. The chosen main picture appears as ASCII art, then all photo previews cycle in a layered slideshow after the message finishes typing.

> **Dearplume is a separate application.** It takes inspiration from Dayflow's local-first, secure-link workflow but does not require or import Dayflow files.


## What's new in v0.1.10 — Note expiration, washi tape and color palettes

- **Set an expiration per note:** In **Create/Edit a note → This note's self-expiration**, choose **Use Settings default**, **Keep this note forever**, or **Delete after 1–365 days/weeks/30-day months**. Custom deadlines are calculated when saving. Editing other fields does **not** extend an unchanged deadline. The deadline is visible on the note card and View modal.
- **Independent local and shared-link expiration:** Local note expiration deletes the creator's IndexedDB copy; it does **not** revoke a previously shared encrypted link. Its expiration remains independent and is checked by the server. Local cleanup runs on page load and every minute **while the app is open**, not when the browser is closed. Notes with **Keep forever** override the global local retention setting; notes choosing **Use Settings default** inherit it.
- **Tape-like paper design:** Diagonal washi tape decorates note cards, previews and letters, with layered shadows and slightly irregular paper edges. No new assets required.
- **Three suggested color sets:** **Rose Letter**, **Moonlit Lilac**, and **Sage Garden**. Under Settings choose a preset, then optionally adjust the **Page background**, **Flying objects**, and the new **Text color**. A live preview shows the selection.
- **Automatic text contrast:** Displayed text adjusts to target a **4.5:1 contrast ratio** against the page and cream letter paper separately. The chosen hex color is saved unchanged; the displayed text color adjusts only when contrast is low. Newly shared encrypted notes include this preference. Older links use the default text color.
- **Backup compatibility:** New per-note expiration overrides are included in JSON backups. Existing notes/backups continue to work without migration. The original `DEARPLUME_SHARE_SECRET` must remain unchanged.

| Individual note option | Local deletion behavior |
| --- | --- |
| Use Settings default | Follows Settings → Local note retention |
| Keep this note forever | Overrides global automatic deletion |
| Delete after 7 days | Fixed deadline 7 days after saving; removed during the next open-app cleanup |

> **Note:** A note deleted locally may still be available through an unexpired encrypted Vercel Blob share. Change the sharing dialog's link expiration separately.

Run `npm run test:share`, `npm run typecheck`, `npm run lint` and `npm run build` after installing dependencies.

## System Architecture: Encrypted URL Shortening

Dearplume implements a **server-backed, reference-based URL shortening system** using Next.js API routes, AES-256-GCM encryption, PBKDF2-SHA256 key derivation, and private Vercel Blob storage.

Instead of embedding the entire encrypted message in a URL, Dearplume stores the encrypted payload privately and generates a short, random reference ID.

### Architecture Diagram

![Dearplume encrypted short-link architecture](docs/dearplume-shortlink-architecture.svg)

### How It Works

#### 1. Local Message Creation

- Users create messages with text, photos, and optional background music.
- Original messages and attachments are stored locally in the browser using IndexedDB.
- No registration or cloud database is required for ordinary message management.

#### 2. Encrypted Share Generation

- The creator selects a message to share.
- A password, generated access salt, and expiration period are configured.
- Only the selected message and its shareable attachments are submitted to the Next.js API.
- The server validates and encrypts the shared content using AES-256-GCM.
- The encrypted snapshot is stored in private Vercel Blob storage.
- A random reference ID is generated for the short link.

#### 3. Short URL Generation

**Previous format:**

```text
https://dearplume.jpsmiraflores.me/s#eyJ2IjoxLCJrIjoi...
```

**Current format:**

```text
https://dearplume.jpsmiraflores.me/s#r_1794052800000_a9KpT3n...
```

The new URL contains a reference to the encrypted data rather than the complete encrypted payload.

The fragment identifier (`#r_...`) is processed by the browser and used to request the corresponding encrypted share through the Next.js API.

#### 4. Recipient Authentication

- The recipient opens the shared URL.
- The application requests the password and access salt.
- The Next.js API retrieves the encrypted snapshot from private Vercel Blob storage.
- The server validates the credentials and expiration.
- Invalid credentials, expired links, or tampered payloads are rejected.
- Successful authentication unlocks the read-only message.

#### 5. Message Presentation

After successful decryption, the recipient can experience:

- ASCII art converted from the selected main picture.
- A customizable typing animation.
- ASCII-to-photo transitions.
- An infinitely looping photo slideshow.
- Optional MP3, YouTube, or Spotify background music.
- Custom themes, accent colors, and animated backgrounds.

#### 6. Expiration and Cleanup

- Share expiration is validated server-side.
- Expired links cannot be unlocked.
- A scheduled cleanup endpoint removes expired share objects from private storage.
- Expiration cannot prevent recipients from saving content already accessed.
- Individual early revocation requires server-managed state.

### Architecture Components

| Component | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js, React, TypeScript | Message creation and presentation |
| Local Storage | IndexedDB | Local messages, original photos, and attachments |
| API Layer | Next.js Route Handlers | Share creation, lookup, and authentication |
| Encryption | AES-256-GCM | Authenticated encryption of shared data |
| Key Derivation | PBKDF2-SHA256 | Derivation of cryptographic keys |
| Reference ID | Random opaque identifier | Identifies stored encrypted snapshots |
| Object Storage | Private Vercel Blob | Encrypted message and media storage |
| Access Protection | Password and access salt | Required credentials for unlocking |
| Expiration | Server-side validation | Rejects expired shared links |
| Cleanup | Scheduled serverless endpoint | Deletes expired stored content |

### Security Model

Dearplume follows a **local-first, selective-sharing architecture**.

- Ordinary message data remains in the creator's browser.
- Only explicitly shared content is uploaded.
- Shared snapshots are encrypted before private storage.
- Passwords and access salts are not included in generated URLs.
- Server-side encryption secrets are never exposed through public environment variables.
- A short reference ID does not grant access to decrypted content.
- Expiration is enforced when the recipient attempts to unlock a share.
- Original full-resolution photos remain local; shared links contain compressed photo previews.
- Legacy encrypted URLs remain supported for backward compatibility.

**Architecture Pattern:** Server-Backed, Reference-Based URL Shortening with Encrypted Object Storage.

**Design Goal:** Provide short, password-protected, expiring sharing links without requiring user accounts or a traditional application database.


## What changed in v0.1.7 — Message placement and picture-corner music

Settings → **Message placement** now lets you choose **Below the picture** or **To the right of the picture**. The side-by-side layout automatically stacks on mobile. Settings → **Music player placement** lets you choose **Below the picture** or a small, expandable **Top-left of the picture** music button placed above the picture. These choices are saved locally and embedded in *newly generated* protected shares. Previously generated top-right shares also display the new top-left dock. Closing the controls no longer unmounts the player: MP3 continues playing, Spotify may continue depending on its embed and browser, while YouTube keeps its video visible with extra controls collapsed. The player expands in normal page flow instead of covering the picture.

**YouTube audio-only limitation:** The official embedded YouTube player must be visible (minimum 200 × 200 pixels), so Dearplume cannot provide a working YouTube sound-only player with just Play/Pause/volume and no video. Instead the player stays visible (at least 200 × 200 pixels) while YouTube is playing, even with its extra controls collapsed. MP3 is the fully hidden, audio-only option.

**Spotify limitations:** Spotify's official compact embed can play only a preview depending on the account, browser, track and region. Full-track playback is not guaranteed without Spotify's licensed/authenticated playback capabilities; auto-play with sound is also blocked in many browsers. Dearplume uses the official embed and cannot force full playback through its custom controls.

No database migration, dependency additions or new environment variables are required. Run `npm run test:share`, `npm run typecheck`, `npm run lint` and `npm run build` after installation.

## What's new in v0.1.6 — lint cleanup

v0.1.6 fixes the 17 ESLint errors and one warning reported against v0.1.5: settings hydration, object-URL preview effects, typing-effect reset, Next.js internal links, JSX apostrophes, and the CommonJS share test. The encrypted link format, blob storage requirements, passwords, settings, and existing messages do not change. The share tests were moved to `tests/short-share.mjs` and a harmless `.cjs` launcher remains for patch-overlay compatibility.

**Upgrade:** Extract the v0.1.6 patch over your current project, run `npm install`, then run `npm run test:share && npm run typecheck && npm run lint && npm run build`. A full lint/build verification is pending locally because this patch was prepared in an environment where npm dependency installation timed out.

## What's new in v0.1.5 — short links and compact music

New shares now use **a short private-Blob reference** (for example `https://dearplume.example/s#r_1794052800000_a9KpT3n...`) instead of embedding thousands of characters of ciphertext in the URL. Dearplume still uses authenticated AES-256-GCM encryption and requires the **password and generated access salt**. The server uploads only the encrypted share token to your **private Vercel Blob store**, under an unguessable reference. The server resolves the reference and enforces expiry when unlocking; no personal account or conventional database is needed. Local composition remains browser-only. The existing long links continue to unlock.

**Vercel Blob is now required for creating *all new short links***, including notes with YouTube/Spotify music or no music. A private Blob store must be connected to the environment where you create links. `DEARPLUME_SHARE_SECRET` must remain unchanged. The same daily `/api/music-cleanup` job now deletes expired encrypted share snapshots as well as expired MP3s; keep `CRON_SECRET` configured. Stored snapshots incur Vercel Blob storage and requests; cleanup is best effort, while expiry is enforced at unlock even if the job has not run.

The recipient's music area is now smaller. YouTube offers a Play/Pause button and volume slider and keeps the official embedded player **visible at 280 × 200 pixels** (YouTube requires at least 200 × 200 and doesn't permit hidden audio-only playback). Spotify keeps its compact 152px player. In the recipient view, provider embeds load **after the note is unlocked**. Dearplume attempts to start YouTube playback when more than half of the player is visible. **Sound autoplay is not guaranteed** because browsers can require a manual tap. Composer previews still ask before connecting to the provider. Loading the embed reveals the recipient’s IP/browser details to YouTube or Spotify. Existing MP3 uploads stay audio-only with standard controls.

**Upgrade:** Apply the v0.1.5 patch, run `npm install`, ensure the private Blob store is connected to Production (and Development for local tests), and redeploy. Existing notes and share links are compatible. The earlier v0.1.3–v0.1.4 sections below describe the *historical* behavior of those releases; use this section for the current link-storage requirements.

## What changed in v0.1.4 — External music links (historical)

In the note composer, choose **YouTube / Spotify link** or **Upload MP3**. Paste official YouTube video URLs (`https://youtu.be/3JbmE3jjCSk` or `https://www.youtube.com/watch?v=3JbmE3jjCSk`) or a Spotify track URL (`https://open.spotify.com/track/0kN8xEmgMW9mh7UmDYHlJP`). Query parameters are ignored; only the official host and valid media ID are kept.

- A song link is saved in IndexedDB as a canonical URL. You can test its official embed after clicking **Load player**.
- A new protected share encrypts only the YouTube/Spotify provider and media ID in the share token. This **does not download music, scrape providers, or upload songs to Vercel Blob**.
- In the recipient view, the embed loads after unlocking and YouTube attempts playback only when its player is sufficiently visible. Browser restrictions may still require tapping Play. MP3 plays while its controls are collapsed. Spotify may continue playing with the iframe still mounted but this depends on Spotify/browser behavior. YouTube requires a visible player while playing. No guaranteed autoplay or Spotify full-song access is promised. Some content may refuse embedding or be unavailable by region/account. **Open on YouTube/Spotify** is provided as a fallback.
- Loading a third-party player sends browser data (such as IP address) to that provider. Links are visible to listeners after unlock, but aren't secrets stored by Dearplume.
- The **MP3 upload** mode remains unchanged: maximum 2 MB, private Vercel Blob required only when sharing that MP3.
- Existing local notes, encrypted shares, photos, typing, retention, and backups continue to work. No migration needed.

### Fix: `Module not found: Can't resolve '@vercel/blob'`

The package is already declared in `package.json`, but it must be installed in your checkout. In the project root, run:

```bash
npm install @vercel/blob@^2.8.2
npm run dev
```

This dependency is needed **at build time even if you only use external music links**, because Dearplume still supports uploaded MP3s via `src/lib/musicStorage.ts`. For MP3 sharing, you also need a **private Vercel Blob store** and its credentials. Historically (v0.1.4), no Blob store was required for link-based sharing; **v0.1.5 requires private Blob for all new short links**.

## What changed in v0.1.3

- **Theme-linked accents:** The flying-object color now also determines all pink accent text, buttons, tabs, icons, highlights, and focus rings. Text colors are darkened automatically for contrast. The chosen color is copied into each encrypted shared note, so the recipient sees the same theme. Saved settings continue to work.
- **Optional MP3:** Attach a background song (MP3, maximum **2 MB**) when creating or editing a note. It is saved as a Blob in local IndexedDB and included in JSON exports/imports. You can preview it locally. Music is optional; pick either a streaming link or an uploaded MP3.
- **Recipient music player:** When sharing with a song, the API encrypts and uploads the MP3 to a **private Vercel Blob store**. Unlocking uses both credentials and the unexpired share token to retrieve it. The receiver gets play/pause/seek/volume controls with looping. Browsers usually block autoplay with audio, so music starts after the recipient presses **Play**, not automatically.
- **Keep notes local by default:** Media is uploaded only when generating a music-attached link. In v0.1.5 even notes without music use private Blob for short encrypted references.
- **Expired audio cleanup:** `vercel.json` configures a daily cleanup route which requires `CRON_SECRET`. The server rejects expired unlocks even if cleanup hasn't run; the cleanup removes the encrypted stored bytes later.

### One-time setup for sharing MP3s

1. Install dependencies with `npm install` (new dependency: `@vercel/blob`).
2. In Vercel Storage, create a **private** Blob store attached to your Dearplume project. Configure `BLOB_READ_WRITE_TOKEN` in your local `.env.local` and Vercel's environment variables, or use the supported Vercel Blob store environment configuration.
3. Set `CRON_SECRET` to a fresh random secret in Vercel for the daily `/api/music-cleanup` job. Deploy as a Next.js app (not static export).
4. Add your MP3 in the note composer and create a **new** protected link. Existing long links without MP3 continue to work with just `DEARPLUME_SHARE_SECRET`; new short links also need private Blob credentials.
5. If the MP3 is larger than 2 MB, trim/compress it before attaching; server uploads have body limits. A 2 MB file is **not** embedded in the URL.

**Storage/privacy:** The original MP3 lives in your local browser. When you share it, the server receives its bytes over HTTPS and encrypts it with AES-256-GCM before storing it in a private Vercel Blob object. Its private pathname is inside the password-protected share token. Authorized recipients can play, download, or record decrypted audio once unlocked. The MP3 remains stored until scheduled cleanup runs; deleting the local note will not revoke an existing share. The music server key depends on `DEARPLUME_SHARE_SECRET`; rotating that secret makes existing links and music unreadable. Vercel Blob may incur storage and transfer charges. Share only audio you have permission to use.

**Compatibility:** Old notes and old shared links remain readable. For old links, appearance behavior remains as it was when those links were generated, while the page's accent styling follows the shared flying color when unlocked.

### Note occasion themes

Each note can use its own color palette independently of other notes:

| Occasion | Colors | Ideal for |
| --- | --- | --- |
| **Wedding** | Ivory, champagne and warm gold | Weddings, anniversaries and blessings |
| **Confession** | Blush pink and rose | Love letters and private confessions |
| **Friendship** | Peach and lilac | Friends, encouragement and shared memories |
| **Thank You** | Sage green and cream | Gratitude, thank-you notes and appreciation |
| **My colors** | Current customizable app palette | Any occasion and personal color preferences |

Choose the occasion while composing a note or change it in **Created notes → This note's theme & layout**. The theme is stored with the note, included in local JSON backups, and applied to newly generated encrypted links. Existing notes without a theme and old shared links remain compatible. Your global custom colors remain available when **My colors** is selected.

The share confirmation now places protected-link controls alongside a compact locally generated QR code. The View Note dialog provides a larger main-photo preview, clickable thumbnails and a scrollable letter alongside media.

## Fullscreen reader (v0.2.9)

Tap **Fullscreen** on a shared letter to display **only the paper**, including its slideshow and typed message. The entire music side panel is hidden until you exit fullscreen. YouTube is paused while its video is hidden to respect embed requirements, and Spotify's embed is unloaded during fullscreen. If you want music to continue while the video is hidden, attach an MP3 instead; MP3s keep looping. You can exit with **Esc** or **Exit fullscreen**.

## Features

| Part | What it does |
| --- | --- |
| Create a note | Title, message, optional YouTube/Spotify track URL or MP3 (2 MB limit), and optional gallery of up to 8 images (JPG/PNG/WebP/GIF, 6 MB each, 24 MB total) |
| Created notes | Appears after the first note is saved. View, edit, delete, share; cards show date and picture |
| Private local storage | Uses browser **IndexedDB** for original notes and images; `localStorage` for preferences |
| Settings | Gear icon next to the tabs: local note retention, **independent** default link expiration, typing speed, **message position**, **music player position**, page background, flying icon and color |
| Flying decorations | Choose hearts, stars, flowers, sparkles, moons, clouds, gifts or butterflies; they fly **from bottom-right toward upper-left** |
| Local retention | Keep forever or auto-delete notes by creation age after a set number of days, weeks, or 30-day months |
| Secure sharing | Share one selected note with an AES-256-GCM encrypted snapshot stored in private Blob, referenced by a short URL |
| Password and salt | Enter a password (minimum 12 characters) or generate one. A fresh access salt is created automatically |
| Shared view | Read-only unlock screen. After unlocking, the chosen picture starts in ASCII. Once typing completes, all images rotate as a layered slideshow; Show all reveals them and Replay resets it |
| Link expiration | Set minutes, hours, or days; maximum 90 days. The server enforces the expiration on unlock |
| Markdown export | Download a `.md` file containing title, link, password, access salt, expiration time in PHT, and unlock instructions |
| Private backups | Export and import JSON backups including the original photos. Clear Local Data with custom confirmation |
| Responsive UI | Works on phones and desktops, no account required, no external analytics or third-party fonts |

## Tech stack

- Next.js 16.4.3 (App Router), React 19.2, TypeScript, CSS, Lucide icons.
- IndexedDB (local notes + image Blobs), browser localStorage (settings).
- Next.js Node.js API route for encrypting and unlocking **only explicitly shared notes**.
- AES-256-GCM, PBKDF2-SHA256 (220,000 rounds), server-held 32-byte secret, random IV/KDF salt.
- `gzip` compresses encrypted share snapshots before private Blob storage. Pictures are converted to **ASCII plus a small, downscaled WebP/JPEG preview** in the browser. Both are encrypted in the share snapshot; the full-resolution original stays in IndexedDB.

## Getting started

**v0.1.2:** Shared pictures now reveal a compact color image after typing ends. No database, dependency, or local data migration is needed; generate a **new link** to include the color preview.

**v0.1.1 fix:** The butterfly flying-background option uses a local SVG instead of importing a nonexistent `Butterfly` export from `lucide-react`. Existing saved preferences continue to work.


The dependency lockfile is generated by your first `npm install` (it is not included in this source-only ZIP). Commit the generated `package-lock.json` when you prepare your repository.


```bash
npm install
cp .env.example .env.local
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Paste the generated **64-character hex key** into `.env.local` as `DEARPLUME_SHARE_SECRET`. Never put the private key in `NEXT_PUBLIC_` variables and never commit `.env.local`.

```bash
npm run dev
```

Visit `http://localhost:3000`. Local notes work without an active secret; generating or unlocking shared links needs the server secret.

### Deploy to Vercel

1. Push this Next.js project to GitHub.
2. Import it into Vercel as a **Next.js project**.
3. Add `DEARPLUME_SHARE_SECRET` under the project's **server-side environment variables** for each environment where sharing is needed.
4. Deploy and open the HTTPS site. Use that deployment URL to generate share links.

**Do not use `output: "export"`.** The API route at `/api/message-share` and private Blob operations require server-side execution. An `out/` folder, if generated manually, cannot provide encrypted link creation/unlock services.

To check changes:

```bash
npm run test:share
npm run typecheck
npm run lint
npm run build
```

### Local-network development access (optional)

If you open the development site from another device using a LAN address such as `192.168.1.2`, Next.js may log a warning about cross-origin access to `/_next/hmr`. This is **independent** of the fixed icon compilation error. If you intentionally need development access from that host, add the exact LAN origin to `allowedDevOrigins` in `next.config.ts` and restart the dev server. Do not allow untrusted origins or use a broad wildcard.

## Sharing flow

1. Open **Created notes**, then **Share** on the intended note.
2. Choose the expiration duration (number + Minutes/Hours/Days). This is independent from locally saved note retention.
3. Enter at least a 12-character password or use **Generate**. The app automatically creates the separate access salt.
4. Click **Generate & copy protected link**. The local picture, if any, is converted to 52-column ASCII **and** a compact color preview. Both are included in the encrypted share token.
5. Copy the password and access salt separately, or export the Markdown instructions. **Keep the `.md` file private** because it contains all access details.
6. The recipient opens `/s#r_<expiresAt>_<random-id>` (or an older `/s#<encrypted-token>` link), enters both secrets, and sees ASCII art while the note types. **When the last character appears, the picture fades into its color version.** Show all finishes typing and reveals the picture immediately; Replay restores ASCII and restarts typing.

The image shown after typing is a **compressed color copy**, not the full-resolution original. The compressed color preview keeps server storage and transfers modest. Image details may be reduced. Older links created before v0.1.2 contain ASCII only and continue to show ASCII after typing.

The short reference is in the **URL fragment (`#`)**, which is not transmitted in the initial page GET request. On unlock, the browser explicitly sends it to the Dearplume API over HTTPS with the credentials; the API retrieves the encrypted token from private Blob storage. The copied link is a **snapshot**; subsequent edits to the local note do not change the recipient's version.

## How storage and retention work

- Notes, messages, timestamps, and original photos stay in **IndexedDB** in the browser origin that created them.
- Visual settings and default durations stay in **localStorage** under `dearplume.settings.v1`.
- Local auto-deletion is enforced **when the app opens and while it stays open (every minute)**. It cannot run when the app is closed. Expiration is measured from original creation time; editing a note does not reset it.
- The *share link* expiration is checked **by the server at unlock time**, even if the creator's browser is closed.
- Changing a local retention setting does not affect an already generated link. Changing default link retention does not extend existing links.
- Clearing browser site data, changing device/browser, or using private browsing can remove data. Export backups before clearing site data.
- Backups are **not encrypted**. The import merges notes by ID, overwriting matching IDs.

## Project structure

```text
dearplume/
├── .env.example
├── .gitignore
├── LICENSE
├── PATCH-NOTES.md
├── README.md
├── SECURITY.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── tests/
│   ├── short-share.mjs
│   └── short-share.cjs (compatibility launcher)
├── postcss.config.js
├── public/
│   └── dearplume-logo.svg
├── src/
│   ├── app/
│   │   ├── api/message-share/route.ts
│   │   ├── components/
│   │   │   ├── FlyingBackground.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── DearplumeApp.tsx
│   │   │   └── SharedMessageView.tsx
│   │   ├── s/page.tsx
│   │   ├── globals.css
│   │   ├── dearplume.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── lib/
│   │   ├── ascii.ts
│   │   ├── defaults.ts
│   │   ├── download.ts
│   │   ├── localMessages.ts
│   │   ├── messageShareCrypto.ts
│   │   └── shareMarkdown.ts
│   └── types/
│       ├── message.ts
│       ├── settings.ts
│       └── share.ts
└── tsconfig.json
```

## Privacy and security notes

The normal composing mode doesn't upload notes or pictures; it uses your browser storage. Sharing is **not fully offline**: the selected message, its ASCII conversion, a downscaled color picture preview (if attached), password, and access salt are sent to your own server endpoint over HTTPS when generating the encrypted snapshot. Unlocking sends the token and credentials to that same endpoint. No conventional database is needed. On creating a link, the API **persists only the encrypted snapshot** in private Vercel Blob storage, not plaintext credentials. The server receives the plaintext note and credentials transiently over HTTPS to encrypt it.

Existing shares are not currently individually revocable through the UI, even though new shares have server-side encrypted storage. Anyone holding the link **and both credentials** can view and save the content before expiration. Expiration doesn't erase content previously viewed or screenshotted. There is **no distributed unlock-attempt rate limiting** in this starter version; add a managed rate limiter/WAF for public deployment. Read [SECURITY.md](SECURITY.md) for security details and limitations.

## Git workflow

This project's Git remote convention follows Dayflow: **`gh`**, not `origin`.

```bash
git init
git switch -c feat/dearplume-initial-release
git add .
git commit -m "feat: launch Dearplume local notes and encrypted sharing" -m "Add private messages with photo attachments, ASCII share view, typing effects, retention settings, customizable flying backgrounds, and Markdown export."
git remote add gh https://github.com/YOUR_USERNAME/dearplume.git
git push -u gh feat/dearplume-initial-release
```

Replace `YOUR_USERNAME` with your actual GitHub username and create the empty repository first. If you already configured `gh`, skip `git remote add gh`.


## Multiple pictures and animated memories (v0.1.9)

- Choose up to **8 images per note** (PNG, JPG, WebP, GIF), up to **6 MB each and 24 MB combined**.
- Pick one **Main ASCII** picture in the editor; other pictures are not converted to ASCII.
- The main picture is shown as ASCII while the letter is being typed. Once the message finishes (or **Show all** is clicked), the main picture reveals in color and the gallery cycles as a **layered, repeating photo stack** every 3.5 seconds. The receiver can pause or move between photos; Replay resets the animation.
- Original picture files stay in **IndexedDB**. Encrypted shares carry smaller, downscaled previews in a **private Vercel Blob snapshot**. They are not full-resolution images. No extra Blob store, credentials, or dependencies are needed beyond v0.1.8.
- Notes and JSON backups from v0.1.8 are accepted, including the previous `photo` and `photoDataUrl` formats. Existing long and short share links still unlock.
- The maximum encrypted shared token is now **180,000 characters** to accommodate up to 8 previews. Sharing large collections requires an available private Blob store.
- Local JSON exports include the entire photo collection and selected main photo, and are **not encrypted**. Large collections can produce large backups.

## v0.2.1 — YouTube autoplay attempt and picture presentation modes

Notelle* now supports two picture behaviors in newly created protected shares.

- **ASCII first, slideshow after typing (default):** the selected main photo appears as ASCII while the message types. When typing completes or the reader selects **Show all**, the color photo stack appears and rotates every 3.5 seconds until paused.
- **Slideshow while typing, continue looping:** the selected main photo is shown in color immediately, without an ASCII phase. Attached photos advance every 2.3 seconds while the message is typing and continue cycling after the message finishes. The reader can pause, resume, move between photos, or replay the message.

To change the default, open **Settings → Default picture presentation**. To choose separately for each protected link, open **Share → Picture presentation**. Each new share stores its chosen presentation in the encrypted snapshot; earlier links still use the ASCII-first behavior.

### YouTube playback when a note opens

The recipient's YouTube player now mounts automatically when the note is unlocked (including QR quick-open links), even if the music controls were previously collapsed. The official YouTube IFrame Player API attempts to start playback as the typing animation begins. **Autoplay with sound is not guaranteed**: the browser, YouTube, or the selected video may reject it. In that case Notelle* displays a message asking the reader to press **Play**. The official YouTube video must remain visible and may not be replaced with a hidden audio-only stream.

Spotify continues using its official embed; preview/full-track availability is controlled by Spotify. Existing MP3 playback is unchanged. No new environment variables or third-party dependencies were added.


### v0.2.2 hotfix: local dependency verification

The v0.2.2 hotfix corrects the TypeScript `musicPlacement` inference error and adds a scoped npm override for the `@vercel/cli-config` Zod dependency. After applying the patch, reinstall dependencies and confirm the resolved Zod version:

```bash
npm install
npm ls zod
npm audit
npm run test:share
npm run typecheck
npm run lint
npm run build
```

Do not apply `npm audit fix --force` to resolve the Zod warning: npm currently proposes downgrading Vercel Blob. If the scoped override still fails or the audit remains high, inspect `npm explain zod` and `npm ls @vercel/cli-config @vercel/oidc @vercel/blob` and review Vercel's upstream fix.


### Big-slideshow focus carousel (v0.2.11)

Selecting **Big slideshow above the message** presents one full, sharp photo in the center with the previous and next photos softly blurred on either side. The carousel loops during the supported picture modes, and its Previous, Next, Pause, and Resume buttons still work. The picture-to-the-left layout keeps the original scrapbook stack. New shared links do not need a new encryption format.
