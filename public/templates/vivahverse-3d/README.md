# Vivahverse

An English royal palace the guest can walk through. The gates open into a courtyard. Marks there open the invitation, the couple, both families, the celebrations, the mandap, the memories, the reply room, and the garden.

Personal details live in `weddingData` inside `config.js`. Names, the date, and Gotra are not written into the page.

Gotra appears only when that family has entered one. A surname never produces a Gotra. An empty field stays hidden. The two families are never combined.

Dates are formed for `Asia/Kolkata`. A date with no time is read at noon, `T12:00:00+05:30`, so the day does not shift.

If `rsvpEndpoint` is empty, the reply stays in this browser under `vivahverse-3d-rsvp`, and the message says it was saved on this device. A filled address sends `POST` JSON. Success is shown only when `response.ok` is true. A failed request saves nothing.

`images.groom.crop` is set because this photograph set has no separate groom portrait. The left side of `couple.jpg` is the groom. There is no video file and no family photograph. Each photograph is used once.

The palace, mandap, courtyard, and garden are original geometry. No GLB model is included. If WebGL is unavailable, or the address includes `?fallback=1`, the same details and the reply form open as a list.

With `prefers-reduced-motion`, petals do not fall and the camera moves at once.

This project has no MySQL or PHP API. The columns below are a suggestion and were not added: `groom_father`, `groom_mother`, `groom_surname`, `groom_family_name`, `groom_kul`, `groom_gotra`, `groom_residence`, `groom_intro`, `groom_grandparents`, `groom_maternal_grandparents`, `groom_elders`, `groom_hosts`, `groom_message`, and the same names with `bride_`.
