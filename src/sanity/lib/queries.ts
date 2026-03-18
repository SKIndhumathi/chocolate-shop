import { groq } from 'next-sanity'

export const getFeaturedProductsQuery = groq`
  *[_type == "product" && featured == true][0...4] {
    _id,
    name,
    slug,
    price,
    image,
    "category": category->{name}
  }
`

export const getHomepageBannerQuery = groq`
  *[_type == "homepageBanner"][0] {
    title,
    subtitle,
    buttonText,
    buttonLink,
    bannerImage
  }
`

export const getCategoriesQuery = groq`
  *[_type == "category"][0...4] {
    _id,
    name,
    slug,
    image
  }
`

export const getTestimonialsQuery = groq`
  *[_type == "testimonial"][0...3] {
    _id,
    customerName,
    review,
    rating
  }
`

export const getAllProductsQuery = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id,
    name,
    slug,
    price,
    image,
    "category": category->{name}
  }
`

export const getProductBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    price,
    shortDescription,
    fullDescription,
    image,
    "category": category->{name},
    featured,
    inStock
  }
`
