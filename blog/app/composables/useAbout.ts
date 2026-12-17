import type { AboutContent } from '~~/shared/types/blog'
import { mapAboutContent } from '~~/shared/utils/content'

export function useAbout() {
  return useAsyncData<AboutContent>('about', async () => {
    const doc = await queryCollection('about').first()
    if (!doc)
      throw createError({ statusCode: 404, statusMessage: 'About page not found' })
    return mapAboutContent(doc as Record<string, any>)
  })
}
