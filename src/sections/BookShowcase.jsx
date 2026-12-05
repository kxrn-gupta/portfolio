import React from 'react';
import { motion } from 'framer-motion';
import { featuredBook } from '../data/booksData';
import { navigate } from '../utils/navigate';
import './BookShowcase.css';

const BookShowcase = () => {
  const book = featuredBook;

  return (
    <section
      id="book"
      className="section book-showcase"
      aria-label="Published Book — Kuch Khas Baatein: Ek Safar Ehsaas Ka"
    >
      <div className="container">
        <motion.article
          className="book-showcase-layout"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="book-showcase-media">
            <a
              href="/books/kuch-khas-baatein"
              onClick={(e) => {
                e.preventDefault();
                navigate('/books/kuch-khas-baatein');
              }}
              aria-label={`Inspect details for ${book.title}`}
            >
              <img
                src={book.coverImage}
                alt={`${book.title} Paperback Cover by ${book.authorCredit}`}
                width="312"
                height="500"
                className="book-showcase-cover"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>

          <div className="book-showcase-content">
            <h2 className="book-showcase-title">
              <a
                href="/books/kuch-khas-baatein"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/books/kuch-khas-baatein');
                }}
              >
                {book.title}
              </a>
            </h2>

            <p className="book-showcase-byline">
              {book.format} · {book.pages} pages · Hindi ({book.inLanguage}) · By{' '}
              <strong>{book.authorCredit}</strong> ({book.authorAliases}) · {book.publicationDateFormatted}
            </p>

            <p className="book-showcase-excerpt">{book.blurbParagraphs[0]}</p>
            <p className="book-showcase-excerpt">{book.blurbParagraphs[1]}</p>

            <div className="book-showcase-specs">
              <span>ISBN-13: {book.isbn13Formatted}</span>
              <span>ISBN-10: {book.isbn10}</span>
              <span>ASIN: {book.asin}</span>
              <span>
                {book.priceInr} / {book.priceUsd}
              </span>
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
                <span>Read Excerpt &amp; Specs →</span>
              </a>
              <a
                href={book.officialLinks.amazonIndia}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Order Paperback on Amazon India ↗</span>
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default BookShowcase;
