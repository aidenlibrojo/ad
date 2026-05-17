# PROJECT: Aj & Dior — A Digital Wedding Invitation

You are building a one-of-a-kind, emotionally resonant, fully responsive digital wedding invitation website for **Aj and Dior**, to be held at **Highland Bali, Pantabangan, Nueva Ecija, Philippines** on **April 17–19, 2026**.

This is not a template. This is a love letter rendered in code. Treat every pixel, every transition, every line of copy as if it were calligraphy on imported paper. The aim is an heirloom — something guests will screenshot, share, and remember.

---

## 1. CREATIVE DIRECTION

### 1.1 The Concept

**Pride and Prejudice meets Filipino botanical.**

Imagine the Bennet sisters strolling through a Pemberley conservatory that has been transplanted to the highlands of Nueva Ecija — a Regency-era orangery overtaken by anahaw palms, monstera, ferns, vines, and tropical foliage. The mood is literary, romantic, sun-warmed, slow. There is candlelight. There is the rustle of linen. There is the soft hush of a lake at golden hour.

This is **NOT** a flowery, pastel, bridal-shower aesthetic. It is **botanical, not floral** — emphasize foliage, leaves, vines, fronds, and stems over blossoms. Where flowers do appear, they are restrained, almost pressed-herbarium in feel.

### 1.2 Tone of Voice

Written in the spirit of Jane Austen, but never costume-y. The copy should feel like it was penned with a fountain pen by someone who loves both *Pride and Prejudice* and the smell of rain on tropical soil. Use "dearest reader" sparingly; lean instead on cadence, restraint, and warmth.

**Voice examples:**
- "It is a truth, universally acknowledged, that two people in possession of a quiet love must, in the company of those they cherish, finally celebrate."
- "Two souls who found each other in the dark have chosen the highlands to step into the light."
- "You are most warmly requested at the marriage of Aj and Dior."

### 1.3 Color System

Treat this as design tokens. Use exact hex values.

```
--ink:          #2A2E27
--forest:       #3D4A3D
--moss:         #5C6E5A
--sage:         #8A9A82
--fern:         #B5C2A8
--cream:        #F4EFE6
--ivory:        #FAF6EE
--parchment:    #EBE3D2
--terracotta:   #A8634A
--ember:        #6F3A28
--brass:        #B89968
--brass-dark:   #8C7449
```

Default background: `--cream`. Default text: `--ink`. Primary accent: `--moss`. Metallic flourishes: `--brass`.

### 1.4 Typography

- **Display / Headings:** `Cormorant Garamond` — weights 300 & 500, italic for emotional emphasis.
- **Body / UI:** `Cormorant Infant` for long-form body; `Inter` weight 300/400 for forms/buttons/small UI labels only.
- **Monogram:** `Cormorant Garamond` weight 500, wide-tracked, with a custom dot interlock.

Type scale:
```
display-xl:  clamp(3.5rem, 10vw, 7.5rem)
display-lg:  clamp(2.5rem, 6vw, 4.5rem)
display-md:  clamp(1.75rem, 4vw, 2.75rem)
body-lg:     clamp(1.125rem, 1.5vw, 1.375rem)
body:        clamp(1rem, 1.25vw, 1.125rem)
small:       0.875rem
micro:       0.75rem; letter-spacing: 0.18em; text-transform: uppercase;
```

Body line-height 1.7. Paragraphs never wider than `62ch`.

### 1.5 Monogram — A·D

Vector monogram crest. **A**, centered dot, **D**, all Cormorant Garamond 500, color `--brass`, letter-spacing 0.04em. The center dot is replaced by an inline SVG botanical mark — provide 3 switchable variants, default to anahaw frond:
1. Anahaw frond (default)
2. Sampaguita bud (three tiny petals)
3. Fern unfurl (koru-like spiral)

Below A·D: optional thin brass hairline (1px, 80px wide) and date `XVII · XVIII · XIX  ·  APRIL  ·  MMXXVI` in micro caps.

Appears: top-left of every page (~48px), as oversized watermark on dividers (~280px, 0.08 opacity), favicon, OG image.

### 1.6 Botanical Illustration

Hand-drawn ink + watercolor green vintage-herbarium style. Filipino flora: anahaw, monstera deliciosa, ferns (fishtail, Boston), bird-of-paradise foliage, banaba, eucalyptus & olive (Regency tie-in), trailing vines (pothos, philodendron). Anahaw fronds as section dividers.

Generate as inline SVGs (moss/sage with brass veining). Add `<!-- TODO: replace with custom illustration -->` where higher-fidelity hand-drawn assets should later go.

### 1.7 Placeholders

- Pre-wedding photos → Unsplash temporary URLs (`?w=1600&q=80&auto=format&fit=crop`), warm/golden/botanical, with `<!-- TODO: replace with Aj & Dior pre-wedding photo #N -->`.
- Venue watercolors → styled CSS placeholder cards (cream→sage wash, venue name italic Cormorant, centered SVG anahaw motif). `<!-- TODO: replace with custom watercolor illustration of [VENUE] -->`.

---

## 2. SITE ARCHITECTURE

Single long-scroll page, fixed top monogram, side progress rail (desktop), anchor nav. URL: ajanddior.com.

Sections in order:
1. The Overture (hero)
2. The Story
3. The Invitation
4. The Weekend
5. The Attire
6. The Highlands
7. The Reply (RSVP)
8. The Details (FAQ)
9. The Farewell

---

## 3. SECTION-BY-SECTION SPEC

### 3.1 The Overture (Hero)

Full-viewport, `--cream`. Centered:
- Parallax botanical SVG line-art corners (top-left anahaw, top-right monstera, bottom-left fern, bottom-right vine). Drift ~6px on mouse-move (desktop), gentle sway on scroll (mobile).
- Micro-caps `THE WEDDING OF` in `--brass`, letter-spacing 0.3em.
- Cormorant Garamond italic 300, display-xl: **Aj** *&* **Dior** — ampersand lighter w/ extra space. Letter-by-letter reveal on first load (60ms stagger), inked feel.
- Brass hairline (1px, 120px, centered).
- Cormorant italic display-md: *"the seventeenth, eighteenth & nineteenth of April"*
- Micro-caps `HIGHLAND BALI · PANTABANGAN · NUEVA ECIJA`
- Live countdown: 4 numbers (D/H/M/S) separated by `·` in `--moss`, with `until we say yes` underneath tiny italic. <!-- TODO ceremony time; placeholder 17:00 PHT -->
- Bottom: scroll cue — vertical brass line drawing downward in 2s loop, with `enter` micro caps.

**Music control**: floating circle bottom-right, brass border, anahaw icon. Toggles "Minefields by John Legend" softly (0.4 vol, looping). Off by default. Placeholder: `<!-- TODO: replace /assets/audio/minefields.mp3; consider Spotify embed for licensing -->`. Tiny equalizer animation when playing.

### 3.2 The Story

Two columns desktop / stacked mobile.

**Left**: portrait pre-wedding placeholder, thin brass border with botanical corner SVGs (anahaw fronds in each corner), 4:5.

**Right**:
- Eyebrow `CHAPTER ONE` micro caps brass
- Heading *"Our Story"* display-lg Cormorant italic
- Body (Cormorant Infant body-lg):
> We met in the most unexpected way — in our darkest, heaviest era. And yet, somehow, with each other, life turned warm, peaceful, and full of color. We never quite left each other's side.
- Brass divider glyph
- Sub-heading *"And then, by a lake in Kazakhstan…"*
- Body:
> On the fourth of December, two thousand and twenty-five, beneath the still, cold sky of Big Almaty Lake, Dior asked Aj a question. Aj said yes.
- Embedded proposal reel placeholder — 9:16 vertical container, cream frame, brass play button w/ fern motif. `<!-- TODO: embed Almaty proposal reel -->`

Scroll trigger: text fades up line by line, photo scales 0.96→1.0 on enter.

### 3.3 The Invitation

Formal, ceremonial. Center-aligned. Max-width 640px. `--ivory` bg with two faint anahaw watermarks (0.06 opacity).

```
            [A·D MONOGRAM, large]

         WITH HEARTS FULL AND HANDS HELD,

                    Aj & Dior

      most warmly request the honour of your presence

      at the celebration of their marriage and the
      beginning of all that follows — a weekend among
              the highlands, the lake, and
                    the green things.

         THE SEVENTEENTH THROUGH THE NINETEENTH
                    OF APRIL
              TWO THOUSAND AND TWENTY-SIX

                   HIGHLAND BALI
          PANTABANGAN  ·  NUEVA ECIJA
```

Cormorant italic headings, micro caps wide-tracked dates. Add SVG botanical wreath (anahaw + fern + monstera) curling around the composition.

### 3.4 The Weekend

Five events as vertical timeline w/ continuous SVG vine running center on desktop (leaves at each node); stacked elegant cards on mobile.

Per event card:
- Watercolor venue placeholder (16:9) `<!-- TODO: replace -->`
- Eyebrow date micro caps e.g. `THURSDAY · 17 APRIL`
- Title Cormorant italic display-md
- Time large `--moss` — placeholder `— : —` `<!-- TODO -->`
- Venue italic body-lg
- Dress-code pill (brass border)
- 2-sentence description
- "Add to calendar" subtle micro caps, brass underline on hover — generates .ics

**Events:**

1. **Welcome Dinner — Lakeside** · 2026-04-17 · TODO time · Highland Bali Lakeside · **White Lakeside Garden Formal**
   > *"An evening to settle in. The lake will be still, the lanterns lit, and the long table laid. Come dressed in your finest white — linen, lace, or something the wind can play with."*

2. **The Ceremony — Floating Gazebo** · 2026-04-18 · TODO sunset · The Floating Gazebo · **Coastal Regency**
   > *"As the sun lowers itself onto the water, we will say the words we have been waiting to say. Floor-length silhouettes, romantic pastels and deep jewel tones, lace and organza, embroidered barongs and terno sleeves most welcome. Kindly, no white or ivory — those colours are spoken for."*

3. **The Reception — Tiara Grand Ballroom** · 2026-04-18 · TODO · Tiara Grand Ballroom · **Black Tie Botanical**
   > *"Dinner, dancing, and a great deal of feeling. Bring your full glamour — gowns, tuxedos, formal barongs, statement jewelry. Deep greens, burgundy, gold, midnight blue, ivory accents. Overdress, if you must."*

4. **The Afterparty — The Waterpark** · 2026-04-18 · TODO late · The Waterpark · **Tropical Pool Glam**
   > *"When the ballroom has had enough of us, we move to the water. Resort-chic swimwear, kaftans, silk shirts, sarongs, sunglasses-after-dark energy. Bring a change. Bring stamina."*

5. **Farewell Brunch — Vimana Cafe** · 2026-04-19 · TODO · Vimana Cafe · **Sunday Linens**
   > *"One last meal before we let you go. Easy, breezy, and elevated — linen sets, sundresses, espadrilles, a hat if you're feeling it. Bring stories from the night before."*

Each card has "View dress code inspiration" link that smooth-scrolls to The Attire and highlights that event's column.

### 3.5 The Attire

Horizontal board on desktop (5 vertical cards side-by-side), stacked mobile.

Each card:
- Framed illustration (CSS card w/ botanical SVG + dress-code title italic)
- Dress-code name display-md italic
- "Recommended" palette as 5 small swatches in a row
- 3–5 bulleted style notes (italic Cormorant body)
- "Do not wear" note where applicable

Palettes:
- **White Lakeside Garden Formal**: `#FAF6EE`, `#F4EFE6`, `#EBE3D2`, `#D8CFB7`, `#B89968`
- **Coastal Regency**: `#D9C6B4`, `#B5C2A8`, `#8A9A82`, `#6F3A28`, `#3D4A3D` *(no white/ivory)*
- **Black Tie Botanical**: `#2A2E27`, `#3D4A3D`, `#6F3A28`, `#B89968`, `#FAF6EE`
- **Tropical Pool Glam**: `#A8634A`, `#B89968`, `#5C6E5A`, `#F4EFE6`, `#2A2E27`
- **Sunday Linens**: `#FAF6EE`, `#EBE3D2`, `#D9C6B4`, `#B5C2A8`, `#8A9A82`

Bottom italic small note: *"Our only wish is that you feel beautiful and a little overdressed. The highlands deserve it. So do you."*

### 3.6 The Highlands

- Large watercolor placeholder of Highland Bali landscape (16:9) `<!-- TODO -->`
- Heading *"The Highlands Await"*
- Two columns:
  - **About the Venue** — poetic blurb on Highland Bali (lake, gazebo, tropical, ~3hr from Manila). `<!-- TODO -->`
  - **Where to Stay** — two options:
    - *Highland Bali (recommended)* — discounted room rate; indicate preference in reply. `<!-- TODO -->`
    - *Nearby Stays* — happy to suggest options. `<!-- TODO list 2-3 -->`
- Google Maps iframe placeholder, filter `sepia(0.2) saturate(0.8)`. `<!-- TODO coordinates -->`

### 3.7 The Reply (RSVP)

Heading *"Kindly Reply"* display-lg italic.
Sub *"by the thirtieth of June, two thousand and twenty-six"* body-lg italic `--moss`.

Fields (brass underlines, no boxes; labels above micro caps):
1. Full name (text, required)
2. Email (email, required)
3. Mobile (tel, optional)
4. Joining? (radio: "Joyfully, yes" / "Regretfully, no")
5. Party size (number 1–6, conditional on yes)
6. Names of guests (textarea, conditional)
7. Events attending (checkboxes for all 5, conditional)
8. Dietary needs (textarea)
9. Dance-floor song (text)
10. Discounted room request (radio: yes / no / tell me more)
11. Note for Aj & Dior (textarea, max 500) labeled *"a wish, a memory, or simply a hello"*

Submit: brass-bordered, micro caps `SEND WITH LOVE`, fills `--moss` on hover, text `--cream`.

On submit:
- Client-side validation, inline italic `--ember` errors
- POST JSON to Google Apps Script Web App. `<!-- TODO WEBHOOK_URL; schema in /docs/rsvp-schema.md -->`
- Create `/docs/rsvp-schema.md` documenting payload + starter Apps Script
- Success: replace form w/ *"Your reply has reached us. We will be counting the days."* + animated anahaw SVG unfurling
- Error: gentle. *"Something stirred. Please try once more, or write to us directly at [contact]."*

### 3.8 The Details

FAQ accordion. Question italic body-lg. Plus icon rotates into a small fern frond on open.

Questions (TODO answers in voice where info missing):
- *How do we get to Highland Bali?* (TODO directions/distance/shuttle)
- *Is there accommodation on-site?* (refer to Highlands)
- *Will there be transport between events?* (TODO)
- *Are children welcome?* (TODO)
- *What if it rains?* (covered alternatives)
- *Can we bring a plus-one?* (TODO)
- *What is the wedding hashtag?* (placeholder `#AjAndDiorForever`)
- *How do we share photos?* (hashtag + shared album)
- *Who can we contact?* (TODO name/email/phone)

Below FAQ: hashtag banner micro caps brass, subtle shimmer.

### 3.9 The Farewell

`--cream` full-width.
- Centered A·D monogram (~200px)
- *"Until April."* display-lg Cormorant italic
- Brass hairline
- Italic body *"With love and quiet anticipation, Aj & Dior."*
- Looping anahaw frond stroke-dasharray draw animation (6s loop)
- Footer micro caps `--sage` centered: `ajanddior.com  ·  the seventeenth, eighteenth & nineteenth of april, MMXXVI`

---

## 4. INTERACTION & MOTION

Like handwriting and breathing, never tech-demo.

- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint) for entrances; `cubic-bezier(0.65, 0, 0.35, 1)` exits. No bounce/spring.
- Durations: 600–900ms reveals, 300ms hovers, 1200ms hero name reveal.
- Scroll entrances via IntersectionObserver. `opacity 0→1`, `translateY 16px→0`. Stagger children 80ms.
- Hover: brass underline draws L→R 300ms. Cards lift 4px w/ soft `--moss` shadow.
- Cursor (desktop): tiny brass anahaw frond 16px, 60ms lag. Reverts to default over form fields.
- Ambient parchment-grain texture (SVG noise filter) at 4% opacity over whole site.
- Section dividers: centered SVG botanical flourish animating in.
- Respect `prefers-reduced-motion: reduce` — disable parallax, custom cursor, stroke animations; keep simple fades.

---

## 5. RESPONSIVE

Mobile-first. Breakpoints sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.

- Mobile <640: single col, cursor off, parallax → scroll sway, type scales down, touch ≥44px, music ctrl 56px circle.
- Tablet 640–1024: two-col where natural, no side rail.
- Desktop ≥1024: full layout, left side progress rail (vertical line + dots), custom cursor.

Flawless at iPhone SE width (375px).

---

## 6. TECHNICAL STACK

**Next.js 14 (App Router) + TypeScript**, with:
- Tailwind CSS (extend theme w/ color tokens as CSS variables + Tailwind colors)
- Framer Motion
- Lucide React (sparingly — prefer custom SVG)
- next/font (Cormorant Garamond, Cormorant Infant, Inter)
- next/image w/ proper `sizes`
- react-hook-form + zod
- Native CSS `scroll-behavior: smooth` (skip lenis to keep JS budget)
- All copy lives in a single typed `/lib/content.ts`
- Deploy: Vercel + `vercel.json` for `ajanddior.com`

File structure:
```
/app
  layout.tsx
  page.tsx
  /sections/{Overture,Story,Invitation,Weekend,Attire,Highlands,Reply,Details,Farewell}.tsx
  /api/rsvp/route.ts
/components
  Monogram.tsx
  BotanicalDivider.tsx
  CustomCursor.tsx
  CountdownTimer.tsx
  MusicToggle.tsx
  EventCard.tsx
  DressCodeCard.tsx
  RSVPForm.tsx
  FAQAccordion.tsx
  SideRail.tsx
/lib
  content.ts
  ics.ts
  motion.ts
/public
  /assets/images/photos/
  /assets/watercolors/
  /assets/audio/  (TODO minefields.mp3)
  /assets/video/  (TODO proposal.mp4)
  /favicon
/docs
  rsvp-schema.md
  apps-script-starter.gs
```

`content.ts` exports a typed object with every TODO as a clearly commented field — couple/dates/events/music/rsvpWebhookUrl/etc.

Google Sheets RSVP:
- `/docs/apps-script-starter.gs` — receives POST JSON, appends to Sheet, returns `{ok:true}`, emails Aj & Dior
- `/docs/rsvp-schema.md` — Sheet setup, Apps Script deploy steps, paste `/exec` URL into content.ts, payload shape

Accessibility:
- Keyboard nav, brass focus rings
- Meaningful alt text
- WCAG AA contrast on every pair
- Form labels associated
- Music: `aria-pressed`, `aria-label`
- Reduced-motion respected

Performance:
- LCP <2.0s on 4G mobile
- Total JS <180KB gzipped
- All images lazy except hero
- Fonts subsetted (Latin-1 + Filipino diacritics)
- CLS <0.05

SEO/Sharing:
- `<title>`: `Aj & Dior — 17, 18, 19 April 2026, Highland Bali`
- Voice-toned meta description
- OG image 1200×630 via `next/og` (A·D monogram + date + botanical wreath on cream)
- Favicon: A·D monogram on cream

---

## 7. DELIVERABLES

1. `pnpm install && pnpm dev` runs locally
2. `pnpm build` clean (zero errors, zero warnings)
3. `README.md` — polite letter to Aj & Dior covering: editing content.ts, adding photos/watercolors, Google Sheet RSVP setup step-by-step, Vercel deploy + ajanddior.com, every TODO grouped by section
4. `TODO.md` — every placeholder as checklist w/ file paths
5. Visually delightful from first paint, even with placeholders

---

## 8. PHILOSOPHY

Slow, not flashy. Quiet, not loud. Restrained, not maximalist. Every flourish earned. Every word chosen. The Regency frame is a costume; the Filipino botanical soul is the body. The lake is still. The leaves are listening. The ink is wet.
