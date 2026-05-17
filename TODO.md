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

## Watercolors & old-world illustrations
- [ ] Welcome Dinner — Lakeside oil-painting vignette → replace `<VenueVignette tone="lake">` in `components/WatercolorPlaceholder.tsx`
- [ ] Floating Gazebo sunset vignette → replace `<VenueVignette tone="sunset">`
- [ ] Tiara Grand Ballroom candlelit-hall vignette → replace `<VenueVignette tone="hall">`
- [ ] Waterpark afterparty night-sky vignette → replace `<VenueVignette tone="night">`
- [ ] Vimana Cafe morning-hills vignette → replace `<VenueVignette tone="morning">`
- [ ] Highland Bali landscape illustration → `app/sections/Highlands.tsx`
- [ ] Pemberley-meets-Pantabangan backdrop landscape → `<PemberleyLandscape>` in `app/sections/Overture.tsx`
- [ ] Heraldic A·D crest → `<HeraldicCrest>` in `components/svg/EngravedArt.tsx` (used in Invitation & Farewell)
- [ ] Wax seal motif → `<WaxSeal>` in `components/svg/EngravedArt.tsx` (used in Invitation & Farewell)

## Proposal video
- [ ] Embed Almaty proposal reel → `app/sections/Story.tsx` (replace placeholder button)

## Highlands copy
- [ ] Edit venue description → `app/sections/Highlands.tsx` ("About the Venue")
- [ ] Confirm Highland Bali room rate → `app/sections/Highlands.tsx` ("Highland Bali (recommended)")
- [ ] List 2–3 nearby stay options → `app/sections/Highlands.tsx` ("Nearby stays")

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
- [ ] Drop `minefields.mp3` → `public/assets/audio/minefields.mp3` *(or replace with Spotify embed)*

## Illustration polish
- [ ] Replace inline SVG anahaw / monstera / fern / vines / wreath with hand-drawn assets. Search the codebase for `<!-- TODO: replace with custom illustration -->`.

## Deployment
- [ ] Push to GitHub
- [ ] Import into Vercel and deploy
- [ ] Add custom domain `ajanddior.com` (and `www.ajanddior.com`) in Vercel → Settings → Domains
- [ ] Configure DNS at your registrar per Vercel's instructions
