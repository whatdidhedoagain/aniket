import { defineConfig } from 'astro/config'
import math from 'remark-math'
import katex from 'rehype-katex'
import { Parser } from 'expr-eval-fork'

// Plot continuous functions on [-6,6] with one grid square per unit.
function plots() {
  function visit(node) {
    if (node.type === 'code' && node.lang === 'plot') {
      const expression = Parser.parse(node.value)
      const points = Array.from({length:601}, (_, i) => {
        const y = expression.evaluate({x:(i-300)/50})
        return i + ',' + (150-50*y).toFixed(2)
      })
      node.type = 'html'
      node.value = `<svg class="plot" viewBox="0 0 600 300" role="img" aria-label="Function plot">
        <path d="M0 150H600 M300 0V300" stroke="currentColor"/>
        <polyline points="${points.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="3"/>
        <text x="349" y="170" fill="currentColor">1</text>
        <text x="282" y="105" fill="currentColor">1</text></svg>`
    }
    node.children?.forEach(visit)
  }
  return visit
}
const site = new URL(process.env.SITE_URL || 'http://127.0.0.1:4321/')
const base = site.pathname

// Keep root-relative Markdown links portable on GitHub project pages.
function localLinks() {
  function visit(node) {
    for (const key of ['href','src']) {
      const url = node.properties?.[key]
      if (url?.startsWith('/') && !url.startsWith('//')) node.properties[key] = base + url.slice(1)
    }
    node.children?.forEach(visit)
  }
  return visit
}

export default defineConfig({
  site: site.href,
  base,
  markdown: { remarkPlugins:[math,plots], rehypePlugins:[katex,localLinks] }
})
