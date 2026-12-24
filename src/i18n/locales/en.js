export default {
  nav: ['Home', 'Energy Drinks', 'Athletes', 'Events', 'Media'],
  footerMore: ['Pick a flavor', 'Event calendar', 'Our team', 'Red Bull TV'],

  header: {
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    buy: 'Buy',
    language: 'Language'
  },

  hero: {
    eyebrow: 'Energy Drink',
    tagline: 'Your energy, no limits',
    text: 'One sip and the day is on your side. Fuel for sport, study and long sessions when you have to cross the line first.',
    buy: 'Buy',
    more: 'Learn more',
    stats: [
      { num: '80', unit: 'mg', label: 'caffeine' },
      { num: 'Taurine', unit: '', label: '+ vitamins' },
      { num: '250', unit: 'ml', label: 'per can' }
    ]
  },

  benefits: {
    eyebrow: 'What’s in the can',
    title: ['The', 'formula', 'that', 'gives', 'wings'],
    text: 'Every can of Red Bull is a tested blend that works together: it adds energy, sharpens focus and helps you keep the pace all day.',
    items: [
      {
        title: 'Caffeine',
        text: '80 mg per can — about the same as a cup of coffee. Energizes without the jitters.'
      },
      {
        title: 'Taurine',
        text: 'An amino acid naturally found in the body that is used up quickly under physical stress.'
      },
      {
        title: 'B vitamins',
        text: 'Niacin, B6, B12 and pantothenic acid — support metabolism and reduce tiredness.'
      },
      {
        title: 'Alpine water',
        text: 'The drink is built on pure Alpine spring water. No artificial colors.'
      }
    ],
    sugarfreeNote: '— the same taste and formula, without sugar or calories.',
    allFlavors: 'All flavors →'
  },

  drinks: {
    eyebrow: 'Energy drinks',
    titleLead: 'Choose your',
    titleAccent: 'charge',
    carousel: 'carousel',
    carouselLabel: 'Red Bull flavors',
    prev: 'Previous flavor',
    next: 'Next flavor',
    caffeine: '80 mg caffeine',
    sugarfree: '0 sugar',
    tauVit: 'Taurine + B vitamins',
    buy: (name) => `Buy ${name}`,
    flavors: [
      {
        tag: 'The classic',
        note: 'The taste where it all began. A universal boost for every day.'
      },
      {
        tag: 'Sugar-free',
        note: 'The full Red Bull formula — without sugar or calories.'
      },
      {
        tag: 'Yellow Edition',
        note: 'A juicy mix of tropical fruits and citrus.'
      },
      {
        tag: 'Red Edition',
        note: 'The fresh, sweet taste of ripe watermelon.'
      },
      {
        tag: 'Blue Edition',
        note: 'Rich forest blueberry with a light tartness.'
      },
      {
        tag: 'Peach Edition',
        note: 'The delicate nectar of a ripe peach.'
      }
    ]
  },

  athletes: {
    eyebrow: 'The team',
    title: ['Those', 'who', 'push', 'limits'],
    text: 'Red Bull backs those who make the impossible their daily work — from the first run to the world podium. Tap a card to learn more.',
    calendar: 'Event calendar',
    aria: (name, discipline, flipped) =>
      `${name}, ${discipline}. Press to ${flipped ? 'close' : 'open'} details`,
    highlights: [
      { num: '1000+', label: 'athletes' },
      { num: '70', label: 'countries' },
      { num: '40', label: 'disciplines' }
    ],
    list: [
      {
        name: 'Marco Well',
        discipline: 'Motorsport',
        country: 'Austria',
        line: 'Three world titles and the fastest lap of the season.',
        stats: [
          { v: '3', k: 'World titles' },
          { v: '41', k: 'Grand Prix wins' }
        ]
      },
      {
        name: 'Mia Kovač',
        discipline: 'Cliff diving',
        country: 'Croatia',
        line: '27 meters of free fall — and a clean entry into the water.',
        stats: [
          { v: '27', unit: 'm', k: 'Dive height' },
          { v: '9.2', k: 'Judges’ score' }
        ]
      },
      {
        name: 'Toby Rain',
        discipline: 'Freeride MTB',
        country: 'Canada',
        line: 'The first double backflip in Red Bull Rampage history.',
        stats: [
          { v: '22', unit: 'm', k: 'Biggest drop' },
          { v: '2', k: 'Rampage titles' }
        ]
      },
      {
        name: 'Kai Mori',
        discipline: 'Wingsuit',
        country: 'Japan',
        line: 'A flight through a mountain gorge at 250 km/h.',
        stats: [
          { v: '250', unit: 'km/h', k: 'Top speed' },
          { v: '900+', k: 'Jumps' }
        ]
      },
      {
        name: 'Erik Dahl',
        discipline: 'Snowboarding',
        country: 'Norway',
        line: 'Big air gold: a triple cork 1620°.',
        stats: [
          { v: '1620°', k: 'Rotation' },
          { v: '12', k: 'World Cup medals' }
        ]
      },
      {
        name: 'Lina Ferri',
        discipline: 'Rock climbing',
        country: 'Italy',
        line: 'An 8c+ route solo in four hours, no safety rope.',
        stats: [
          { v: '8c+', k: 'Difficulty' },
          { v: '40', k: 'Routes completed' }
        ]
      }
    ]
  },

  events: {
    eyebrow: 'Calendar',
    title: ['Next', 'stop'],
    text: 'The Red Bull tour never stops. Pick an event, mark your calendar — and be where history happens.',
    whoPerforms: 'Who’s competing',
    main: 'Headline event of the tour',
    buyTickets: 'Buy tickets',
    highlights: 'Highlights',
    lastYear: 'Last year’s highlights',
    started: 'Already started',
    untilStart: 'Until the start',
    date: 'Date',
    format: 'Format',
    broadcast: 'Broadcast',
    countdown: ['days', 'hrs', 'min', 'sec'],
    list: [
      { discipline: 'Freeride MTB', place: 'Virgin, USA' },
      {
        discipline: 'Cliff diving',
        place: 'Polignano a Mare, Italy',
        about:
          'The world’s seven best high divers leap from a 27-meter platform into the Adriatic. A second and a half of flight, speeds up to 85 km/h and a hands-first entry into the water.',
        format: 'Qualification + 4 final rounds'
      },
      {
        discipline: 'Downhill',
        place: 'Dinas Mawddwy, Wales',
        about:
          'The toughest downhill track on the planet: 10-meter drops, rocky road gaps and road jumps that only a handful have conquered. One run — all or nothing.',
        format: 'Practice · qualifying · final'
      },
      {
        discipline: 'Ice cross',
        place: 'Jönköping, Sweden',
        about:
          'Four riders race side by side down an icy track with a jump, turns and a 40-meter drop. A contact race at speeds up to 80 km/h.',
        format: 'Time qualifier · 1/8 · 1/4 · semifinals · final'
      }
    ]
  },

  media: {
    eyebrow: 'Media',
    title: ['Watch', 'how', 'it', 'happened'],
    text: 'The hottest moments of the tour — runs, jumps and crashes worth watching again.',
    watch: (title) => `Watch: ${title}`,
    videoAlt: (title, tag) => `${title} — ${tag} video`,
    more: 'More from the tour',
    all: 'All videos on Red Bull TV',
    ctaTitle: 'Don’t miss a single frame',
    ctaText: 'A new video every week — subscribe to see it first',
    featured: {
      title: 'Rampage — the winning run',
      tag: 'Freeride MTB',
      views: '4.2M views'
    },
    clips: [
      { title: 'Flight over the fjord', tag: 'Wingsuit', views: '1.1M' },
      { title: 'Cork 1620° in slow motion', tag: 'Snowboarding', views: '860K' },
      { title: 'A 27-meter dive', tag: 'Cliff diving', views: '2.3M' }
    ]
  },

  footer: {
    about:
      'Wings for everyone moving forward. Energy for sport, study and a life lived to the fullest.',
    sections: 'Sections',
    sectionsLabel: 'Site sections',
    more: 'More',
    moreLabel: 'Quick links',
    legal: 'Landing page concept · Not an official website',
    top: 'Back to top'
  }
}
