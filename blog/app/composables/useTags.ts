import type { Tag } from '~~/shared/types/blog'

export function useTags() {
  return useAsyncData<Tag[]>('tags', () => $fetch('/api/tags'), {
    default: () => [],
  })
}
