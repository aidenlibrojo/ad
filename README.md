# Aj & Dior — A Digital Wedding Invitation

Dearest Aj and Dior,

Here is your invitation, rendered in code. It opens as a **jungle-deep forest envelope** draped with layered anahaw and monstera leaves and sealed with an **anthurium-red wax stamp** — tap it and the flap lifts, the seal cracks, and your guests find a **stack of ivory cards** inside, each opening into its own full-screen sheet. Phone-first, lush Filipino tropical direction (anthurium, monstera deliciosa, calla lily, bird-of-paradise foliage, ti leaf, asparagus fern, anahaw, fern).

Everything you might wish to change lives in one file: **`/lib/content.ts`**. Open that file, edit the text between the quotes, save, push — and the site updates itself.

This letter is your handbook.

---

## 1. Running it on your own computer (optional)

You do not need to do this — Vercel will deploy the live site for you — but if you ever want to preview a change locally:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

To build for production (what Vercel does):

```bash
npm run build
npm start
```

---

## 2. Editing the words: `/lib/content.ts`

This is the one file to know. Everything visible on the site reads from it. Below is what each section governs:

- **`couple`** — your names. The site capitalises and styles them.
- **`dates`** — the long-form label, the Roman numeral block, and the **`countdownTargetISO`** that drives the hero countdown. *TODO: confirm the exact ceremony time; presently it is set to 17:00 PHT on 18 April 2026.*
- **`venue`** — name, city, province, and the Google Maps search string.
- **`hashtag`** — the wedding hashtag.
- **`music`** — title, file path, and volume.
- **`rsvp`** — the deadline label, your contact email, and the Google Apps Script webhook URL (see §5).
- **`dressCodes`** — five cards. Each has a palette (five hex colours), 3–5 italic bullet notes, and an optional “do not wear” line.
- **`events`** — five events with date, time, venue, address, dress-code id, and a 1–2 sentence description.
- **`photos`** — placeholder URLs for the Story photo and the Highlands hero. Replace these with real photos when ready (see §3).
- **`cards`** — the nine destination tiles shown after the envelope is opened. Each has an `id` (used in the URL hash), an `eyebrow`, a `title`, a one-line `preview`, and a `sprigVariant` (`anahaw`, `fern`, `anthurium`, `monstera`, `calla`, `bird`, `ti`, `asparagus`). The card `id` maps to a sheet in `components/sheets/*Sheet.tsx`.
- **`faqs`** — the question and answer pairs for The Details sheet.

After any edit: save, commit, push. The live site rebuilds in about a minute.

---

## 3. Adding your own photos

There are two paths.

**Easy path (recommended).** Keep using URLs — drop your photos into a folder you control (Cloudinary, S3, even a public Drive direct link) and paste the URLs into `/lib/content.ts → photos`. Recommended size: at least 1600px on the long edge.

**File-in-the-repo path.** Place the file in `/public/assets/images/photos/` (e.g. `our-story.jpg`) and reference it in content as `/assets/images/photos/our-story.jpg`.

For pre-wedding photos, you currently see Unsplash placeholders. Search for the phrase **`TODO: replace with Aj & Dior pre-wedding photo`** in the codebase to find every spot.

---

## 4. The card-and-sheet structure

After the envelope opens, guests see a grid of cards (1 column on mobile, 3 on desktop ≥ `lg`). Each card maps to a sheet:

| Card `id`     | Sheet file                              | What it shows                                     |
| ------------- | --------------------------------------- | ------------------------------------------------- |
| `our-story`   | `sheets/OurStorySheet.tsx`              | Chapter-one love story + Almaty proposal reel     |
| `weekend`     | `sheets/WeekendSheet.tsx`               | All five events in a single timeline              |
| `ceremony`    | `sheets/EventSheet.tsx` (id="ceremony") | Just the ceremony: time, venue, dress, directions |
| `reception`   | `sheets/EventSheet.tsx` (id="reception")| Just the reception                                |
| `stay`        | `sheets/StaySheet.tsx`                  | Highland Bali rooms + nearby + map                |
| `attire`      | `sheets/AttireSheet.tsx`                | All five dress codes with palettes                |
| `details`     | `sheets/DetailsSheet.tsx`               | FAQ + hashtag + contact                           |
| `reply`       | `sheets/ReplySheet.tsx`                 | The RSVP form                                     |
| `thank-you`   | `sheets/ThankYouSheet.tsx`              | Closing note                                      |

URLs follow `/#our-story`, `/#reply`, etc. Cards are linkable — opening a hash URL automatically opens the envelope and the right sheet.

The botanical motif (`Sprig.tsx`) has eight lush-tropical Filipino variants drawn in the style of botanical plates: `anahaw` (fan palm), `fern`, `anthurium` (the iconic heart-shaped red spathe with a marigold spadix), `monstera` (split-leaf deliciosa), `calla` (lily trumpet in ivory), `bird` (bird-of-paradise blade foliage), `ti` (ti leaf with an anthurium-red edge blush), `asparagus` (asparagus fern, airy and feathery). The wax seal (`WaxSeal.tsx`) is the unifying motif — anthurium red — embossed with A·D and a tiny sampaguita bud between.

---

## 5. Setting up Google Sheets RSVP (step by step)

The full walkthrough is in [`/docs/rsvp-schema.md`](./docs/rsvp-schema.md). The short version:

1. Make a new Google Sheet titled *Aj & Dior — Replies* and paste the header row from the docs.
2. **Extensions → Apps Script**, paste in [`/docs/apps-script-starter.gs`](./docs/apps-script-starter.gs), set the two notification email addresses at the top.
3. **Deploy → New deployment → Web app**, Execute as *Me*, Who has access *Anyone*. Approve when Google asks.
4. Copy the `/exec` URL it gives you.
5. Open `/lib/content.ts` and paste it into `rsvp.webhookUrl` (replace the `PASTE_…` placeholder).
6. Commit + push.

Until that URL is in place, the site still accepts replies — it validates them and logs them on the server (visible in Vercel logs), so nothing is lost in development. Once the URL is set, every reply lands in your Sheet and sends each of you an email.

---

## 6. Deploying to Vercel + connecting `ajanddior.com`

You only need to do this once.

1. Push this repository to GitHub (a private repo is fine).
2. Go to <https://vercel.com> and sign in. Click **Add New → Project** and import the GitHub repo.
3. Vercel will auto-detect Next.js. Press **Deploy**. About a minute later, you have a live site at `something.vercel.app`.
4. To attach **ajanddior.com**:
   - In your Vercel project: **Settings → Domains → Add → `ajanddior.com`** and also **`www.ajanddior.com`**.
   - Vercel will show you two DNS records (typically an `A` record for `@` and a `CNAME` for `www`).
   - Go to where you bought the domain (e.g. Namecheap, GoDaddy, Cloudflare) → DNS settings → add those two records exactly as shown.
   - Wait 10–60 minutes. Vercel will tick it green when DNS has propagated. SSL is automatic.

From here on, every `git push` to your `main` branch redeploys ajanddior.com.

---

## 7. The music

The play button in the **media bar** under the envelope expects an mp3 at `/public/assets/audio/minefields.mp3`.

We have **not** bundled the song — for licensing reasons it is best you supply it yourself, or replace the toggle with a Spotify embed. Until a file is present, tapping play silently shows the small line *“audio coming soon”* — guests will not see a broken player.

---

## 8. All TODOs, grouped

The full checklist also lives in [`TODO.md`](./TODO.md). The biggest ones, by section:

### Dates & timing
- [ ] Confirm ceremony time and update `dates.countdownTargetISO` in `/lib/content.ts`.
- [ ] Fill in `time` for each of the five events in `events[*]` (and optionally `startTimeISO` / `endTimeISO` so “Add to calendar” puts in the right slot).

### Photos & watercolors
- [ ] Replace the Unsplash URLs in `photos.story` and `photos.highlands`.
- [ ] Place watercolor illustrations of each venue into `/public/assets/watercolors/` and wire them into `WatercolorPlaceholder.tsx`.

### Story
- [ ] Embed the Almaty proposal reel (replace the placeholder “Coming soon” button in `components/sheets/OurStorySheet.tsx`).

### Stay
- [ ] Edit the venue description in `components/sheets/StaySheet.tsx` in your own voice.
- [ ] Confirm the room rate at Highland Bali.
- [ ] List 2–3 nearby stay options.

### RSVP
- [ ] Set up the Google Sheet + Apps Script (see §5) and paste the `/exec` URL into `rsvp.webhookUrl`.
- [ ] Confirm `rsvp.contactEmail`.

### FAQ
- [ ] Fill in the TODO answers in `content.faqs` (directions, shuttle, kids policy, plus-ones, coordinator contact).

### Audio
- [ ] Drop the song file at `/public/assets/audio/minefields.mp3`, or replace the toggle with a Spotify embed.

### Polish
- [ ] Replace the inline-SVG sprigs in `components/Sprig.tsx` with hand-drawn watercolor lush-tropical Filipino botanical plates (anahaw, fern, anthurium, monstera, calla lily, bird-of-paradise foliage, ti leaf, asparagus fern) — `<Image>` swap, then route variants to the right file.

---

With love, and on your behalf,  
the site.
