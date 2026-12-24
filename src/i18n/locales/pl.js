export default {
  nav: ['Start', 'Energetyki', 'Sportowcy', 'Wydarzenia', 'Media'],
  footerMore: ['Wybierz smak', 'Kalendarz wydarzeń', 'Nasz zespół', 'Red Bull TV'],

  header: {
    mainNav: 'Nawigacja główna',
    mobileNav: 'Nawigacja mobilna',
    openMenu: 'Otwórz menu',
    closeMenu: 'Zamknij menu',
    buy: 'Kup',
    language: 'Język'
  },

  hero: {
    eyebrow: 'Energy Drink',
    tagline: 'Twoja energia bez granic',
    text: 'Jeden łyk i dzień jest po Twojej stronie. Energia do sportu, nauki i długich sesji, gdy na metę trzeba dotrzeć pierwszym.',
    buy: 'Kup',
    more: 'Dowiedz się więcej',
    stats: [
      { num: '80', unit: 'mg', label: 'kofeiny' },
      { num: 'Tauryna', unit: '', label: '+ witaminy' },
      { num: '250', unit: 'ml', label: 'w puszce' }
    ]
  },

  benefits: {
    eyebrow: 'Co jest w puszce',
    title: ['Formuła,', 'która', 'dodaje', 'skrzydeł'],
    text: 'Każda puszka Red Bulla to sprawdzony skład, który działa razem: dodaje energii, wyostrza uwagę i pomaga utrzymać tempo przez cały dzień.',
    items: [
      {
        title: 'Kofeina',
        text: '80 mg w puszce — mniej więcej tyle, ile w filiżance kawy. Pobudza bez nerwowości.'
      },
      {
        title: 'Tauryna',
        text: 'Aminokwas naturalnie występujący w organizmie, intensywnie zużywany podczas wysiłku.'
      },
      {
        title: 'Witaminy B',
        text: 'Niacyna, B6, B12 i kwas pantotenowy — wspierają metabolizm i zmniejszają zmęczenie.'
      },
      {
        title: 'Alpejska woda',
        text: 'Podstawą napoju jest czysta źródlana woda z Alp. Bez sztucznych barwników.'
      }
    ],
    sugarfreeNote: '— ten sam smak i formuła, bez cukru i kalorii.',
    allFlavors: 'Wszystkie smaki →'
  },

  drinks: {
    eyebrow: 'Energetyki',
    titleLead: 'Wybierz swój',
    titleAccent: 'zastrzyk energii',
    carousel: 'karuzela',
    carouselLabel: 'Smaki Red Bull',
    prev: 'Poprzedni smak',
    next: 'Następny smak',
    caffeine: '80 mg kofeiny',
    sugarfree: '0 cukru',
    tauVit: 'Tauryna + witaminy B',
    buy: (name) => `Kup ${name}`,
    flavors: [
      {
        tag: 'Klasyka',
        note: 'Ten sam smak, od którego wszystko się zaczęło. Uniwersalny zastrzyk energii na co dzień.'
      },
      {
        tag: 'Bez cukru',
        note: 'Pełna formuła Red Bull — bez cukru i kalorii.'
      },
      {
        tag: 'Żółta edycja',
        note: 'Soczysty miks tropikalnych owoców i cytrusów.'
      },
      {
        tag: 'Czerwona edycja',
        note: 'Świeży, słodki smak dojrzałego arbuza.'
      },
      {
        tag: 'Niebieska edycja',
        note: 'Intensywna leśna borówka z lekką kwaskowością.'
      },
      {
        tag: 'Brzoskwiniowa edycja',
        note: 'Delikatny nektar dojrzałej brzoskwini.'
      }
    ]
  },

  athletes: {
    eyebrow: 'Zespół',
    title: ['Ci,', 'którzy', 'przesuwają', 'granice'],
    text: 'Red Bull wspiera tych, dla których niemożliwe jest codzienną pracą — od pierwszej trasy po światowe podium. Kliknij kartę, aby dowiedzieć się więcej.',
    calendar: 'Kalendarz wydarzeń',
    aria: (name, discipline, flipped) =>
      `${name}, ${discipline}. Naciśnij, aby ${flipped ? 'zwinąć' : 'otworzyć'} szczegóły`,
    highlights: [
      { num: '1000+', label: 'sportowców' },
      { num: '70', label: 'krajów' },
      { num: '40', label: 'dyscyplin' }
    ],
    list: [
      {
        name: 'Marco Well',
        discipline: 'Sporty motorowe',
        country: 'Austria',
        line: 'Trzy tytuły mistrza świata i najszybsze okrążenie sezonu.',
        stats: [
          { v: '3', k: 'Tytuły mistrza świata' },
          { v: '41', k: 'Zwycięstw w Grand Prix' }
        ]
      },
      {
        name: 'Mia Kovač',
        discipline: 'Skoki do wody z klifów',
        country: 'Chorwacja',
        line: '27 metrów swobodnego spadania — i czyste wejście w wodę.',
        stats: [
          { v: '27', unit: 'm', k: 'Wysokość skoku' },
          { v: '9.2', k: 'Ocena sędziów' }
        ]
      },
      {
        name: 'Toby Rain',
        discipline: 'Freeride MTB',
        country: 'Kanada',
        line: 'Pierwszy podwójny backflip w historii Red Bull Rampage.',
        stats: [
          { v: '22', unit: 'm', k: 'Największy dropp' },
          { v: '2', k: 'Tytuły Rampage' }
        ]
      },
      {
        name: 'Kai Mori',
        discipline: 'Wingsuit',
        country: 'Japonia',
        line: 'Przelot przez górski wąwóz z prędkością 250 km/h.',
        stats: [
          { v: '250', unit: 'km/h', k: 'Prędkość maks.' },
          { v: '900+', k: 'Skoków' }
        ]
      },
      {
        name: 'Erik Dahl',
        discipline: 'Snowboard',
        country: 'Norwegia',
        line: 'Złoto w big air: potrójny cork 1620°.',
        stats: [
          { v: '1620°', k: 'Obrót' },
          { v: '12', k: 'Medali Pucharu Świata' }
        ]
      },
      {
        name: 'Lina Ferri',
        discipline: 'Wspinaczka skałkowa',
        country: 'Włochy',
        line: 'Droga 8c+ solo w cztery godziny, bez asekuracji.',
        stats: [
          { v: '8c+', k: 'Trudność' },
          { v: '40', k: 'Przejść dróg' }
        ]
      }
    ]
  },

  events: {
    eyebrow: 'Kalendarz',
    title: ['Następny', 'przystanek'],
    text: 'Trasa Red Bull się nie zatrzymuje. Wybierz wydarzenie, zaznacz w kalendarzu — i bądź tam, gdzie tworzy się historia.',
    whoPerforms: 'Kto wystąpi',
    main: 'Główne wydarzenie trasy',
    buyTickets: 'Kup bilety',
    highlights: 'Skróty',
    lastYear: 'Skróty z zeszłego roku',
    started: 'Już się zaczęło',
    untilStart: 'Do startu',
    date: 'Data',
    format: 'Format',
    broadcast: 'Transmisja',
    countdown: ['dni', 'godz.', 'min', 'sek.'],
    list: [
      { discipline: 'Freeride MTB', place: 'Virgin, USA' },
      {
        discipline: 'Skoki do wody z klifów',
        place: 'Polignano a Mare, Włochy',
        about:
          'Siedmiu najlepszych skoczków wysokościowych świata skacze z 27-metrowej platformy do Adriatyku. Półtorej sekundy lotu, prędkość do 85 km/h i wejście w wodę rękami do przodu.',
        format: 'Kwalifikacje + 4 rundy finału'
      },
      {
        discipline: 'Downhill',
        place: 'Dinas Mawddwy, Walia',
        about:
          'Najtrudniejsza trasa downhillowa na świecie: 10-metrowe dropy, kamieniste road gapy i road jumpy, które pokonali nieliczni. Jeden przejazd — wszystko albo nic.',
        format: 'Trening · kwalifikacje · finał'
      },
      {
        discipline: 'Ice cross',
        place: 'Jönköping, Szwecja',
        about:
          'Czterech zawodników jednocześnie pędzi lodową trasą z trampoliną, zakrętami i 40-metrowym spadkiem. Wyścig kontaktowy z prędkością do 80 km/h.',
        format: 'Kwalifikacje czasowe · 1/8 · 1/4 · półfinały · finał'
      }
    ]
  },

  media: {
    eyebrow: 'Media',
    title: ['Zobacz,', 'jak', 'to', 'było'],
    text: 'Najgorętsze momenty trasy — przejazdy, skoki i upadki, które warto obejrzeć jeszcze raz.',
    watch: (title) => `Oglądaj: ${title}`,
    videoAlt: (title, tag) => `${title} — wideo: ${tag}`,
    more: 'Jeszcze z trasy',
    all: 'Wszystkie wideo na Red Bull TV',
    ctaTitle: 'Nie przegap ani jednego kadru',
    ctaText: 'Nowe wideo co tydzień — subskrybuj, aby widzieć je pierwszym',
    featured: {
      title: 'Rampage — przejazd zwycięzcy',
      tag: 'Freeride MTB',
      views: '4,2 mln wyświetleń'
    },
    clips: [
      { title: 'Lot nad fiordem', tag: 'Wingsuit', views: '1,1 mln' },
      { title: 'Cork 1620° w zwolnionym tempie', tag: 'Snowboard', views: '860 tys.' },
      { title: 'Skok z 27 metrów', tag: 'Skoki z klifów', views: '2,3 mln' }
    ]
  },

  footer: {
    about:
      'Skrzydła dla każdego, kto rusza do przodu. Energia do sportu, nauki i życia na pełnych obrotach.',
    sections: 'Sekcje',
    sectionsLabel: 'Sekcje strony',
    more: 'Więcej',
    moreLabel: 'Szybkie linki',
    legal: 'Koncepcja strony · To nie jest oficjalna witryna',
    top: 'Do góry'
  }
}
