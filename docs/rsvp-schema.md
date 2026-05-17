# RSVP — Google Sheet setup

This is the easiest way to receive replies straight into a spreadsheet you both can see, with an email notification on each new reply.

## 1. Make the Sheet

1. Visit [sheets.new](https://sheets.new) (signed in as either of you).
2. Name it **Aj & Dior — Replies**.
3. In row 1, paste this header row exactly:

```
receivedAt	fullName	email	mobile	attending	partySize	guestNames	events	dietary	song	room	note
```

(Each cell separated by a Tab.)

## 2. Add the Apps Script

1. In your new Sheet, go to **Extensions → Apps Script**.
2. Delete the placeholder code.
3. Paste the contents of [`/docs/apps-script-starter.gs`](./apps-script-starter.gs).
4. Edit `NOTIFY_EMAILS` at the top of the file to your two email addresses.
5. Save (give the project any name — e.g. *aj-dior-rsvp*).

## 3. Deploy as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. **Select type → Web app**.
3. **Description**: `aj-dior-rsvp`
4. **Execute as**: *Me*
5. **Who has access**: *Anyone*  
   (This is the only setting that allows the website to post to it. The endpoint URL is unguessable, and the script only accepts the right shape.)
6. Click **Deploy**.
7. The first time, Google will ask you to authorize. Approve.
8. Copy the **Web app URL** — it ends with `/exec`.

## 4. Paste the URL into the site

Open `/lib/content.ts` and replace:

```ts
webhookUrl: 'PASTE_GOOGLE_APPS_SCRIPT_EXEC_URL_HERE',
```

with the `/exec` URL you copied. Commit + push. Vercel will redeploy automatically.

## 5. Payload shape

The site `POST`s JSON in this shape:

```json
{
  "fullName": "string",
  "email": "string",
  "mobile": "string?",
  "attending": "yes | no",
  "partySize": 1,
  "guestNames": "string?",
  "events": ["welcome-dinner", "ceremony", "reception", "afterparty", "farewell-brunch"],
  "dietary": "string?",
  "song": "string?",
  "room": "yes | no | more",
  "note": "string? (≤500 chars)"
}
```

The site validates with Zod before forwarding, so the Sheet should never receive malformed data.

## 6. Updating the script later

If you change the script, re-deploy as a **new version** and update the `/exec` URL if it changes. Apps Script keeps a deployment history.
