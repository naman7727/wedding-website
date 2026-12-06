# Royal Palace

A hardcover wedding invitation. The guest sees a closed burgundy cover first. Opening it reveals a two-page book on a wide screen and a single page on a phone. Inner pages turn with StPageFlip (a local copy in `assets/js/page-flip.browser.js`). The cover itself turns on a 3D hinge.

## Edit the wedding

All names, dates, families, the story, events, gallery, music, and the map query live in `config.js`. The HTML does not contain the couple's details.

- `rsvpEndpoint` empty: replies stay in this browser under `royal-palace-rsvp`.
- `rsvpEndpoint` set: the form POSTs JSON `{ name, email, phone, attendees, attendance, message, submittedAt }`.
- `musicUrl`: an mp3 or ogg. Sound starts only after the guest presses Sound.
- Photographs: point `images` at the couple's own files. Empty paths become a designed placeholder. Credits for the stand-in photographs are in `assets/image-manifest.json`.

`template-config.json` lists the fields a dashboard selector can read. The picker at the project root links to this template.

## Pages

1. Front cover (the 3D board, before the book is open)
2. Inside cover, then the invitation
3. Both families
4. Love story
5. Haldi, Mehendi, Sangeet, wedding, reception
6. Gallery, with a full-size view
7. Venue, map, and directions
8. RSVP
9. A short blessing, then the back cover

Story, celebrations, and gallery use different photographs.

## Colour and type

The palette is in `design/COLOR-PALETTE.md`. Cormorant Garamond for titles, Lato for text, Great Vibes only for the couple's names.

## Motion

Cover hinge: 900ms. Page turn: 850ms. `prefers-reduced-motion` skips the hinge travel and shortens the page turn.
