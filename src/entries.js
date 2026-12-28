const files = import.meta.glob('./pages/*/*.md', { eager: true })
export const entries = Object.values(files)
  .sort((a,b) => Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date))
