-- Materialized view for category statistics (refreshed periodically)
CREATE MATERIALIZED VIEW IF NOT EXISTS public.category_stats AS
SELECT 
  c.id,
  c.name,
  c.slug,
  c.description,
  COUNT(a.id) as article_count,
  MAX(a.published_at) as latest_article_date,
  SUM(a.view_count) as total_views
FROM public.categories c
LEFT JOIN public.articles a ON c.id = a.category_id AND a.is_published = true
GROUP BY c.id, c.name, c.slug, c.description;

-- Index on materialized view
CREATE UNIQUE INDEX IF NOT EXISTS idx_category_stats_id ON public.category_stats(id);
CREATE INDEX IF NOT EXISTS idx_category_stats_article_count ON public.category_stats(article_count DESC);

-- Materialized view for trending articles (last 7 days)
CREATE MATERIALIZED VIEW IF NOT EXISTS public.trending_articles AS
SELECT 
  a.*,
  c.name as category_name,
  c.slug as category_slug,
  p.display_name as author_name,
  (a.view_count * 0.7 + EXTRACT(EPOCH FROM (NOW() - a.published_at)) / 3600 * 0.3) as trending_score
FROM public.articles a
JOIN public.categories c ON a.category_id = c.id
JOIN public.profiles p ON a.author_id = p.id
WHERE a.is_published = true 
  AND a.published_at > NOW() - INTERVAL '7 days'
ORDER BY trending_score DESC;

-- Index on trending articles
CREATE INDEX IF NOT EXISTS idx_trending_articles_score ON public.trending_articles(trending_score DESC);

-- Function to refresh materialized views
CREATE OR REPLACE FUNCTION refresh_materialized_views()
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY public.category_stats;
  REFRESH MATERIALIZED VIEW CONCURRENTLY public.trending_articles;
END;
$$;
