import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { primaryNav } from '../data/navigation.js';
import { company } from '../data/company.js';

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const cls = ({ isActive }) => `av-nav__link ${isActive ? 'is-active' : ''}`;
  return (
    <header className={`av-nav ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container av-nav__bar">
        <Link to="/" className="av-nav__logo" aria-label={`${company.name}, home`}><img src={company.logoLight} alt="" width="96" height="40" /></Link>
        <nav aria-label="Primary">
          <ul className="av-nav__list">
            {primaryNav.map((item) => (
              <li key={item.to} className="av-nav__item">
                <NavLink to={item.to} className={cls} end={!item.children}>{item.label}{item.children && <span aria-hidden="true">▾</span>}</NavLink>
                {item.children && <ul className="av-nav__sub">{item.children.map((c) => <li key={c.to}><Link to={c.to}>{c.label}</Link></li>)}</ul>}
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/contact" className="btn av-nav__cta">Enquire</Link>
        <button type="button" className="av-nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="av-drawer" onClick={() => setOpen((o) => !o)}><span /><span /></button>
      </div>
      <nav id="av-drawer" className={`av-drawer ${open ? 'is-open' : ''}`} aria-label="Mobile">
        <ul>
          <li><Link to="/">Home</Link></li>
          {primaryNav.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>{item.label}</Link>
              {item.children && <ul className="sub">{item.children.map((c) => <li key={c.to}><Link to={c.to}>{c.label}</Link></li>)}</ul>}
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn">Enquire now</Link>
      </nav>
    </header>
  );
}
