import {
  Atom,
  Bike,
  Gauge,
  Mountain,
  MountainSnow,
  Package,
  Snowflake,
  Sparkles,
  Waves,
  Wind,
  Zap
} from 'lucide-react'

import { unsplashPhoto } from '@/utils/images'
import {
  InstagramGlyph,
  TiktokGlyph,
  YoutubeGlyph
} from '@/components/ui/SocialGlyphs'

export const siteNavBase = [
  { href: '#home' },
  { href: '#drinks' },
  { href: '#athletes' },
  { href: '#events' },
  { href: '#media' }
]

export const footerSocials = [
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@redbull',
    Icon: YoutubeGlyph
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/redbull/',
    Icon: InstagramGlyph
  }
]

export const heroStatsBase = [{ Icon: Zap }, { Icon: Atom }, { Icon: Package }]

export const benefitsBase = [
  { Icon: Zap },
  { Icon: Atom },
  { Icon: Sparkles },
  { Icon: MountainSnow }
]

export const flavorsBase = [
  { name: 'Original', color: '#12276b', glow: '#3b5bd9', sugarfree: false },
  { name: 'Sugarfree', color: '#0f4c81', glow: '#38bdf8', sugarfree: true },
  { name: 'Tropical', color: '#c98a00', glow: '#fbbf24', sugarfree: false },
  { name: 'Watermelon', color: '#b11235', glow: '#fb7185', sugarfree: false },
  { name: 'Blueberry', color: '#4338ca', glow: '#818cf8', sugarfree: false },
  { name: 'Peach', color: '#d94f6b', glow: '#fda4af', sugarfree: true }
]

export const athleteBase = [
  {
    flag: '🇦🇹',
    color: '#3b5bd9',
    Icon: Gauge,
    photo: unsplashPhoto('photo-1552255472-3330e5928013')
  },
  {
    flag: '🇭🇷',
    color: '#38bdf8',
    Icon: Waves,
    photo: unsplashPhoto('photo-1600965962361-9035dbfd1c50')
  },
  {
    flag: '🇨🇦',
    color: '#E60028',
    Icon: Bike,
    photo: unsplashPhoto('photo-1533107862482-0e6974b06ec4')
  },
  {
    flag: '🇯🇵',
    color: '#FFC900',
    Icon: Wind,
    photo: unsplashPhoto('photo-1659221876406-31a3746f41b9')
  },
  {
    flag: '🇳🇴',
    color: '#7dd3fc',
    Icon: Snowflake,
    photo: unsplashPhoto('photo-1516351950028-b976f7373d70')
  },
  {
    flag: '🇮🇹',
    color: '#fb923c',
    Icon: Mountain,
    photo: unsplashPhoto('photo-1520156557489-31c63271fcd4')
  }
]

export const eventsBase = [
  {
    name: 'Red Bull Rampage',
    flag: '🇺🇸',
    date: '2027-01-09T10:00:00-07:00',
    color: '#E60028',
    photo: unsplashPhoto('photo-1754547035807-b2fbddd04e09', {
      w: 1200,
      h: 760,
      crop: 'entropy'
    })
  },
  {
    name: 'Red Bull Cliff Diving',
    flag: '🇮🇹',
    date: '2027-01-26T15:00:00+01:00',
    color: '#38bdf8',
    broadcast: 'Red Bull TV · 15:00 CET'
  },
  {
    name: 'Red Bull Hardline',
    flag: '🇬🇧',
    date: '2027-02-16T13:00:00+00:00',
    color: '#3b5bd9',
    broadcast: 'Red Bull TV · 13:00 GMT'
  },
  {
    name: 'Red Bull Crashed Ice',
    flag: '🇸🇪',
    date: '2027-03-12T19:00:00+01:00',
    color: '#7dd3fc',
    broadcast: 'Red Bull TV · 19:00 CET'
  }
]

export const mediaFeaturedBase = {
  href: 'https://www.youtube.com/watch?v=fVYbmBS8ws4',
  duration: '12:04',
  color: '#E60028',
  photo: unsplashPhoto('photo-1533107862482-0e6974b06ec4', {
    w: 1280,
    h: 720,
    crop: 'entropy'
  })
}

export const mediaClipsBase = [
  {
    href: 'https://www.youtube.com/watch?v=ZjcPLugZ_vc',
    duration: '3:41',
    color: '#FFC900',
    photo: unsplashPhoto('photo-1659221876406-31a3746f41b9', {
      w: 480,
      h: 270,
      crop: 'entropy'
    })
  },
  {
    href: 'https://www.youtube.com/watch?v=gW6LO-uKFqg',
    duration: '2:15',
    color: '#7dd3fc',
    photo: unsplashPhoto('photo-1516351950028-b976f7373d70', {
      w: 480,
      h: 270,
      crop: 'entropy'
    })
  },
  {
    href: 'https://www.youtube.com/watch?v=ol1fT7mNSiY',
    duration: '1:58',
    color: '#38bdf8',
    photo: unsplashPhoto('photo-1600965962361-9035dbfd1c50', {
      w: 480,
      h: 270,
      crop: 'entropy'
    })
  }
]

export const mediaSocials = [
  {
    handle: '@redbull',
    href: 'https://www.youtube.com/@redbull',
    Icon: YoutubeGlyph
  },
  {
    handle: '@redbull',
    href: 'https://www.instagram.com/redbull/',
    Icon: InstagramGlyph
  }
]
