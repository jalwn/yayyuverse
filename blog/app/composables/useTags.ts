import type { Tag } from '~~/shared/types/blog'
import { mapContentToPost, slugifyTag } from '~~/shared/utils/content'

export function useTags() {
  return useAsyncData<Tag[]>('tags', async () => {
    const docs = await queryCollection('posts').all()
    const posts = docs.map(doc => mapContentToPost(doc as Record<string, any>))
    const tags = new Map<string, Tag>()
    for (const post of posts) {
      for (const tag of post.tags) {
        if (!tags.has(tag.slug)) {
          tags.set(tag.slug, { id: tag.slug, name: tag.name, slug: slugifyTag(tag.name) })
        }
      }
    }
    return [...tags.values()]
  }, {
    default: () => [],
  })
}
