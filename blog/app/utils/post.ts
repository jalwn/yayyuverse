import type { PostKind } from '~~/shared/types/blog'

export function postPath(post: { kind: PostKind, slug: string }): string {
  return post.kind === 'journal' ? `/journal/${post.slug}` : `/posts/${post.slug}`
}
