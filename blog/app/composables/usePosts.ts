import type { PostSummary } from '~~/shared/types/blog'
import { mapContentToPost, sortPostsByDate, toPostSummary } from '~~/shared/utils/content'

export function usePosts() {
  return useAsyncData<PostSummary[]>('posts', async () => {
    const docs = await queryCollection('posts').all()
    return sortPostsByDate(docs.map(doc => mapContentToPost(doc as Record<string, any>))).map(toPostSummary)
  }, {
    default: () => [],
  })
}
