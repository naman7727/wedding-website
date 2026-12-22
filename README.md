# Narrative Template Studio

A React + Vite template marketplace with static HTML previews, a dynamic project intake form, resource monitoring, and a bandwidth planning calculator.

## Requirements

- Node.js 20+
- npm
- Gmail account with a Gmail App Password

## Local development

```bash
npm install
```

Create a `.env` file from `.env.example` and set:

```text
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password
RECEIVER_EMAIL=your-gmail@gmail.com
PORT=3001
```

Run the frontend and local email server in separate terminals:

```bash
npm run dev:server
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api/submit` to the Express server at `http://localhost:3001`.

The form sends JSON to `POST /api/submit`. The local server validates required fields, validates email format, limits requests to five submissions per IP per 15 minutes, escapes email HTML, and sends through Gmail SMTP.

To create a Gmail App Password, enable 2-Step Verification in your Google account, open **Security → App passwords**, create a password for this project, and place the generated value in `EMAIL_PASS`. Never use your regular Gmail password or commit `.env`.

`npm run build` and `npm run lint` are the production checks.

## Vercel deployment

Import the repository into Vercel with the project root set to this directory. Vercel will build the Vite app and expose `api/website-submission.js` as a serverless function. Add these variables in **Project Settings > Environment Variables**; never prefix them with `VITE_`:

```text
GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=
EMAIL_USER=
EMAIL_PASS=
RECEIVER_EMAIL=
ADMIN_EMAIL=
```

Create a `Submissions` sheet with columns matching the API row order:

`Submission ID`, `Submission Date`, `Template ID`, `Template Name`, `Customer Name`, `Customer Email`, `Website Name`, `Website Type`, `Description`, `Selected Color`, `Other template-specific answers`, `Submission Status`

Share the spreadsheet with `GOOGLE_CLIENT_EMAIL`. `GOOGLE_PRIVATE_KEY` may be pasted with escaped `\n` characters; the API restores them server-side. Gmail should use an app password rather than a regular account password.

Email notifications work independently of Google Sheets. Configure `EMAIL_USER`, `EMAIL_PASS`, and `RECEIVER_EMAIL` for the local Express server and Vercel; `ADMIN_EMAIL` remains supported as a production fallback. Google Sheets variables are only needed if spreadsheet storage is also required. Vercel uses `/api/website-submission`; local Vite development uses `/api/submit` through the Express proxy.

## Testing submissions

Use the form in the browser for a successful delivery test. For validation checks:

```powershell
Invoke-RestMethod -Method Post http://localhost:3001/api/submit -ContentType 'application/json' -Body '{}'
```

This should return a `400` response for missing required fields. Do not claim an email was delivered unless the successful form submission is confirmed in the receiver inbox.

## Troubleshooting

- `Email service is not configured`: check `EMAIL_USER`, `EMAIL_PASS`, and `RECEIVER_EMAIL` in `.env`, then restart `npm run dev:server`.
- `Invalid login`: create a new Gmail App Password and confirm 2-Step Verification is enabled.
- `Too many submissions`: wait 15 minutes or restart the local server.
- `404 /api/submit`: start the Express server with `npm run dev:server`; regular Vite alone does not provide the API.

## Templates

Preview files remain plain HTML/CSS/JS under `public/templates/<template-id>/`. They are opened directly in a new browser tab, so they are not converted into React components. Add assets inside the same template directory and use relative paths from its `index.html`.

## Template admin

The dashboard source lives in `admin/` and the server and API implementations live in `backend/`. Vercel uses the entry points in `api/`. Run both npm commands from this project directory.

### Orders and delivery

Signed-in customers place an order from **Use template** and track it at `/my-orders`. Admins open **Orders** in `/admin` to customize that order's invitation, confirm payment, and set the status to **Ready to deliver**. The customer can then preview and download the ZIP. The order keeps its own price, invitation edits, and private replacement photos.

Set `ORDER_PAYMENT_INSTRUCTIONS` if customers should see instructions for offline payments. Customers can submit a payment reference for manual review. For hosted online checkout, set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `STUDIO_PUBLIC_URL` on the server. Configure a Razorpay webhook for `payment_link.paid` at `/api/order-payment-webhook` and set the matching `RAZORPAY_WEBHOOK_SECRET`. The webhook confirms the amount against the saved order. Customers can also use **Check payment** to refresh its status. Use test credentials when testing online checkout.

### Customer accounts

On Vercel, the Upstash Marketplace integration supplies `KV_REST_API_URL` and `KV_REST_API_TOKEN`. The account API accepts these names as well as the `UPSTASH_REDIS_REST_*` pair. Connect the database to the Production environment and redeploy after changing variables. For versions deployed before this compatibility change, add the `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` aliases with the same values.

The public site provides **Register**, **Sign in**, and **My account**. Run the Vite frontend and Express backend. The local backend requires Node.js 22.13 or newer and creates the SQLite database at `.account-data/customers.sqlite`. Keep that directory between restarts to preserve accounts. Vercel stores accounts and expiring sessions in the Redis database configured with the existing `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Local and hosted account data are separate unless both use the same configured Redis database. Customer accounts have no template administration permissions.

Set a private `STUDIO_ADMIN_TOKEN` of at least 32 characters in `.env`. To generate a random key, run `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and save its output as the token. Start the frontend and local Express server, then open `/admin` on the frontend and sign in with the key.

Select a template to edit its catalog name, price, description, screenshot URL and visibility. Open the invitation in the preview, then click a name, other text, or a photo in **Edit text and photos** mode. Choose **Edit links** to update a link destination. **Publish changes** saves both sets of edits. To replace a photo, click it in the preview and choose a JPG, PNG, WebP, or AVIF file. The editor resizes it and applies it to the invitation draft after upload. You can also enter a hosted image URL or same-site path. Dates displayed as text can be edited. Countdown logic, embedded media configuration, calendar downloads and RSVP form processing remain in each template's source.

Local edits are stored in the gitignored `.template-data` directory. On Vercel, configure `STUDIO_ADMIN_TOKEN`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as server environment variables, then redeploy. Public pages use the built-in template content until edits are published to that environment.

Use **Download template ZIP** to export the current draft without publishing. It includes the invitation's deployable HTML, CSS, and JavaScript, edited text and links, replacement photos, and catalog metadata. Serve the extracted folder over HTTP or upload it to a static host. Original external media and services keep their existing links. Upload a photo in the editor if its external link blocks downloads.

## Monitoring notes

The Resource Monitor view is intentionally based on browser Resource Timing data and labels its limitations: cached and cross-origin resources may not be represented, and videos are tracked separately because they may be loaded on demand. The bandwidth calculator is an estimate, not Vercel billing data. Actual Vercel usage should be added behind a server-side Vercel API integration before displaying it as authoritative.
"# wedding-" 
"# wedding-website" 
