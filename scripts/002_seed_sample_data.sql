-- Updated sample data with proper null handling for SQLite
INSERT OR IGNORE INTO categories (id, name, slug, description, created_at) VALUES
('cat1', 'Technology', 'technology', 'Latest tech news and innovations', datetime('now')),
('cat2', 'Business', 'business', 'Business and finance updates', datetime('now')),
('cat3', 'Sports', 'sports', 'Sports news and updates', datetime('now')),
('cat4', 'Health', 'health', 'Health and wellness articles', datetime('now'));

INSERT OR IGNORE INTO profiles (id, display_name, bio, created_at) VALUES
('prof1', 'Tech Reporter', 'Technology journalist with 10+ years experience', datetime('now')),
('prof2', 'Business Analyst', 'Expert in business and market analysis', datetime('now')),
('prof3', 'Sports Writer', 'Covering sports events worldwide', datetime('now'));

INSERT OR IGNORE INTO articles (id, title, slug, content, short_description, published_at, view_count, is_featured, category_id, author_id, created_at, updated_at) VALUES
('art1', 'The Future of AI Technology', 'future-ai-technology', 'Artificial Intelligence is rapidly evolving...', 'Exploring the latest developments in AI technology', datetime('now', '-1 day'), 150, 1, 'cat1', 'prof1', datetime('now', '-1 day'), datetime('now', '-1 day')),
('art2', 'Market Trends 2024', 'market-trends-2024', 'The business landscape is changing...', 'Analysis of current market trends and predictions', datetime('now', '-2 hours'), 89, 1, 'cat2', 'prof2', datetime('now', '-2 hours'), datetime('now', '-2 hours')),
('art3', 'Championship Finals Preview', 'championship-finals-preview', 'The biggest game of the season approaches...', 'Preview of the upcoming championship finals', datetime('now', '-3 hours'), 234, 0, 'cat3', 'prof3', datetime('now', '-3 hours'), datetime('now', '-3 hours')),
('art4', 'Healthy Living Tips', 'healthy-living-tips', 'Maintaining a healthy lifestyle...', 'Essential tips for a healthier lifestyle', datetime('now', '-6 hours'), 67, 0, 'cat4', 'prof1', datetime('now', '-6 hours'), datetime('now', '-6 hours'));
