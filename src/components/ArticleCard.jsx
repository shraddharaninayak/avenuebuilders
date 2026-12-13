import { Link } from 'react-router-dom';

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function ArticleCard({ article: a }) {
  const external = !a.body && a.url;
  const link = external
    ? <a className="link-arrow" href={a.url} target="_blank" rel="noopener noreferrer">Read more</a>
    : <Link className="link-arrow" to={`/articles/${a.slug}`}>Read more</Link>;
  return (
    <article className="acard">
      {a.thumbnail && <Link to={`/articles/${a.slug}`} className="acard__media"><img src={a.thumbnail} alt="" loading="lazy" decoding="async" /></Link>}
      <div className="acard__meta">{a.source} · <time dateTime={a.date}>{fmt(a.date)}</time></div>
      <h3>{external ? <a href={a.url} target="_blank" rel="noopener noreferrer">{a.title}</a> : <Link to={`/articles/${a.slug}`}>{a.title}</Link>}</h3>
      <p className="muted">{a.summary}</p>
      {link}
    </article>
  );
}
