# The Wedding Edit

A magazine issue for one wedding. Paper, ink, and a contents bar. It does not open a book and it does not play as a film.

Edit `config.js`. Names, the letter, the story, the events, the venue, and the photographs all come from `weddingData`. Leave a field empty and that block drops off the page.

`rsvpEndpoint` empty: a reply is saved in this browser under `wedding-editorial-rsvp`, and the page says so. Set it to a URL and the form sends JSON. A failed request does not show success. The same email cannot be sent twice from this browser.

Photographs are the licensed stand-ins listed in `assets/image-manifest.json`. Swap the files, or point `images` at new ones. There is no video in this issue.

Fonts: Bodoni Moda, DM Sans, and Cormorant Garamond Italic, from Google Fonts.

Preview: `http://127.0.0.1:8765/new%20template/templates/wedding-editorial/`
