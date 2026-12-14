import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Header, Footer } from './components/Layout';
import { getProject } from './content/projects';
import Home from './pages/Home';
import Work from './pages/Work';
import CaseStudy from './pages/CaseStudy';
import { About, Contact, NotFound } from './pages/Other';
import IntegrationLab from './pages/IntegrationLab';

/* Hash routing with plain names (#work, #work-ggu-edvisor-ai) so the site
   works on any static host and inside sandboxed previews. */
function useRoute() {
  const read = () => decodeURIComponent(window.location.hash.replace(/^#\/?/, ''));
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function resolve(route: string) {
  if (route === '') return { title: '', el: <Home /> };
  if (route === 'work') return { title: 'Work', el: <Work /> };
  if (route.startsWith('work-')) {
    const p = getProject(route.slice(5));
    if (p) return { title: p.org, el: <CaseStudy project={p} /> };
  }
  // The Product Lab was folded into Work; the Global Pathways demo now lives on the homepage.
  if (route === 'lab') return { title: 'Work', el: <Work /> };
  if (route === 'lab-global-pathways' || route.startsWith('lab-global-pathways/') || route.startsWith('lab-global-pathways?')) return { title: '', el: <Home /> };
  if (route === 'lab-integration') return { title: 'Certification rollout: integration and AI agent', el: <IntegrationLab /> };
  if (route === 'about') return { title: 'About', el: <About /> };
  // The Resume page was merged into About; old links still work.
  if (route === 'resume') return { title: 'About', el: <About /> };
  if (route === 'connect' || route === 'contact') return { title: 'Connect', el: <Contact /> };
  return { title: 'Not found', el: <NotFound /> };
}

function App() {
  const route = useRoute();
  const { title, el } = resolve(route);
  const [first, setFirst] = useState(true);

  useEffect(() => {
    document.title = title ? `${title}, Maheen Hassan` : 'Maheen Hassan, Product Manager';
    // #lab-global-pathways (old Product Lab links and "Try the demo") opens the demo on the homepage.
    if (route === 'lab-global-pathways') {
      setTimeout(() => document.getElementById('demo')?.scrollIntoView({ block: 'start' }), 50);
      if (first) setFirst(false);
      return;
    }
    if (first) return setFirst(false);
    // Pages inside the Global Pathways prototype manage their own scroll and focus.
    if (route.startsWith('lab-global-pathways')) return;
    window.scrollTo(0, 0);
    // Move focus to the new page's heading for keyboard and screen reader users.
    requestAnimationFrame(() => document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }));
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>('main h1')?.focus(); }} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ledger focus:px-3 focus:py-2 focus:text-night">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main" key={route === '' || route.startsWith('lab-global-pathways') ? 'home' : route} className="flex-1">{el}</main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
