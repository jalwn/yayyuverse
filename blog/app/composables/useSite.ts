import type { SiteSettings } from '~~/shared/types/blog'
import { mapSiteSettings } from '~~/shared/utils/content'

export function useSite() {
  return useAsyncData<SiteSettings>('site-settings', async () => {
    const doc = await queryCollection('site').first()
    return mapSiteSettings(doc as Record<string, any> | null)
  }, {
    default: () => ({
      siteTitle: 'Yayyuverse',
      tagline: 'A small universe of notes and days.',
      homeIntro: "I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.",
      footerNote: '© 2026 Yayyuverse. All rights reserved.',
    }),
  })
}
