import { Link, useParams } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import { getArticle } from '../data/articles.js';

export default function ArticleDetails() {
  const { slug } = useParams();
  const a = getArticle(slug);
  usePage({ title: a ? `${a.title} | The Avenue` : 'Article not found | The Avenue', description: a?.summary || '', image: a?.thumbnail, type: 'article' });
  if (!a) return (<><PageHero title="Article not found." crumbs={[{ label: 'Articles', to: '/articles' }]} /><section className="section container"><Link className="btn" to="/articles">All articles</Link></section></>);
  return (
    <>
      <PageHero eyebrow={`${a.source} · ${new Date(a.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`} title={a.title} crumbs={[{ label: 'Articles', to: '/articles' }, { label: a.title }]} />
      <article className="section container article-body">
        {a.thumbnail && <img src={a.thumbnail} alt="" style={{ width: '100%', marginBottom: '2.5rem' }} />}
        {(a.body || [a.summary]).map((p, i) => <p key={i}>{p}</p>)}
        {a.url && <a className="link-arrow" href={a.url} target="_blank" rel="noopener noreferrer">Read the original at {a.source}</a>}
      </article>
    </>
  );
}
