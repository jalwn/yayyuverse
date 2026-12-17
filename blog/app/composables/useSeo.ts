export const SITE_OG_IMAGE_PATH = '/og-image.png'
export const SITE_OG_IMAGE_ALT = 'Yayyuverse — A small universe of notes and days.'
export const SITE_OG_IMAGE_WIDTH = 1200
export const SITE_OG_IMAGE_HEIGHT = 630

function toAbsoluteUrl(baseUrl: string, value: string) {
  if (/^https?:\/\//i.test(value))
    return value
  return `${baseUrl}${value.startsWith('/') ? '' : '/'}${value}`
}

export function useSiteUrl() {
  const config = useRuntimeConfig()
  return computed(() => String(config.public.siteUrl || 'http://localhost:3000').replace(/\/+$/, ''))
}

export function useSiteOgImage() {
  const siteUrl = useSiteUrl()
  return computed(() => `${siteUrl.value}${SITE_OG_IMAGE_PATH}`)
}

export function useSocialMeta(input: {
  title: () => string
  description: () => string
  image?: () => string | null | undefined
  imageAlt?: () => string | undefined
  type?: 'website' | 'article' | 'profile'
}) {
  const siteUrl = useSiteUrl()
  const defaultImage = useSiteOgImage()
  const image = computed(() => {
    const candidate = input.image?.()
    return candidate ? toAbsoluteUrl(siteUrl.value, candidate) : defaultImage.value
  })
  const isDefaultImage = computed(() => image.value === defaultImage.value)
  const imageAlt = computed(() => {
    if (isDefaultImage.value)
      return SITE_OG_IMAGE_ALT
    return input.imageAlt?.() || `${input.title()} — Yayyuverse`
  })

  useSeoMeta({
    ogTitle: input.title,
    ogDescription: input.description,
    ogType: input.type || 'website',
    ogImage: image,
    ogImageAlt: imageAlt,
    ogImageType: () => isDefaultImage.value ? 'image/png' : undefined,
    ogImageWidth: () => isDefaultImage.value ? SITE_OG_IMAGE_WIDTH : undefined,
    ogImageHeight: () => isDefaultImage.value ? SITE_OG_IMAGE_HEIGHT : undefined,
    twitterCard: 'summary_large_image',
    twitterImage: image,
    twitterImageAlt: imageAlt,
  })
}
