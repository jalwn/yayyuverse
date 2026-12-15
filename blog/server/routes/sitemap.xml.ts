function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl || 'http://localhost:3000').replace(/\/$/, '')

  const [posts, tags] = await Promise.all([getPosts(), getTags()])

  const essays = posts.filter(post => post.kind === 'essay')
  const journals = posts.filter(post => post.kind === 'journal')
  const urls = [
    { loc: `${siteUrl}/`, lastmod: posts[0]?.publishedDate },
    { loc: `${siteUrl}/posts`, lastmod: essays[0]?.publishedDate },
    { loc: `${siteUrl}/journal`, lastmod: journals[0]?.publishedDate },
    { loc: `${siteUrl}/about` },
    ...essays.map(post => ({ loc: `${siteUrl}/posts/${post.slug}`, lastmod: post.publishedDate })),
    ...journals.map(post => ({ loc: `${siteUrl}/journal/${post.slug}`, lastmod: post.publishedDate })),
    ...tags.map(tag => ({ loc: `${siteUrl}/tags/${tag.slug}` })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${escapeXml(url.loc)}</loc>${url.lastmod ? `\n    <lastmod>${new Date(url.lastmod).toISOString()}</lastmod>` : ''}
  </url>`).join('\n')}
</urlset>`

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return xml
})
