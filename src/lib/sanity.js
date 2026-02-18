import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { mockArticles } from '../data/mockArticles'
import { mockOlympiads } from '../data/mockOlympiads'

// Set to true to use mock data, false to use Sanity CMS
const USE_MOCK_DATA = true

// Create Sanity client
export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'your_project_id',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
})

// Image URL builder
const builder = imageUrlBuilder(client)

export function urlFor(source) {
  // For mock data, return the URL directly
  if (USE_MOCK_DATA && source?.asset?.url) {
    return { url: () => source.asset.url }
  }
  return builder.image(source)
}

// Helper function to simulate async behavior
const asyncMock = (data) => Promise.resolve(data)

// Helper functions to fetch data
export async function getArticles() {
  if (USE_MOCK_DATA) {
    return asyncMock(mockArticles)
  }

  try {
    const articles = await client.fetch(`
      *[_type == "article"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        excerpt,
        publishedAt,
        author,
        category,
        mainImage,
        featured
      }
    `)
    return articles
  } catch (error) {
    console.error('Error fetching articles:', error)
    return []
  }
}

export async function getOlympiads() {
  if (USE_MOCK_DATA) {
    return asyncMock(mockOlympiads)
  }

  try {
    const olympiads = await client.fetch(`
      *[_type == "olympiad"] | order(date asc) {
        _id,
        name,
        slug,
        description,
        date,
        category,
        registrationLink,
        registrationDeadline,
        image
      }
    `)
    return olympiads
  } catch (error) {
    console.error('Error fetching olympiads:', error)
    return []
  }
}

export async function getFeaturedArticles(limit = 3) {
  if (USE_MOCK_DATA) {
    return asyncMock(mockArticles.filter(article => article.featured).slice(0, limit))
  }

  try {
    const articles = await client.fetch(`
      *[_type == "article" && featured == true] | order(publishedAt desc) [0...${limit}] {
        _id,
        title,
        slug,
        excerpt,
        publishedAt,
        author,
        mainImage
      }
    `)
    return articles
  } catch (error) {
    console.error('Error fetching featured articles:', error)
    return []
  }
}

export async function getUpcomingOlympiads(limit = 3) {
  if (USE_MOCK_DATA) {
    const today = new Date().toISOString().split('T')[0]
    const upcoming = mockOlympiads
      .filter(olympiad => olympiad.date >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, limit)
    return asyncMock(upcoming)
  }

  try {
    const today = new Date().toISOString()
    const olympiads = await client.fetch(`
      *[_type == "olympiad" && date >= "${today}"] | order(date asc) [0...${limit}] {
        _id,
        name,
        slug,
        description,
        date,
        category,
        registrationLink,
        registrationDeadline,
        image
      }
    `)
    return olympiads
  } catch (error) {
    console.error('Error fetching upcoming olympiads:', error)
    return []
  }
}
