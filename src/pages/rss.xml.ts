import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'

import { SITE } from '~/config'
import { withBasePath } from '~/utils/path'

export async function GET() {
  const publications = await getCollection('publications')

  const items = publications
    .map((entry) => entry.data)
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
    .map((item) => ({
      title: item.title,
      link: item.link || withBasePath('/publications/'),
      pubDate: new Date(`${item.year}-01-01T00:00:00Z`),
      description: `${item.authors.join(', ')} — ${item.venue}${
        item.ccf !== 'N/A' ? ` (CCF-${item.ccf})` : ''
      }`,
      author: SITE.author,
    }))

  return rss({
    title: `${SITE.title} — Publications`,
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
