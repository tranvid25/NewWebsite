# API Documentation

## Authentication Endpoints

### POST /auth/login
Login with email and password.

**Request Body:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "password123"
}
\`\`\`

### POST /auth/register
Register new user account.

**Request Body:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "password123",
  "display_name": "John Doe",
  "is_publisher": false
}
\`\`\`

## Search API

### GET /api/search/suggestions
Get search suggestions for autocomplete.

**Query Parameters:**
- `q` (string): Search query (minimum 2 characters)

**Response:**
\`\`\`json
[
  {
    "type": "article",
    "text": "Breaking News: Technology Update"
  },
  {
    "type": "category", 
    "text": "Technology"
  }
]
\`\`\`

## Database Functions

### increment_view_counts(article_ids)
Batch increment view counts for multiple articles.

### get_recommended_articles(current_article_id, category_id, limit_count)
Get recommended articles based on category and popularity.

### refresh_materialized_views()
Refresh all materialized views for updated statistics.

### cleanup_old_data()
Archive old articles and refresh cached data.
