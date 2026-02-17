import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

// Create Sanity client
export const client = createClient({
    projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'your_project_id',
    dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
    apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
    useCdn: true, // Use CDN for faster response times
})

// Image URL builder
const builder = imageUrlBuilder(client)

export function urlFor(source) {
    return builder.image(source)
}

// Helper functions to fetch data
export async function getArticles() {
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
        "imageUrl": mainImage.asset->url
      }
    `)
        return articles
    } catch (error) {
        console.error('Error fetching articles:', error)
        return []
    }
}

export async function getOlympiads() {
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
        deadline,
        "imageUrl": image.asset->url
      }
    `)
        return olympiads
    } catch (error) {
        console.error('Error fetching olympiads:', error)
        return []
    }
}

export async function getFeaturedArticles(limit = 3) {
    try {
        const articles = await client.fetch(`
      *[_type == "article" && featured == true] | order(publishedAt desc) [0...${limit}] {
        _id,
        title,
        slug,
        excerpt,
        publishedAt,
        author,
        "imageUrl": mainImage.asset->url
      }
    `)
        return articles
    } catch (error) {
        console.error('Error fetching featured articles:', error)
        return []
    }
}

export async function getUpcomingOlympiads(limit = 3) {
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
        deadline,
        "imageUrl": image.asset->url
      }
    `)
        return olympiads
    } catch (error) {
        console.error('Error fetching upcoming olympiads:', error)
        return []
    }
}
