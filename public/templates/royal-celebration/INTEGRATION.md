# Wedding site integration notes

This is a static HTML/CSS/JavaScript site. It keeps the current 19 chapter structure and can be hosted on any static web host.

## RSVP API hook

The RSVP form validates in the browser. By default, it stores the reply in that browser's `localStorage`; replies are not visible to the family or shared across devices.

To connect a guest-list service, set `RSVP_API_ENDPOINT` near the RSVP handler in `script.js` to an HTTPS endpoint, for example:

```js
const RSVP_API_ENDPOINT = 'https://your-domain.example/api/rsvp';
```

On submit, the site sends a JSON `POST` with this shape:

```json
{
  "name": "Guest name",
  "contact": "Email or phone",
  "attendance": "Joyfully accepts",
  "guests": "2",
  "diet": "Vegetarian",
  "event": "All celebrations",
  "message": "A note for the couple"
}
```

Return a 2xx status for a successful save. The API must allow CORS from the deployed website origin and should validate input, rate-limit submissions, and store contact details securely. The page shows an error and lets the guest retry if the endpoint fails. No server or database is included in this static project.

## Personal invitations

The invitation form creates shareable links with a guest name in the `guest` query parameter, such as `?guest=Anita%20Sharma`. The site greets that guest and pre-fills the RSVP name. The name is visible in the link, so use only the guest's preferred display name.

## Audio

Guests can choose an audio file on their device from the music panel. Playback begins only when they press Play. The file is played locally through a temporary object URL and is never uploaded or persisted. Add licensed music to the invitation by asking guests to choose the track, or connect an explicitly supplied audio asset in the audio element.

## Family photos and details

Family names and biographies are in the `familyData` object in `script.js`. The UI currently uses initials when no portrait is supplied. When you have permission to use family portraits, add a `photo` URL or local asset path to a person and render it in the reusable `.person-avatar` element.
