import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { featuredBook } from '../data/booksData';
import { navigate } from '../utils/navigate';
import { BookOpenIcon } from '../components/TechIcons';
import './BookDetailPage.css';

const upsertMetaTag = (attrName, attrValue, content) => {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  const created = !tag;
  const prevContent = tag ? tag.getAttribute('content') : null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
  return { tag, created, prevContent };
};

const BookDetailPage = () => {
  const book = featuredBook;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const prevTitle = document.title;
    document.title = `${book.title} | Paperback Book by Chitresh Gupta (Kxrn)`;

    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute('href') : null;
    if (canonical) {
      canonical.setAttribute('href', book.canonicalUrl);
    }

    const metaDesc = upsertMetaTag(
      'name',
      'description',
      `${book.title} by ${book.authorCredit} (${book.authorAliases}). 58-page Hindi poetry paperback published ${book.publicationDateFormatted}. ISBN-13: ${book.isbn13Formatted}, ASIN: ${book.asin}.`
    );
    const ogType = upsertMetaTag('property', 'og:type', 'book');
    const ogUrl = upsertMetaTag('property', 'og:url', book.canonicalUrl);
    const ogTitle = upsertMetaTag('property', 'og:title', `${book.title} | Book by Chitresh Gupta (Kxrn)`);
    const ogDesc = upsertMetaTag('property', 'og:description', book.shortSummary);
    const ogImage = upsertMetaTag('property', 'og:image', book.coverUrlAbsolute);
    const bookIsbn = upsertMetaTag('property', 'book:isbn', book.isbn13);
    const bookRelease = upsertMetaTag('property', 'book:release_date', book.publicationDate);

    // Ensure client-side BreadcrumbList + Book JSON-LD when navigated dynamically
    let dynamicSchema = document.getElementById('book-detail-jsonld');
    if (!dynamicSchema) {
      dynamicSchema = document.createElement('script');
      dynamicSchema.id = 'book-detail-jsonld';
      dynamicSchema.type = 'application/ld+json';
      dynamicSchema.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            '@id': `${book.canonicalUrl}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://kxrn.is-a.dev/'
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Books',
                item: book.canonicalUrl
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: book.title,
                item: book.canonicalUrl
              }
            ]
          },
          {
            '@type': 'Book',
            '@id': 'https://kxrn.is-a.dev/#kuch-khas-baatein',
            name: book.title,
            alternateName: book.shortTitle,
            isbn: book.isbn13,
            numberOfPages: book.pages,
            inLanguage: book.inLanguage,
            bookFormat: 'https://schema.org/Paperback',
            datePublished: book.publicationDate,
            url: book.canonicalUrl,
            image: book.coverUrlAbsolute,
            author: { '@id': 'https://kxrn.is-a.dev/#person' },
            publisher: { '@type': 'Organization', name: book.publisher },
            offers: {
              '@type': 'Offer',
              price: book.priceNumericInr,
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
              url: book.officialLinks.amazonIndia
            },
            sameAs: [
              book.officialLinks.amazonIndia,
              book.officialLinks.amazonShort,
              book.officialLinks.wikidataWork,
              book.officialLinks.wikidataEdition,
              book.officialLinks.openLibraryWork,
              book.officialLinks.openLibraryEdition
            ]
          }
        ]
      });
      document.head.appendChild(dynamicSchema);
    }

    return () => {
      document.title = prevTitle;
      if (canonical && prevCanonical) {
        canonical.setAttribute('href', prevCanonical);
      }
      [metaDesc, ogType, ogUrl, ogTitle, ogDesc, ogImage, bookIsbn, bookRelease].forEach(
        ({ tag, created, prevContent }) => {
          if (created && tag.parentNode) {
            tag.parentNode.removeChild(tag);
          } else if (prevContent !== null) {
            tag.setAttribute('content', prevContent);
          }
        }
      );
      if (dynamicSchema && dynamicSchema.parentNode) {
        dynamicSchema.parentNode.removeChild(dynamicSchema);
      }
    };
  }, [book]);

  return (
    <div className="book-detail-page">
      <div className="book-detail-spotlight" />
      <div className="book-detail-beam" />

      <main className="book-detail-main">
        {/* Top Navigation & Breadcrumbs */}
        <div className="book-detail-nav">
          <a
            href="/"
            className="back-btn"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            aria-label="Back to portfolio home"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Portfolio Home</span>
          </a>

          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Home</a>
            <span className="crumb-sep">/</span>
            <span>Books</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{book.shortTitle}</span>
          </nav>
        </div>

        {/* Hero Book Presentation */}
        <motion.header
          className="book-hero-grid glass-card"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="book-cover-column">
            <div className="book-cover-frame">
              <img
                src={book.coverImage}
                alt={`${book.title} book cover by ${book.authorCredit}`}
                className="book-cover-img"
              />
            </div>
            <div className="book-price-strip">
              <div>
                <span className="price-label">Edition Price</span>
                <strong className="price-value">{book.priceInr} / {book.priceUsd}</strong>
              </div>
              <span className="stock-pill">
                <span className="status-dot" />
                In Stock
              </span>
            </div>
          </div>

          <div className="book-intro-column">
            <div className="book-badge-row">
              <span className="book-category-badge">
                <BookOpenIcon size={14} />
                <span>{book.badge}</span>
              </span>
              <span className="book-lang-badge">Language: {book.language} (hi)</span>
            </div>

            <h1 className="book-main-title">{book.title}</h1>

            <p className="book-author-line">
              By <strong>{book.authorCredit}</strong>{' '}
              <span className="author-alias-note">(official alias of {book.authorAliases})</span>
            </p>

            <div className="book-quick-facts">
              <span>{book.format}</span>
              <span>·</span>
              <span>{book.pages} Pages</span>
              <span>·</span>
              <span>Published {book.publicationDateFormatted}</span>
              <span>·</span>
              <span>{book.publisher}</span>
            </div>

            <div className="book-blurb-section">
              <h2 className="blurb-heading">About the Book</h2>
              {book.blurbParagraphs.map((para, idx) => (
                <p key={idx} className="blurb-paragraph">
                  {para}
                </p>
              ))}
            </div>

            <div className="book-primary-actions">
              <a
                href={book.officialLinks.amazonIndia}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary book-amazon-btn"
              >
                <span>Buy on Amazon India ({book.priceInr})</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
              <a
                href={book.officialLinks.openLibraryWork}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Open Library Record</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>
          </div>
        </motion.header>

        {/* Verified Bibliographic Specifications & Official Authority Links */}
        <div className="book-details-grid">
          <motion.section
            className="detail-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <h2 className="detail-section-title">Verified Bibliographic Identifiers</h2>
            <dl className="book-specs-dl">
              <div className="book-spec-row">
                <dt>Title</dt>
                <dd>{book.title}</dd>
              </div>
              <div className="book-spec-row">
                <dt>Author Credit</dt>
                <dd>{book.authorCredit} ({book.authorAliases})</dd>
              </div>
              <div className="book-spec-row">
                <dt>Format &amp; Length</dt>
                <dd>{book.format} · {book.pages} Pages</dd>
              </div>
              <div className="book-spec-row">
                <dt>Language</dt>
                <dd>{book.language} (ISO 639-1: {book.inLanguage})</dd>
              </div>
              <div className="book-spec-row">
                <dt>Publication Date</dt>
                <dd>{book.publicationDateFormatted} ({book.publicationDate})</dd>
              </div>
              <div className="book-spec-row">
                <dt>Publisher</dt>
                <dd>{book.publisher}</dd>
              </div>
              <div className="book-spec-row">
                <dt>Retail Price</dt>
                <dd>{book.priceInr} / {book.priceUsd}</dd>
              </div>
              <div className="book-spec-row">
                <dt>ISBN-13</dt>
                <dd><code>{book.isbn13}</code> ({book.isbn13Formatted})</dd>
              </div>
              <div className="book-spec-row">
                <dt>ISBN-10</dt>
                <dd><code>{book.isbn10}</code></dd>
              </div>
              <div className="book-spec-row">
                <dt>Amazon ASIN</dt>
                <dd><code>{book.asin}</code></dd>
              </div>
            </dl>
          </motion.section>

          <motion.aside
            className="book-aside-column"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <div className="detail-card glass-card">
              <h2 className="detail-section-title">Official Catalog &amp; Knowledge Graph</h2>
              <p className="authority-note">
                Verified bibliographic entries connecting <strong>{book.title}</strong> to Kxrn Gupta&apos;s Knowledge Graph entity (Wikidata <code>Q141046426</code> / KGMID <code>/g/11yd1j6j51</code>).
              </p>

              <div className="official-links-list">
                <a href={book.officialLinks.amazonIndia} target="_blank" rel="noopener noreferrer" className="official-ext-link">
                  <div>
                    <strong>Amazon India Storefront</strong>
                    <span>ASIN: {book.asin} · Paperback</span>
                  </div>
                  <span className="ext-arrow">↗</span>
                </a>
                <a href={book.officialLinks.amazonShort} target="_blank" rel="noopener noreferrer" className="official-ext-link">
                  <div>
                    <strong>Amazon Direct Short Link</strong>
                    <span>amzn.in/d/0fKrxr0a</span>
                  </div>
                  <span className="ext-arrow">↗</span>
                </a>
                <a href={book.officialLinks.wikidataWork} target="_blank" rel="noopener noreferrer" className="official-ext-link">
                  <div>
                    <strong>Wikidata Literary Work</strong>
                    <span>Entity ID: Q142387925</span>
                  </div>
                  <span className="ext-arrow">↗</span>
                </a>
                <a href={book.officialLinks.wikidataEdition} target="_blank" rel="noopener noreferrer" className="official-ext-link">
                  <div>
                    <strong>Wikidata Paperback Edition</strong>
                    <span>Entity ID: Q142387992</span>
                  </div>
                  <span className="ext-arrow">↗</span>
                </a>
                <a href={book.officialLinks.openLibraryWork} target="_blank" rel="noopener noreferrer" className="official-ext-link">
                  <div>
                    <strong>Open Library Work</strong>
                    <span>Work ID: OL46718887W</span>
                  </div>
                  <span className="ext-arrow">↗</span>
                </a>
                <a href={book.officialLinks.openLibraryEdition} target="_blank" rel="noopener noreferrer" className="official-ext-link">
                  <div>
                    <strong>Open Library Edition</strong>
                    <span>Edition ID: OL63386862M</span>
                  </div>
                  <span className="ext-arrow">↗</span>
                </a>
              </div>
            </div>

            <div className="tags-card glass-card">
              <h3 className="specs-title">Themes &amp; Keywords</h3>
              <div className="project-tags">
                {book.tags.map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Interlinked Ecosystem Footer Hub */}
        <section className="related-projects-section glass-card" aria-label="Portfolio Navigation Hub">
          <div className="related-hub-links">
            <span>Navigation Hub:</span>
            <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}>Portfolio Home</a>
            <span className="hub-sep">•</span>
            <a href="/projects" onClick={(e) => { e.preventDefault(); navigate('/projects'); }}>All Projects</a>
            <span className="hub-sep">•</span>
            <a href="/music" onClick={(e) => { e.preventDefault(); navigate('/music'); }}>Music Discography</a>
            <span className="hub-sep">•</span>
            <a href="/links" onClick={(e) => { e.preventDefault(); navigate('/links'); }}>Official Links</a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default BookDetailPage;
