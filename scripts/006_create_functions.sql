-- Function to increment view counts in batch
CREATE OR REPLACE FUNCTION increment_view_counts(article_ids UUID[])
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.articles 
  SET view_count = view_count + 1,
      updated_at = NOW()
  WHERE id = ANY(article_ids) AND is_published = true;
END;
$$;

-- Function to get article recommendations based on category and views
CREATE OR REPLACE FUNCTION get_recommended_articles(
  current_article_id UUID,
  category_id UUID,
  limit_count INTEGER DEFAULT 5
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  slug TEXT,
  short_description TEXT,
  published_at TIMESTAMPTZ,
  view_count INTEGER,
  category_name TEXT,
  category_slug TEXT,
  author_name TEXT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    a.id,
    a.title,
    a.slug,
    a.short_description,
    a.published_at,
    a.view_count,
    c.name as category_name,
    c.slug as category_slug,
    p.display_name as author_name
  FROM public.articles a
  JOIN public.categories c ON a.category_id = c.id
  JOIN public.profiles p ON a.author_id = p.id
  WHERE a.is_published = true 
    AND a.id != current_article_id
    AND a.category_id = get_recommended_articles.category_id
  ORDER BY a.view_count DESC, a.published_at DESC
  LIMIT limit_count;
END;
$$;

-- Function to clean up old data (for maintenance)
CREATE OR REPLACE FUNCTION cleanup_old_data()
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  -- Archive articles older than 2 years that have low view counts
  -- This is just an example - adjust based on your retention policy
  UPDATE public.articles 
  SET is_published = false
  WHERE published_at < NOW() - INTERVAL '2 years'
    AND view_count < 10
    AND is_published = true;
    
  -- Refresh materialized views
  PERFORM refresh_materialized_views();
END;
$$;
