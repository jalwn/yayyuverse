import type { SiteSettings } from '~~/shared/types/blog'

export function useSite() {
  return useAsyncData<SiteSettings>('site-settings', () => $fetch('/api/site'), {
    default: () => ({
      siteTitle: 'Yayyuverse',
      tagline: 'A small universe of notes and days.',
      homeIntro: "I'm Yayyu. This is my little corner of the internet for notes, journals, and whatever I'm currently curious about.",
      footerNote: '© 2026 Yayyuverse. All rights reserved.',
    }),
  })
}
