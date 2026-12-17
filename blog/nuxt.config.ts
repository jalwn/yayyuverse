import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],
  modules: ['@nuxt/content', '@nuxtjs/color-mode', 'shadcn-nuxt', '@nuxthub/core', 'nuxt-studio'],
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
  hooks: {
    'components:extend'(components) {
      for (const component of components) {
        if (component.pascalName.startsWith('Prose'))
          component.global = false
      }
    },
    'vite:extendConfig'(config) {
      const mutableConfig = config as {
        css?: { devSourcemap?: boolean }
        dev?: { sourcemap?: boolean | { css?: boolean } }
      }
      const cssDevSourcemap = mutableConfig.css?.devSourcemap
      if (cssDevSourcemap === undefined)
        return
      delete mutableConfig.css!.devSourcemap
      const currentSourcemap = mutableConfig.dev?.sourcemap
      mutableConfig.dev = {
        ...mutableConfig.dev,
        sourcemap: {
          ...(typeof currentSourcemap === 'object' ? currentSourcemap : {}),
          css: cssDevSourcemap,
        },
      }
    },
  },
  content: {
    experimental: {
      sqliteConnector: 'better-sqlite3',
    },
  },
  hub: {
    blob: true,
  },
  studio: {
    media: {
      external: true,
    },
    repository: {
      provider: 'github',
      owner: 'jalwn',
      repo: 'yayyuverse',
      branch: 'main',
      rootDir: 'blog',
      private: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      chunkSizeWarningLimit: 1000,
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      mdc: {
        components: {
          prose: false,
        },
      },
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
      title: 'Yayyuverse',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'A small universe of notes and days — notes, journals, and whatever Yayyu is currently curious about.' },
      ],
    },
  },
})
