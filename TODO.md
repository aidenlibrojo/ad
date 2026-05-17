# TODO Checklist

A placeholder-by-placeholder list of every item to address before going live.
File paths are absolute from the repo root.

## Dates & timing
- [ ] Confirm ceremony time → `lib/content.ts` → `dates.countdownTargetISO` (placeholder: 2026-04-18T17:00:00+08:00)
- [ ] Welcome Dinner time → `lib/content.ts` → `events[0].time` (and `startTimeISO`)
- [ ] Ceremony time → `lib/content.ts` → `events[1].time` (and `startTimeISO`)
- [ ] Reception time → `lib/content.ts` → `events[2].time` (and `startTimeISO`)
- [ ] Afterparty time → `lib/content.ts` → `events[3].time` (and `startTimeISO`)
- [ ] Farewell Brunch time → `lib/content.ts` → `events[4].time` (and `startTimeISO`)

## Photos (Unsplash placeholders → replace with Aj & Dior pre-wedding photos)
- [ ] Hero reference photo → `lib/content.ts` → `photos.hero`
- [ ] RSVP teaser sunset photo → `lib/content.ts` → `photos.rsvpTeaser`
- [ ] Full-bleed details-hero sunset photo → `lib/content.ts` → `photos.detailsHero`
- [ ] Our Story portrait → `lib/content.ts` → `photos.story`
- [ ] Highland Bali property → `lib/content.ts` → `photos.highlands`
- [ ] Footer trio (3 portraits) → `lib/content.ts` → `photos.footerTrio[0..2]`
- [ ] Each event card photo → `lib/content.ts` → `events[*].photo`

## Welcome / story / highlands copy
- [ ] Refine welcome letter → `lib/content.ts` → `welcome.paragraphs`
- [ ] Refine our story → `lib/content.ts` → `story.paragraphs`
- [ ] Highland Bali room rate → `lib/content.ts` → `highlands.stay[0]`
- [ ] List 2–3 nearby stay options → `lib/content.ts` → `highlands.stay[1]`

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
- [ ] Coordinator / contact → `lib/content.ts` → `faqs[7]`

## Deployment
- [x] Push to GitHub `origin/main` (Vercel auto-deploys)
- [ ] Custom domain `ajanddior.com` (and `www.ajanddior.com`) wired in Vercel
