import type { PostDetail, PostSummary } from '~~/shared/types/blog'

export function usePost(slug: string | Ref<string>) {
  const key = computed(() => `post-${unref(slug)}`)
  return useAsyncData<{ post: PostDetail, related: PostSummary[] }>(
    key,
    () => $fetch(`/api/posts/${unref(slug)}`),
  )
}
