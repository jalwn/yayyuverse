<script setup lang="ts">
const { data: site } = await useSite()

useHead({
  titleTemplate: (title?: string) => {
    const siteTitle = site.value?.siteTitle || 'Yayyuverse'
    return title && title !== siteTitle ? `${title} · ${siteTitle}` : siteTitle
  },
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
    >
      Skip to content
    </a>

    <SiteHeader :site="site" />

    <main id="main" class="flex-1">
      <slot />
    </main>

    <SiteFooter :site="site" />
  </div>
</template>
