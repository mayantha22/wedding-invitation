# Navindi & Chalitha — Digital Wedding Invitation

A Next.js 14 + TypeScript + Tailwind CSS interactive wedding invitation:
tap the wax seal to open an animated envelope, then reveal the full invite
with a working RSVP (Accept / Decline) that writes each guest's response to
a Google Sheet.

## 1. Install & run

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 — resize to mobile width (390px) for the true
4:5 portrait experience it was designed for.

## 2. Add your photos

Drop three images into `public/images/` using these exact names:

| File | Used as |
| --- | --- |
| `public/images/photo-1.jpg` | large faded black & white background photo |
| `public/images/photo-2.jpg` | small overlapping photo (left) |
| `public/images/photo-3.jpg` | small overlapping photo (right) |

If a file is missing, that slot simply stays hidden — the layout won't break.

> No reference image was attached to this request, so the gold floral line
> art (corners, dividers) was hand-drawn in SVG directly in `app/page.tsx`
> to match the "clean gold, no black" brief. Swap the paths in
> `FloralCorner` if you'd like a different botanical shape.

## 3. Connect RSVP → Google Sheets

The Accept/Decline buttons POST `{ name, status, timestamp }` to a Google
Apps Script "Web App" URL, which appends a row to a Sheet. No backend server
needed.

**Step A — create the sheet script**

1. Open a new Google Sheet (this will be your RSVP list). Add a header row:
   `Name | Status | Timestamp`.
2. In the sheet, go to **Extensions → Apps Script**.
3. Replace the default code with:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([data.name, data.status, data.timestamp]);
  return ContentService.createTextOutput(
    JSON.stringify({ result: "success" })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Deploy, authorize the permissions, and copy the generated **Web app URL**
   (ends in `/exec`).

**Step B — wire it into the site**

Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_GOOGLE_SHEET_URL=https://script.google.com/macros/s/XXXXXXXX/exec
```

Restart `pnpm dev`. Every Accept/Decline tap now appends a row to your
Google Sheet. (The request uses `no-cors`, which is expected for Apps
Script — the row still saves even though the browser can't read the
response.)

## 4. Deploy

Any Next.js host works (Vercel is simplest):

```bash
pnpm build
```

Remember to set `NEXT_PUBLIC_GOOGLE_SHEET_URL` as an environment variable
on your hosting platform too, not just locally.

## Notes on the venue link

The "Waters Edge, Battaramulla" row opens Google Maps in a new tab. If you
have Waters Edge's exact map pin/Place ID, replace `MAPS_URL` in
`app/page.tsx` with that link for pinpoint accuracy.
