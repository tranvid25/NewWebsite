-- Insert default news categories
INSERT INTO public.categories (name, slug, description) VALUES
  ('Technology', 'technology', 'Latest technology news and innovations'),
  ('Business', 'business', 'Business and economic news'),
  ('Sports', 'sports', 'Sports news and updates'),
  ('Entertainment', 'entertainment', 'Entertainment and celebrity news'),
  ('Health', 'health', 'Health and medical news'),
  ('Science', 'science', 'Scientific discoveries and research'),
  ('Politics', 'politics', 'Political news and analysis'),
  ('World', 'world', 'International news and events')
ON CONFLICT (slug) DO NOTHING;
