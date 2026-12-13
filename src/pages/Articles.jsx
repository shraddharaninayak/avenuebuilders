import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import ArticleList from '../components/ArticleList.jsx';

export default function Articles() {
  usePage({ title: 'Articles & PR | The Avenue Builders & Developers', description: 'News, press coverage and announcements from The Avenue Builders & Developers.' });
  return (<><PageHero eyebrow="Articles & PR" title="News and press." crumbs={[{ label: 'Articles' }]} /><section className="section"><div className="container"><ArticleList /></div></section></>);
}
