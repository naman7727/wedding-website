# Our Love Story

An illustrated journey. The opening is a landscape. A path of numbered stops leads through ten chapters. Each chapter uses its own layout.

Edit `config.js`. `chapters` is an ordered list: add, remove, or reorder entries there. A chapter whose `scene` is not one of the ten named scenes still renders as a heading, text, and optional photograph. Empty optional blocks are left out of the page.

Scenes: `met`, `talk`, `date`, `map`, `proposal`, `families`, `invitation`, `events`, `gallery`, `ahead`.

Conversation lines, memories, family names, events, and gallery items come only from `config.js`. Events are not assumed. There is no video file in the stand-in set, so a gallery video appears only when an item has a `video` path.

Leave `rsvpEndpoint` empty to keep replies in this browser under `interactive-love-story-rsvp`. A failed request does not show a success message and does not store the reply.

Photographs and licences are listed in `assets/image-manifest.json`. The illustrations are original SVG drawings in the story palette. `hawa-mahal.jpg` is a Jaipur street, and the chapter caption says so.
