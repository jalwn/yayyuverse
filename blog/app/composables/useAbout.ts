import type { AboutContent } from '~~/shared/types/blog'

export function useAbout() {
  return useAsyncData<AboutContent>('about', () => $fetch('/api/about'))
}
