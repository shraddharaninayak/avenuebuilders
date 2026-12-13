import { Navigate, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Layout from './components/Layout.jsx';
const LegacyShell = lazy(() => import('./components/LegacyShell.jsx'));
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import RERAProjects from './pages/RERAProjects.jsx';
import Facts from './pages/Facts.jsx';
import Awards from './pages/Awards.jsx';
import LoanCalculator from './pages/LoanCalculator.jsx';
import Articles from './pages/Articles.jsx';
import ArticleDetails from './pages/ArticleDetails.jsx';
import Contact from './pages/Contact.jsx';
import Portfolio from './pages/Portfolio.jsx';

// The nine original brochure pages are loaded on demand: they carry large per-page CSS and are unrelated to the main site.
const Aaryana = lazy(() => import('./pages/Aaryana.jsx'));
const Aura = lazy(() => import('./pages/Aura.jsx'));
const Bliss = lazy(() => import('./pages/Bliss.jsx'));
const Classico = lazy(() => import('./pages/Classico.jsx'));
const Flora = lazy(() => import('./pages/Flora.jsx'));
const Urbania = lazy(() => import('./pages/Urbania.jsx'));
const Viraj = lazy(() => import('./pages/Viraj.jsx'));
const Commercial = lazy(() => import('./pages/Commercial.jsx'));
const Milestone = lazy(() => import('./pages/Milestone.jsx'));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="/rera-projects" element={<RERAProjects />} />
            <Route path="/facts-figures" element={<Facts />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/home-loan-calculator" element={<LoanCalculator />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<ArticleDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Route>
          <Route element={<LegacyShell />}>
            <Route path="/projects/aaryana" element={<Aaryana />} />
            <Route path="/projects/aura" element={<Aura />} />
            <Route path="/projects/bliss" element={<Bliss />} />
            <Route path="/projects/classico" element={<Classico />} />
            <Route path="/projects/flora" element={<Flora />} />
            <Route path="/projects/urbania" element={<Urbania />} />
            <Route path="/projects/viraj" element={<Viraj />} />
            <Route path="/commercial" element={<Commercial />} />
            <Route path="/milestone" element={<Milestone />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
