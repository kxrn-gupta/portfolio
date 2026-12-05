import React from 'react';
import { motion } from 'framer-motion';
import { featuredBook } from '../data/booksData';
import { navigate } from '../utils/navigate';
import { BookOpenIcon } from '../components/TechIcons';
import './BookShowcase.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const BookShowcase = () => {
  const book = featuredBook;

  return (
    <section id="book" className="section book-showcase" aria-label="Published Book - Kuch Khas Baatein">
      <div className="container">
        <motion.div
          className="section-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <span className="section-label">Published Literature</span>
          <h2>Featured <span className="gradient-text">Book</span></h2>
        </motion.div>

        <motion.article
          className="book-showcase-card glass-card"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
        >
          <div className="book-showcase-cover-wrap">
            <a
              href="/books/kuch-khas-baatein"
              onClick={(e) => {
                e.preventDefault();
                navigate('/books/kuch-khas-baatein');
              }}
              aria-label={`View full details for ${book.title}`}
            >
              <img
                src={book.coverImage}
                alt={`${book.title} Paperback Cover by ${book.authorCredit}`}
                className="book-showcase-cover"
                loading="lazy"
              />
            </a>
          </div>

          <div className="book-showcase-body">
            <div className="book-showcase-meta-pills">
              <span className="book-pill-amber">
                <BookOpenIcon size={14} />
                <span>{book.format} · {book.pages} Pages</span>
              </span>
              <span className="book-pill-subtle">Hindi ({book.inLanguage})</span>
              <span className="book-pill-subtle">{book.publicationDateFormatted}</span>
            </div>

            <h3 className="book-showcase-title">
              <a
                href="/books/kuch-khas-baatein"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/books/kuch-khas-baatein');
                }}
              >
                {book.title}
              </a>
            </h3>

            <p className="book-showcase-author">
              Author: <strong>{book.authorCredit}</strong> ({book.authorAliases}) · {book.publisher}
            </p>

            <p className="book-showcase-excerpt">{book.blurbParagraphs[0]}</p>
            <p className="book-showcase-excerpt">{book.blurbParagraphs[1]}</p>

            <div className="book-showcase-identifiers">
              <span><strong>ISBN-13:</strong> {book.isbn13Formatted}</span>
              <span>·</span>
              <span><strong>ISBN-10:</strong> {book.isbn10}</span>
              <span>·</span>
              <span><strong>ASIN:</strong> {book.asin}</span>
              <span>·</span>
              <span><strong>Price:</strong> {book.priceInr} / {book.priceUsd}</span>
            </div>

            <div className="book-showcase-actions">
              <a
                href="/books/kuch-khas-baatein"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/books/kuch-khas-baatein');
                }}
              >
                <span>Read Book Details &amp; Excerpt</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a
                href={book.officialLinks.amazonIndia}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Amazon India ({book.priceInr})</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default BookShowcase;
