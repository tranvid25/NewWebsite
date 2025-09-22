// Simple in-memory cache for frequently accessed data
class SimpleCache {
  private cache = new Map<string, { data: any; expiry: number }>()
  private defaultTTL = 5 * 60 * 1000 // 5 minutes

  set(key: string, data: any, ttl?: number): void {
    const expiry = Date.now() + (ttl || this.defaultTTL)
    this.cache.set(key, { data, expiry })
  }

  get(key: string): any | null {
    const item = this.cache.get(key)
    if (!item) return null

    if (Date.now() > item.expiry) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  delete(key: string): void {
    this.cache.delete(key)
  }

  clear(): void {
    this.cache.clear()
  }

  // Clean expired entries
  cleanup(): void {
    const now = Date.now()
    for (const [key, item] of this.cache.entries()) {
      if (now > item.expiry) {
        this.cache.delete(key)
      }
    }
  }
}

export const cache = new SimpleCache()

// Cleanup expired entries every 10 minutes
if (typeof window === "undefined") {
  setInterval(
    () => {
      cache.cleanup()
    },
    10 * 60 * 1000,
  )
}

// Cache keys
export const CACHE_KEYS = {
  CATEGORIES: "categories",
  TRENDING_ARTICLES: "trending_articles",
  CATEGORY_STATS: "category_stats",
  FEATURED_ARTICLES: "featured_articles",
} as const
