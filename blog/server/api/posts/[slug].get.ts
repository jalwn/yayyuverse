export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug)
    throw createError({ statusCode: 400, statusMessage: 'Missing post slug.' })

  const result = await getPostBySlug(slug)
  if (!result)
    throw createError({ statusCode: 404, statusMessage: 'Post not found.' })

  return result
})
