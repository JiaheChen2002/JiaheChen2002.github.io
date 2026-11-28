import { glob, file } from 'astro/loaders'
import { defineCollection } from 'astro:content'

import { pageSchema, projectSchema, publicationSchema } from '~/schema'

const pages = defineCollection({
  loader: glob({ base: './src/pages', pattern: '**/*.mdx' }),
  schema: pageSchema,
})

const home = defineCollection({
  loader: glob({ base: './src/content/home', pattern: 'index.{md,mdx}' }),
})

const projects = defineCollection({
  loader: file('./src/content/projects/data.json'),
  schema: projectSchema,
})

const publications = defineCollection({
  loader: file('./src/content/publications/data.json'),
  schema: publicationSchema,
})

export const collections = {
  pages,
  home,
  projects,
  publications,
}
