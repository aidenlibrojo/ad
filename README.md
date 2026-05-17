# Aj & Dior — A Digital Wedding Invitation

Dearest Aj and Dior,

Here is your invitation, rendered in code. It is a **single-page editorial scroll** — a printed wedding suite laid out as a vertical magazine. The cream paper, the sunset photography, and the long copperplate flourishes carry the design; there are no envelopes to open, no cards to flip, no animations to wait through. Visitors scroll, read, reply.

Everything you might wish to change lives in one file: **`/lib/content.ts`**. Open it, edit between the quotes, save, push — Vercel redeploys automatically.

---

## 1. Running locally (optional)

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

---

## 2. The page, top to bottom

1. **Top nav** — `Our Story · Details · RSVP · FAQ`, hides into a hamburger on mobile.
2. **Hero** — ghosted couple names in giant Bodoni-feel serif, a single copperplate ampersand layered behind, the date and venue below.
3. **Welcome letter** — ghosted "You Are Invited" watermark, three italic paragraphs, signed "Aj & Dior" in copperplate.
4. **RSVP teaser** — sunset photo with a paper-textured terracotta envelope graphic, "Kindly Reply" copperplate headline, sienna pill button scrolling to the form.
5. **Countdown** — `Until We Say "I Do"` over days/hours/minutes/seconds.
6. **Full-bleed sunset photo** — floating "The Details" envelope cue, links to the Details section.
7. **Our Story** — three short italic paragraphs, olive-branch flourish.
8. **The Weekend** — five editorial event cards with photos, date, time, venue, dress-code pill, description.
9. **What to Wear** — five dress-code columns (palette circles + style notes).
10. **The Highlands** — venue blurb + accommodation notes side-by-side.
11. **Kindly Reply** — the actual RSVP form (brass-underline fields, sienna pill `Send With Love`).
12. **The Details (FAQ)** — accordion, hashtag, contact email.
13. **Photo strip + footer band** — three portrait photos, then a deep terracotta band with `AJ & DIOR` huge centered cream serif.

---

## 3. Editing `/lib/content.ts`

- **`couple`** — your names.
- **`dates`** — long-form label and the **`countdownTargetISO`** that drives the countdown.
- **`venue`** — name, city, province, Google Maps search string.
- **`hashtag`** — wedding hashtag.
- **`welcome.paragraphs`** — the three lines of the welcome letter.
- **`story.paragraphs`** — the Our Story copy.
- **`highlands.blurb` / `highlands.stay`** — venue blurb and accommodation paragraphs.
- **`photos`** — every photo on the site. **All are Unsplash placeholders** awaiting your pre-wedding photos. See `TODO.md`.
- **`events`** — the five gatherings (date, time, venue, dress code, description, photo).
- **`dressCodes`** — five dress codes with palette swatches and style notes.
- **`faqs`** — question/answer pairs.
- **`rsvp`** — deadline, contact email, Google Apps Script webhook URL.

---

## 4. Aesthetic

Sunset botanical palette (cream + peach + apricot + terracotta + ember + sienna on a cream paper background), with sage olive-branch as the single botanical accent. Typography: **Cormorant Garamond** for display + body, **Pinyon Script** for copperplate flourishes (`Kindly Reply`, the signature, the ampersand watermark, the monogram), **Inter** small-caps for UI and eyebrows.

---

## 5. Deployment

Push to `origin/main`. Vercel auto-deploys via webhook. The live site is `ajanddior.com`.
