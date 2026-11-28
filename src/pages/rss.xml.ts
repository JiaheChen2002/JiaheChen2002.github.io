import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'

import { SITE } from '~/config'
import { withBasePath } from '~/utils/path'

interface FeedItem {
  title: string
  link: string
  pubDate: Date
  description: string
}

export async function GET() {
  const posts = (await getCollection('blog')).filter(
    (post) => !post.data.draft
  )

  const publications = await getCollection('publications')

  const postItems: FeedItem[] = posts
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((post) => ({
      title: post.data.title,
      link: withBasePath(`/blog/${post.id}/`),
      pubDate: post.data.pubDate,
      description: post.data.description,
    }))

  const publicationItems: FeedItem[] = publications
    .map((entry) => entry.data)
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
    .map((item) => ({
      title: item.title,
      link: item.link || withBasePath('/publications/'),
      pubDate: new Date(`${item.year}-01-01T00:00:00Z`),
      description: `${item.authors.join(', ')} — ${item.venue}${
        item.ccf !== 'N/A' ? ` (CCF-${item.ccf})` : ''
      }`,
    }))

  const items = [...postItems, ...publicationItems].sort(
    (a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()
  )

  return rss({
    title: `${SITE.title} — Blog & Publications`,
    description: SITE.description,
    site: SITE.website,
    customData: `
      <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
      <image>
        <title>${SITE.title}</title>
        <url>${SITE.website}icon-512.png</url>
        <link>${SITE.website}</link>
      </image>`,
    items,
    stylesheet: withBasePath('/rss-styles.xsl'),
  })
}
