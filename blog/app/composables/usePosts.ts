import type { PostSummary } from '~~/shared/types/blog'

export function usePosts() {
  return useAsyncData<PostSummary[]>('posts', () => $fetch('/api/posts'), {
    default: () => [],
  })
}
