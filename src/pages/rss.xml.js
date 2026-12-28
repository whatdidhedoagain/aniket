import { entries } from '../entries.js'

function escape(text) {
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}

export function GET({site}) {
  const items = entries.map(({url,frontmatter}) => {
    const link = new URL(url+'/',site)
    return `<item>
      <title>${escape(frontmatter.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${escape(frontmatter.summary)}</description>
    </item>`
  })
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>aniket</title><link>${site}</link>
      <description>Projects, notes and experiments</description>
      ${items.join('\n')}
    </channel></rss>`, {headers:{'Content-Type':'application/rss+xml'}})
}
