import React, { Suspense, lazy, useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import BookShowcase from './sections/BookShowcase';
import Press from './sections/Press';
import Contact from './sections/Contact';
import Footer from './components/Footer';

const Background3D = lazy(() => import('./components/Background3D'));
const Links = lazy(() => import('./pages/Links'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const BookDetailPage = lazy(() => import('./pages/BookDetailPage'));
const MusicPage = lazy(() => import('./pages/MusicPage'));

const App = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    // popstate = our navigate() SPA calls -> scroll to top on route change (unless navigating with a hash)
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
      if (!window.location.hash) {
        if (window.lenis) {
          window.lenis.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    };

    // hashchange = same-page anchor clicks (#about, #contact) -> only update state, NO scroll reset
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return undefined;
    }

    const hashTarget = window.location.hash;
    const timerId = window.setTimeout(() => {
      const id = hashTarget.startsWith('#') ? hashTarget.slice(1) : hashTarget;
      const el = id ? document.getElementById(id) : null;
      if (el) {
        if (window.lenis) {
          window.lenis.scrollTo(el, { offset: -60, duration: 1.2 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 100);

    return () => window.clearTimeout(timerId);
  }, [currentPath]);

  const normalizedPath = currentPath.toLowerCase();

  const isLinksPage =
    normalizedPath === '/links' ||
    normalizedPath === '/links/' ||
    currentHash.toLowerCase() === '#links';

  const isMusicPage =
    normalizedPath.startsWith('/music') ||
    currentHash.toLowerCase().includes('#music');

  const isBookPage =
    normalizedPath === '/books/kuch-khas-baatein' ||
    normalizedPath === '/books/kuch-khas-baatein/' ||
    normalizedPath === '/books' ||
    normalizedPath === '/books/';

  // Match /projects/:projectId
  const projectDetailMatch = currentPath.match(/^\/projects\/([a-zA-Z0-9_-]+)/i);
  const projectDetailId = projectDetailMatch ? projectDetailMatch[1] : null;

  const isProjectsAllPage =
    !projectDetailId &&
    (normalizedPath === '/projects' ||
      normalizedPath === '/projects/' ||
      currentHash.toLowerCase().includes('#projects-all'));

  const isStandalonePage =
    isLinksPage || isMusicPage || isBookPage || isProjectsAllPage || Boolean(projectDetailId);

  useEffect(() => {
    if (isStandalonePage) return undefined;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
    };
  }, [isStandalonePage]);

const RouteFallback = () => (
  <div
    style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#94a3b8',
      fontSize: '0.85rem',
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
    }}
  >
    Loading...
  </div>
);

  if (isLinksPage) {
    return (
      <>
        <CustomCursor />
        <Suspense fallback={<RouteFallback />}>
          <Links />
        </Suspense>
      </>
    );
  }

  return (
    <>
      <CustomCursor />
      <Navbar />
      {projectDetailId ? (
        <>
          <Suspense fallback={<RouteFallback />}>
            <ProjectDetailPage projectId={projectDetailId} />
          </Suspense>
          <Footer />
        </>
      ) : isBookPage ? (
        <>
          <Suspense fallback={<RouteFallback />}>
            <BookDetailPage />
          </Suspense>
          <Footer />
        </>
      ) : isProjectsAllPage ? (
        <>
          <Suspense fallback={<RouteFallback />}>
            <ProjectsPage />
          </Suspense>
          <Footer />
        </>
      ) : isMusicPage ? (
        <>
          <Suspense fallback={<RouteFallback />}>
            <MusicPage />
          </Suspense>
          <Footer />
        </>
      ) : (
        <>
          <Suspense fallback={null}>
            <Background3D />
          </Suspense>
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <BookShowcase />
            <Press />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
};

export default App;
