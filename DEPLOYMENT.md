# Deployment Guide

## Production Deployment Checklist

### Pre-Deployment
- [ ] All environment variables configured
- [ ] Database migrations executed
- [ ] Performance optimizations applied
- [ ] Security policies tested
- [ ] Cache configuration optimized

### Vercel Deployment
1. Connect GitHub repository to Vercel
2. Configure environment variables
3. Deploy with automatic builds on push

### Database Maintenance
- Set up periodic materialized view refresh
- Monitor query performance
- Implement backup strategy

### Post-Deployment
- [ ] Test all user flows
- [ ] Verify search functionality
- [ ] Check performance metrics
- [ ] Monitor error rates
- [ ] Set up alerting

## Environment Variables Reference

\`\`\`env
# Required
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Optional
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=
\`\`\`

## Performance Monitoring

### Database Queries
\`\`\`sql
-- Monitor slow queries
SELECT query, mean_time, calls 
FROM pg_stat_statements 
ORDER BY mean_time DESC 
LIMIT 10;

-- Check index usage
SELECT schemaname, tablename, attname, n_distinct, correlation 
FROM pg_stats 
WHERE tablename IN ('articles', 'categories', 'profiles');
\`\`\`

### Application Metrics
- Core Web Vitals in browser console
- Cache hit rates via application logs
- Error tracking via Vercel Analytics
