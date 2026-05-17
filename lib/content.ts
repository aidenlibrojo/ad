// All editable content for the Aj & Dior wedding invitation lives here.
// TODOs are clearly marked. Edit, then redeploy.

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
  dateLabel: string;        // "FRIDAY · 17 APRIL"
  time: string;             // human label or "— : —"
  startTimeISO?: string;    // for .ics; optional while TODO
  endTimeISO?: string;
  venue: string;
  address: string;
  dressCodeId: string;
  description: string;
  // TODO: replace with Aj & Dior pre-wedding photo for this event
  photo: string;
};

export const content = {
  couple: {
    bride: 'Aj',
    groom: 'Dior',
  },

  dates: {
    label: 'the seventeenth, eighteenth & nineteenth of April',
    roman: 'XVII · XVIII · XIX  ·  APRIL  ·  MMXXVI',
    // TODO: confirm ceremony time. Placeholder 17:00 PHT on April 18, 2026.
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

  rsvp: {
    deadline: 'June 30, 2026',
    deadlineLabel: 'by the thirtieth of June, two thousand and twenty-six',
    contactEmail: 'hello@ajanddior.com', // TODO: confirm contact email
    // TODO: paste deployed Google Apps Script /exec URL here. See /docs/rsvp-schema.md.
    webhookUrl: 'PASTE_GOOGLE_APPS_SCRIPT_EXEC_URL_HERE',
  },

  // Long-form copy
  welcome: {
    eyebrow: 'WELCOME TO OUR WEDDING INVITATION!',
    paragraphs: [
      'We are gathering the people we love most in the highlands of Pantabangan for a long weekend of meals, vows, and quiet wonder. It has taken us some time to arrive here, and we cannot imagine a celebration without you in it.',
      'What follows is everything you will need — where to be, what to wear, where to rest, and how to let us know you are coming. Read at your leisure. Reply when you can.',
      'Until April, with all our anticipation,',
    ],
    signature: 'Aj & Dior',
  },

  story: {
    paragraphs: [
      'We met in the most unexpected way — in our darkest, heaviest era. And yet, somehow, with each other, life turned warm, peaceful, and full of color. We never quite left each other’s side.',
      'On the fourth of December, two thousand and twenty-five, beneath the still, cold sky of Big Almaty Lake, Dior asked Aj a question. Aj said yes.',
      'We hope you will join us this April in the highlands — for the slow dinner, the lakeside vows, the long night of dancing, and the easy farewell brunch that follows.',
    ],
  },

  highlands: {
    blurb:
      'The hills of Pantabangan, about three hours from Manila by way of the SCTEX. A lake, a gazebo, a ballroom with a high ceiling — and trees that lean in.',
    stayHeading: 'Where to stay',
    stay: [
      'A kindly discounted room rate has been arranged for our guests on the Highland Bali property. Indicate your preference in your reply. // TODO: confirm rate and room types.',
      'Happy to suggest one or two nearby options if you prefer to stay off-site. // TODO: list 2–3 nearby hotels with rough distances.',
    ],
  },

  // Photos — Unsplash placeholders.
  // TODO: replace each with an Aj & Dior pre-wedding photo.
  photos: {
    hero:
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80&auto=format&fit=crop',
    rsvpTeaser:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1600&q=80&auto=format&fit=crop',
    detailsHero:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1800&q=80&auto=format&fit=crop',
    story:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=80&auto=format&fit=crop',
    highlands:
      'https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=1600&q=80&auto=format&fit=crop',
    footerTrio: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=900&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=80&auto=format&fit=crop',
    ],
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
      palette: ['#D9C6B4', '#E9C9A8', '#C26A3E', '#B5532A', '#8E3A1C'],
      notes: [
        'Floor-length silhouettes',
        'Romantic pastels and deep sunset tones',
        'Lace, organza, embroidered barongs, terno sleeves',
      ],
      dontWear: 'Kindly, no white or ivory — those colours are spoken for.',
    },
    {
      id: 'black-tie-botanical',
      name: 'Black Tie Sunset',
      palette: ['#2A2520', '#4A3F36', '#8E3A1C', '#C26A3E', '#FAF4E6'],
      notes: [
        'Gowns, tuxedos, formal barongs',
        'Deep terracotta, ember, midnight, ivory accents',
        'Heirloom jewelry over high-street',
      ],
    },
    {
      id: 'tropical-pool-glam',
      name: 'Sunset Pool Glam',
      palette: ['#E29D6D', '#C26A3E', '#B5532A', '#FAF4E6', '#2A2520'],
      notes: [
        'Resort-chic swimwear, kaftans, silk shirts, sarongs',
        'Sunglasses-after-dark energy',
        'Bring a change. Bring stamina.',
      ],
    },
    {
      id: 'sunday-linens',
      name: 'Sunday Linens',
      palette: ['#FAF4E6', '#FFFBF1', '#E9C9A8', '#8F9B73', '#6B7752'],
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
      venue: 'Highland Bali Lakeside',
      address: 'Highland Bali, Pantabangan, Nueva Ecija',
      dressCodeId: 'white-lakeside',
      description:
        'An evening to settle in. The lake will be still, the lanterns lit, and the long table laid. Come dressed in your finest white.',
      photo: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80&auto=format&fit=crop',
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
        'As the sun lowers itself onto the water, we will say the words we have been waiting to say.',
      photo: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80&auto=format&fit=crop',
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
        'Dinner, dancing, and a great deal of feeling. Bring your full glamour.',
      photo: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=80&auto=format&fit=crop',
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
        'When the ballroom has had enough of us, we move to the water. Bring a change. Bring stamina.',
      photo: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1200&q=80&auto=format&fit=crop',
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
        'One last meal before we let you go. Linen sets, sundresses, espadrilles, a hat if you are feeling it.',
      photo: 'https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=1200&q=80&auto=format&fit=crop',
    },
  ] as WeddingEvent[],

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
      a: 'TODO: confirm whether the celebration is adults-only or family-friendly.',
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
      q: 'Who can we contact?',
      a: 'TODO: name, email, and mobile for the wedding coordinator or trusted point person.',
    },
  ],
};

export type ContentShape = typeof content;
