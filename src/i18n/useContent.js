import { useMemo } from 'react'

import {
  athleteBase,
  benefitsBase,
  eventsBase,
  flavorsBase,
  heroStatsBase,
  mediaClipsBase,
  mediaFeaturedBase,
  siteNavBase
} from '@/data/data'
import { useI18n } from './I18nContext'

const merge = (base, texts) => base.map((item, i) => ({ ...item, ...texts[i] }))

export function useContent() {
  const { t } = useI18n()

  return useMemo(
    () => ({
      siteNav: siteNavBase.map((n, i) => ({ ...n, label: t.nav[i] })),
      footerMore: [
        { href: '#drinks' },
        { href: '#events' },
        { href: '#athletes' },
        { href: '#media' }
      ].map((l, i) => ({ ...l, label: t.footerMore[i] })),
      heroStats: merge(heroStatsBase, t.hero.stats),
      benefitsItems: merge(benefitsBase, t.benefits.items),
      flavors: merge(flavorsBase, t.drinks.flavors),
      athletes: merge(athleteBase, t.athletes.list),
      events: merge(eventsBase, t.events.list),
      mediaFeatured: { ...mediaFeaturedBase, ...t.media.featured },
      mediaClips: merge(mediaClipsBase, t.media.clips)
    }),
    [t]
  )
}
