# TODO Checklist

A placeholder-by-placeholder list of every item to address before going live. File paths are absolute from the repo root.

## Dates & timing
- [ ] Confirm ceremony time → `lib/content.ts` → `dates.countdownTargetISO` (placeholder: 2026-04-18T17:00:00+08:00)
- [ ] Welcome Dinner time → `lib/content.ts` → `events[0].time` (and `startTimeISO`)
- [ ] Ceremony time → `lib/content.ts` → `events[1].time` (and `startTimeISO`)
- [ ] Reception time → `lib/content.ts` → `events[2].time` (and `startTimeISO`)
- [ ] Afterparty time → `lib/content.ts` → `events[3].time` (and `startTimeISO`)
- [ ] Farewell Brunch time → `lib/content.ts` → `events[4].time` (and `startTimeISO`)

## Photos
- [ ] Pre-wedding photo (Our Story portrait) → `lib/content.ts` → `photos.story`
- [ ] Highlands hero photo → `lib/content.ts` → `photos.highlands`

## Botanical illustrations (sprigs)
- [ ] Replace inline-SVG sprigs in `components/Sprig.tsx` with hand-drawn watercolor lush-tropical Filipino botanical plates (anahaw, fern, anthurium, monstera, calla lily, bird-of-paradise foliage, ti leaf, asparagus fern).
  Eight variants are wired through `SprigVariant`: `anahaw`, `fern`, `anthurium`, `monstera`, `calla`, `bird`, `ti`, `asparagus`.
  Each card and each sheet header reference a variant — swap the SVG body for an `<Image>` to use real art.
- [ ] Replace the simple intertwined anahaw + monstera oval in `components/Monogram.tsx` (`crest` variant) with a hand-drawn anahaw + monstera crest.

## Wax seal
- [ ] Replace the CSS gradient wax seal in `app/globals.css` (`.wax-seal`) and/or `components/WaxSeal.tsx` with a real photographed seal if desired (image of an actual seal with A·D embossed).

## Envelope
- [ ] Optional: replace the linen gradient on the envelope back/flap (`components/Envelope.tsx`) with a real linen texture image.

## Proposal video
- [ ] Embed Almaty proposal reel → `components/sheets/OurStorySheet.tsx` (replace placeholder button)

## Stay copy
- [ ] Edit venue description → `components/sheets/StaySheet.tsx`
- [ ] Confirm Highland Bali room rate → `components/sheets/StaySheet.tsx`
- [ ] List 2–3 nearby stay options → `components/sheets/StaySheet.tsx`

## Ceremony / Reception
- [ ] Add livestream URL → `components/sheets/EventSheet.tsx` (the `id === 'ceremony'` branch — currently shows "TODO" placeholder)

## RSVP
- [ ] Set up Google Sheet + Apps Script (see `docs/rsvp-schema.md`)
- [ ] Paste `/exec` URL → `lib/content.ts` → `rsvp.webhookUrl`
- [ ] Confirm contact email → `lib/content.ts` → `rsvp.contactEmail`
- [ ] Edit notification email addresses → `docs/apps-script-starter.gs` → `NOTIFY_EMAILS`

## FAQ answers
- [ ] Directions / distance / shuttle → `lib/content.ts` → `faqs[0]`
- [ ] Transport between events → `lib/content.ts` → `faqs[2]`
- [ ] Children policy → `lib/content.ts` → `faqs[3]`
- [ ] Plus-one policy → `lib/content.ts` → `faqs[5]`
- [ ] Wedding hashtag (confirm) → `lib/content.ts` → `hashtag`
- [ ] Coordinator / contact → `lib/content.ts` → `faqs[8]`

## Audio
- [ ] Drop `minefields.mp3` → `public/assets/audio/minefields.mp3` *(or replace the play action in `components/MediaBar.tsx` with a Spotify embed)*

## Deployment
- [ ] Push to GitHub
- [ ] Import into Vercel and deploy
- [ ] Add custom domain `ajanddior.com` (and `www.ajanddior.com`) in Vercel → Settings → Domains
- [ ] Configure DNS at your registrar per Vercel's instructions
