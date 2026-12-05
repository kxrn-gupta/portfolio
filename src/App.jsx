import React, { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import BookShowcase from './sections/BookShowcase';
import StudioBand from './sections/StudioBand';
import Press from './sections/Press';
import Contact from './sections/Contact';
import Footer from './components/Footer';

const Links = lazy(() => import('./pages/Links'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const BookDetailPage = lazy(() => import('./pages/BookDetailPage'));
const MusicPage = lazy(() => import('./pages/MusicPage'));

const PageFallback = () => (
  <div style={{ minHeight: '100dvh', backgroundColor: '#090a0f' }} aria-busy="true" />
);

const App = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };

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
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }

    const timer = setTimeout(() => {
      const el = document.querySelector(window.location.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [currentPath, currentHash]);

  const normalizedPath = currentPath.toLowerCase();

  const isLinksPage =
    normalizedPath.includes('/links') ||
    currentHash.toLowerCase().includes('#links');

  const isMusicPage =
    normalizedPath.startsWith('/music') ||
    currentHash.toLowerCase().includes('#music');

  const isBookPage =
    normalizedPath === '/books/kuch-khas-baatein' ||
    normalizedPath === '/books/kuch-khas-baatein/' ||
    normalizedPath === '/books' ||
    normalizedPath === '/books/';

  const projectDetailMatch = currentPath.match(/^\/projects\/([a-zA-Z0-9_-]+)/i);
  const projectDetailId = projectDetailMatch ? projectDetailMatch[1] : null;

  const isProjectsAllPage =
    !projectDetailId &&
    (normalizedPath === '/projects' ||
      normalizedPath === '/projects/' ||
      currentHash.toLowerCase().includes('#projects-all'));

  if (isLinksPage) {
    return (
      <Suspense fallback={<PageFallback />}>
        <Links />
      </Suspense>
    );
  }

  const isHomepage = !projectDetailId && !isBookPage && !isProjectsAllPage && !isMusicPage;

  return (
    <>
      <Navbar overlayHero={isHomepage} />
      {projectDetailId ? (
        <Suspense fallback={<PageFallback />}>
          <ProjectDetailPage projectId={projectDetailId} />
          <Footer />
        </Suspense>
      ) : isBookPage ? (
        <Suspense fallback={<PageFallback />}>
          <BookDetailPage />
          <Footer />
        </Suspense>
      ) : isProjectsAllPage ? (
        <Suspense fallback={<PageFallback />}>
          <ProjectsPage />
          <Footer />
        </Suspense>
      ) : isMusicPage ? (
        <Suspense fallback={<PageFallback />}>
          <MusicPage />
          <Footer />
        </Suspense>
      ) : (
        <>
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <BookShowcase />
            <StudioBand />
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
