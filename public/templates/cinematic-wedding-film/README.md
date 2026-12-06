# Cinematic Wedding Film

A full-screen wedding film. It opens on a title frame, moves through credits, a love story, the couple, a gallery, the celebration, the venue, a countdown, an RSVP, and closing credits.

It does not use a book, an envelope, or page turns.

## Edit the film

All names, dates, the story, events, photographs, video, and music live in `config.js`.

- `heroVideo` empty: the couple photograph is the opening frame. Set it to an mp4 in `assets/videos` to play a muted, looping film. If that file fails, the photograph stays.
- `musicUrl` empty: Sound does not play anything. Set an mp3 or ogg to enable music after the guest presses Sound. Nothing plays before that press.
- `rsvpEndpoint` empty: a reply is saved on this device (`cinematic-wedding-film-rsvp`). The confirmation says so. It does not claim a server received it.
- `rsvpEndpoint` set: the form POSTs JSON. A failed request shows an error and does not show success. The same email cannot be sent twice from this browser.

Leave a story, event, gallery, or venue field empty and that block is left out.

## Colour and type

Black, ivory, and a small amount of gold. The variables are at the top of `style.css`. Cormorant Garamond carries the titles and italic lines. Manrope carries the reading text and the form.

Photograph credits are in `assets/image-manifest.json`. The stand-in pictures are licensed files already in this project. The groom frame is a crop of the couple portrait, because the set has no separate groom photograph.

## Motion

Scroll reveals use the timing tokens in `style.css`. GSAP ScrollTrigger, stored in `assets/js`, triggers those reveals and a slow move on the opening frame. `prefers-reduced-motion` shows the frames without the travel.
