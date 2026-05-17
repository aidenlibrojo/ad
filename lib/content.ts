// All editable content for the Aj & Dior wedding invitation lives here.
// TODOs are clearly marked. Edit, then redeploy.

export type SprigVariant =
  | 'anahaw'
  | 'fern'
  | 'anthurium'
  | 'monstera'
  | 'calla'
  | 'bird'
  | 'ti'
  | 'asparagus';

export type CardEntry = {
  id: string;
  eyebrow: string;
  title: string;
  preview: string;
  sprigVariant: SprigVariant;
};

export type DressCode = {
  id: string;
  name: string;
  palette: string[];
  notes: string[];
  dontWear?: string;
};

export type WeddingEvent = {
  id: string;
  title: string;
  dateISO: string;          // YYYY-MM-DD
  dateLabel: string;        // "THURSDAY · 17 APRIL"
  time: string;             // human label or "— : —"
  startTimeISO?: string;    // for .ics; optional while TODO
  endTimeISO?: string;
  venue: string;
  address: string;
  dressCodeId: string;
  description: string;
};

export const content = {
  couple: {
    bride: 'Aj',
    groom: 'Dior',
    // The site frames both as "Aj & Dior" — order kept per spec.
  },

  // Used in titles/copy
  dates: {
    label: 'the seventeenth, eighteenth & nineteenth of April',
    roman: 'XVII · XVIII · XIX  ·  APRIL  ·  MMXXVI',
    // Hero countdown target. TODO: confirm ceremony time. Placeholder 17:00 PHT on April 18, 2026.
    countdownTargetISO: '2026-04-18T17:00:00+08:00',
  },

  venue: {
    name: 'Highland Bali',
    city: 'Pantabangan',
    province: 'Nueva Ecija',
    // TODO: replace with exact coordinates if desired
    mapsQuery: 'Highland Bali Pantabangan Nueva Ecija',
  },

  hashtag: '#AjAndDiorForever', // TODO: confirm

  music: {
    title: 'Minefields by John Legend',
    // TODO: drop file at /public/assets/audio/minefields.mp3 — or replace with Spotify embed for licensing.
    src: '/assets/audio/minefields.mp3',
    volume: 0.4,
  },

  rsvp: {
    deadlineLabel: 'by the thirtieth of June, two thousand and twenty-six',
    contactEmail: 'hello@ajanddior.com', // TODO: confirm contact email
    // TODO: paste deployed Google Apps Script /exec URL here.
    // See /docs/rsvp-schema.md for setup.
    webhookUrl: 'PASTE_GOOGLE_APPS_SCRIPT_EXEC_URL_HERE',
  },

  dressCodes: [
    {
      id: 'white-lakeside',
      name: 'White Lakeside Garden Formal',
      palette: ['#FAF6EE', '#F4EFE6', '#EBE3D2', '#D8CFB7', '#B89968'],
      notes: [
        'Linen, lace, organza — anything the wind can play with',
        'Soft silhouettes; flat or block heels (lakeside grass)',
        'Pearl or brass jewelry; no plastic',
      ],
    },
    {
      id: 'coastal-regency',
      name: 'Coastal Regency',
      palette: ['#D9C6B4', '#B5C2A8', '#8A9A82', '#6F3A28', '#3D4A3D'],
      notes: [
        'Floor-length silhouettes',
        'Romantic pastels and deep jewel tones',
        'Lace, organza, embroidered barongs, terno sleeves',
        'Empire waists and capelets quietly encouraged',
      ],
      dontWear: 'Kindly, no white or ivory — those colours are spoken for.',
    },
    {
      id: 'black-tie-botanical',
      name: 'Black Tie Botanical',
      palette: ['#2A2E27', '#3D4A3D', '#6F3A28', '#B89968', '#FAF6EE'],
      notes: [
        'Gowns, tuxedos, formal barongs',
        'Deep greens, burgundy, gold, midnight blue, ivory accents',
        'Statement jewelry — heirloom over high-street',
        'Overdress, if you must.',
      ],
    },
    {
      id: 'tropical-pool-glam',
      name: 'Tropical Pool Glam',
      palette: ['#A8634A', '#B89968', '#5C6E5A', '#F4EFE6', '#2A2E27'],
      notes: [
        'Resort-chic swimwear, kaftans, silk shirts, sarongs',
        'Sunglasses-after-dark energy',
        'Bring a change. Bring stamina.',
      ],
    },
    {
      id: 'sunday-linens',
      name: 'Sunday Linens',
      palette: ['#FAF6EE', '#EBE3D2', '#D9C6B4', '#B5C2A8', '#8A9A82'],
      notes: [
        'Linen sets, sundresses, espadrilles',
        'A hat if you are feeling it',
        'Comfort, elevated',
      ],
    },
  ] as DressCode[],

  events: [
    {
      id: 'welcome-dinner',
      title: 'Welcome Dinner — Lakeside',
      dateISO: '2026-04-17',
      dateLabel: 'FRIDAY · 17 APRIL',
      time: '— : —', // TODO
      // startTimeISO: '2026-04-17T18:00:00+08:00',
      venue: 'Highland Bali Lakeside',
      address: 'Highland Bali, Pantabangan, Nueva Ecija',
      dressCodeId: 'white-lakeside',
      description:
        'An evening to settle in. The lake will be still, the lanterns lit, and the long table laid. Come dressed in your finest white — linen, lace, or something the wind can play with.',
    },
    {
      id: 'ceremony',
      title: 'The Ceremony — Floating Gazebo',
      dateISO: '2026-04-18',
      dateLabel: 'SATURDAY · 18 APRIL',
      time: '— : —', // TODO sunset
      venue: 'The Floating Gazebo',
      address: 'Highland Bali, Pantabangan, Nueva Ecija',
      dressCodeId: 'coastal-regency',
      description:
        'As the sun lowers itself onto the water, we will say the words we have been waiting to say. Floor-length silhouettes, romantic pastels and deep jewel tones, lace and organza, embroidered barongs and terno sleeves most welcome. Kindly, no white or ivory — those colours are spoken for.',
    },
    {
      id: 'reception',
      title: 'The Reception — Tiara Grand Ballroom',
      dateISO: '2026-04-18',
      dateLabel: 'SATURDAY · 18 APRIL',
      time: '— : —', // TODO
      venue: 'Tiara Grand Ballroom',
      address: 'Highland Bali, Pantabangan, Nueva Ecija',
      dressCodeId: 'black-tie-botanical',
      description:
        'Dinner, dancing, and a great deal of feeling. Bring your full glamour — gowns, tuxedos, formal barongs, statement jewelry. Deep greens, burgundy, gold, midnight blue, ivory accents. Overdress, if you must.',
    },
    {
      id: 'afterparty',
      title: 'The Afterparty — The Waterpark',
      dateISO: '2026-04-18',
      dateLabel: 'SATURDAY · 18 APRIL',
      time: '— : —', // TODO late
      venue: 'The Waterpark',
      address: 'Highland Bali, Pantabangan, Nueva Ecija',
      dressCodeId: 'tropical-pool-glam',
      description:
        'When the ballroom has had enough of us, we move to the water. Resort-chic swimwear, kaftans, silk shirts, sarongs, sunglasses-after-dark energy. Bring a change. Bring stamina.',
    },
    {
      id: 'farewell-brunch',
      title: 'Farewell Brunch — Vimana Cafe',
      dateISO: '2026-04-19',
      dateLabel: 'SUNDAY · 19 APRIL',
      time: '— : —', // TODO
      venue: 'Vimana Cafe',
      address: 'Highland Bali, Pantabangan, Nueva Ecija',
      dressCodeId: 'sunday-linens',
      description:
        'One last meal before we let you go. Easy, breezy, and elevated — linen sets, sundresses, espadrilles, a hat if you are feeling it. Bring stories from the night before.',
    },
  ] as WeddingEvent[],

  // Pre-wedding photos — Unsplash placeholders.
  // TODO: replace with Aj & Dior pre-wedding photos.
  photos: {
    story:
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80&auto=format&fit=crop',
    highlands:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=80&auto=format&fit=crop',
  },

  cards: [
    {
      id: 'our-story',
      eyebrow: 'CHAPTER ONE',
      title: 'Our Story',
      preview: 'How we met, and the question by a lake in Almaty.',
      sprigVariant: 'monstera',
    },
    {
      id: 'weekend',
      eyebrow: 'THREE DAYS',
      title: 'The Weekend',
      preview: 'Five gatherings across April 17, 18, and 19.',
      sprigVariant: 'anahaw',
    },
    {
      id: 'ceremony',
      eyebrow: 'SATURDAY · 18 APRIL',
      title: 'The Ceremony',
      preview: 'A floating gazebo, the lake, and the words we have waited to say.',
      sprigVariant: 'calla',
    },
    {
      id: 'reception',
      eyebrow: 'SATURDAY · EVENING',
      title: 'The Reception',
      preview: 'Tiara Grand Ballroom — dinner, dancing, and a great deal of feeling.',
      sprigVariant: 'anthurium',
    },
    {
      id: 'stay',
      eyebrow: 'WHERE TO REST',
      title: 'Where to Stay',
      preview: 'Highland Bali rooms and a few nearby kindnesses.',
      sprigVariant: 'bird',
    },
    {
      id: 'attire',
      eyebrow: 'A NOTE ON CLOTHES',
      title: 'What to Wear',
      preview: 'Five dress codes, five palettes — be a little overdressed.',
      sprigVariant: 'ti',
    },
    {
      id: 'details',
      eyebrow: 'SMALL PRINT',
      title: 'The Details',
      preview: 'FAQ, the hashtag, and who to ask when in doubt.',
      sprigVariant: 'fern',
    },
    {
      id: 'reply',
      eyebrow: 'BY 30 JUNE',
      title: 'Kindly Reply',
      preview: 'Tell us you are coming. Tell us what you would like to eat.',
      sprigVariant: 'asparagus',
    },
    {
      id: 'thank-you',
      eyebrow: 'UNTIL APRIL',
      title: 'A Farewell',
      preview: 'A small note of thanks before we see you in the highlands.',
      sprigVariant: 'anahaw',
    },
  ] as CardEntry[],

  faqs: [
    {
      q: 'How do we get to Highland Bali?',
      a: 'Highland Bali is approximately three hours by car from Manila, by way of the SCTEX. TODO: confirm directions, distances, and whether a shuttle will be arranged.',
    },
    {
      q: 'Is there accommodation on-site?',
      a: 'Yes — Highland Bali offers rooms on the property at a kindly discounted rate for our guests. Please see The Highlands above, and indicate your preference in your reply.',
    },
    {
      q: 'Will there be transport between events?',
      a: 'TODO: confirm shuttle arrangements between the lakeside, the gazebo, the ballroom, and the waterpark.',
    },
    {
      q: 'Are children welcome?',
      a: 'TODO: confirm whether the celebration is adults-only or family-friendly, and any age guidance.',
    },
    {
      q: 'What if it rains?',
      a: 'The highlands are gentle in April, but we have covered alternatives prepared for every ceremony and meal. Bring a light wrap; the lake breeze can surprise.',
    },
    {
      q: 'Can we bring a plus-one?',
      a: 'TODO: confirm plus-one policy. Please refer to the names listed on your invitation.',
    },
    {
      q: 'What is the wedding hashtag?',
      a: 'We would be delighted if you used #AjAndDiorForever.',
    },
    {
      q: 'How do we share photos?',
      a: 'Use the hashtag #AjAndDiorForever on the night, and look out for a shared album link closer to the date.',
    },
    {
      q: 'Who can we contact?',
      a: 'TODO: name, email, and mobile for the wedding coordinator or a trusted point person.',
    },
  ],
};

export type ContentShape = typeof content;
