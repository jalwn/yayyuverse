import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],
  modules: ['@nuxtjs/color-mode', 'shadcn-nuxt'],
  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
    storageKey: 'yayyu-theme',
    dataValue: 'theme',
  },
  shadcn: {
    prefix: '',
    componentDir: '@/components/ui',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    cmsUrl: process.env.NUXT_CMS_URL || 'http://localhost:5050',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      cmsUrl: process.env.NUXT_PUBLIC_CMS_URL || process.env.NUXT_CMS_URL || 'http://localhost:5050',
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
      title: 'Yayyuverse',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'A small universe of notes and days — notes, journals, and whatever Yayyu is currently curious about.' },
      ],
    },
  },
})
