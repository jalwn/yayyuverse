import type { PostDetail, PostSummary } from '~~/shared/types/blog'
import { mapContentToPost, sortPostsByDate, toPostSummary } from '~~/shared/utils/content'

export function usePost(slug: string | Ref<string>) {
  const key = computed(() => `post-${unref(slug)}`)
  return useAsyncData<{ post: PostDetail, related: PostSummary[] } | null>(
    key,
    async () => {
      const docs = await queryCollection('posts').all()
      const posts = sortPostsByDate(docs.map(doc => mapContentToPost(doc as Record<string, any>)))
      const post = posts.find(item => item.slug === unref(slug))
      if (!post)
        return null

      const sameKind = posts.filter(item => item.id !== post.id && item.kind === post.kind)
      const tagMatches = sameKind.filter(item => item.tags.some(tag => post.tags.some(postTag => postTag.id === tag.id)))
      const related = [
        ...tagMatches,
        ...sameKind.filter(item => !tagMatches.some(match => match.id === item.id)),
      ].slice(0, 3).map(toPostSummary)

      return { post, related }
    },
  )
}
