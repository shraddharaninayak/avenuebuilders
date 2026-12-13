import { articles } from '../data/articles.js';
import ArticleCard from './ArticleCard.jsx';

export default function ArticleList({ limit }) {
  const list = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
  if (!list.length) {
    return (
      <div className="placeholder">
        <span className="placeholder__tag">Content to be supplied</span>
        <p style={{ margin: 0, maxWidth: '40rem' }}>Press coverage, news and company announcements will appear here. Each entry shows a thumbnail, publication, date and summary.</p>
      </div>
    );
  }
  return <div className="agrid">{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>;
}
