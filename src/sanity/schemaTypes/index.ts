import { type SchemaTypeDefinition } from 'sanity'
import { product } from './product'
import { category } from './category'
import { homepageBanner } from './homepageBanner'
import { testimonial } from './testimonial'
import { siteSettings } from './siteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [category, product, homepageBanner, testimonial, siteSettings],
}
