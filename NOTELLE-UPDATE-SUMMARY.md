# Notelle* update summary

## v0.2.5

- Wider, more symmetrical desktop modals for Share, Settings, and View Note
- Portrait photos retain their full framing with a softly blurred edge-to-edge backdrop instead of white side margins
- Better responsive grid behavior for mobile, tablet, and desktop
- Roomier unlocked reader layout
- Top-position slideshow images now fill their frame more fully with less empty white space


This update applies the requested rebrand and UX changes to the former Dearplume project.

## Included changes

1. **Rebrand to Notelle***
   - Updated the main app title, recipient page title, brand copy, and metadata.
   - Added new public branding assets:
     - `public/logo.svg`
     - `public/notelle-logo.svg`
     - `public/icon.svg`
     - `public/favicon.ico`

2. **QR-based quick-open sharing**
   - Added a private QR-ready quick-open link after share generation.
   - The QR link contains the short-link token plus the password and salt in the URL fragment.
   - Recipient page now understands QR quick links and auto-imports the credentials.
   - Markdown export now includes the quick-open link when available.

3. **Photo drag-and-drop fix**
   - The image attachment zone now supports drag and drop.
   - Added a highlighted drag-active state for the drop zone.

4. **More romantic / lovely UI polish**
   - Updated the visual mood to feel softer, friendlier, and more romantic.
   - Expanded the floating background decoration so it is spread across the whole page.
   - Refined gradients and subtle panel accents.

5. **Backup label refresh**
   - Exported backup files are labeled `Notelle`.
   - Import remains compatible with both `Dearplume` and `Notelle` backup labels.

## Notes

- The QR image is rendered from `api.qrserver.com` using the generated quick-open URL.
- Internal storage keys and some internal crypto/storage prefixes were left unchanged to avoid breaking existing local data and share compatibility.
