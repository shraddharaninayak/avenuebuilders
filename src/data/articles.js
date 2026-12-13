// No articles, press coverage or news exist in the current site. Add entries here (or replace this module with a CMS
// fetch of the same shape). `slug` drives /articles/:slug.
// { slug, title, source, date: 'YYYY-MM-DD', summary, thumbnail: '/assets/...', body: ['paragraph', ...], url: 'external link (optional)' }
export const articles = [];
export const getArticle = (slug) => articles.find((a) => a.slug === slug);
