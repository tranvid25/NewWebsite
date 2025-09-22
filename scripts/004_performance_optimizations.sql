-- Additional indexes for performance optimization
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_published_category 
ON public.articles(category_id, published_at DESC) 
WHERE is_published = true;

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_author_published 
ON public.articles(author_id, published_at DESC) 
WHERE is_published = true;

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_view_count 
ON public.articles(view_count DESC) 
WHERE is_published = true;

-- Composite index for search with category filter
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_search_category 
ON public.articles USING gin(to_tsvector('english', title || ' ' || short_description || ' ' || content), category_id) 
WHERE is_published = true;

-- Index for trending articles (high view count, recent)
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_trending 
ON public.articles(published_at DESC, view_count DESC) 
WHERE is_published = true AND published_at > NOW() - INTERVAL '7 days';

-- Partial index for draft articles (publishers only need to see their drafts)
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_drafts 
ON public.articles(author_id, updated_at DESC) 
WHERE is_published = false;

-- Index for sitemap generation
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_articles_sitemap 
ON public.articles(updated_at DESC) 
WHERE is_published = true;

-- Update statistics for better query planning
ANALYZE public.articles;
ANALYZE public.categories;
ANALYZE public.profiles;
