export default defineEventHandler(async () => {
  const about = await getAboutContent()
  if (!about)
    throw createError({ statusCode: 404, statusMessage: 'About page not found.' })
  return about
})
