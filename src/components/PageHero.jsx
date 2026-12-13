import { Link } from 'react-router-dom';

export default function PageHero({ eyebrow, title, lead, image, crumbs = [] }) {
  return (
    <section className="page-hero on-dark">
      {image && <div className="page-hero__bg"><img src={image} alt="" fetchpriority="high" decoding="async" /></div>}
      <div className="container">
        <ol className="breadcrumb"><li><Link to="/">Home</Link></li>{crumbs.map((c) => <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</li>)}</ol>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
