import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookBrandResults.css';

const PlaybookBrandResults = ({ brandResults }) => {
  if (!brandResults) return null;

  const {
    eyebrow,
    heading,
    subtext,
    featuredRow,
    featuredCards = [],
    bottomCards = [],
    footnote,
  } = brandResults;

  const renderBrandCard = (card) => {
    const images = card.images || [];
    const isThreeCol = images.length === 3;

    return (
      <article key={card.id} className="pb-results-brand-card" id='brands'>
        {images.length > 0 && (
          <div
            className={`pb-results-media-strip ${
              isThreeCol
                ? 'pb-results-media-strip--three'
                : 'pb-results-media-strip--two'
            }`}
          >
            {images.map((imgItem, imgIdx) => (
              <div
                key={imgItem.id || imgIdx}
                className="pb-results-media-box"
              >
                <img
                  src={imgItem.imgUrl || ''}
                  alt={imgItem.alt || `${card.name} product ${imgIdx + 1}`}
                  className="pb-results-media-img"
                />
              </div>
            ))}
          </div>
        )}

        <div className="pb-results-brand-body">
          <h3 className="pb-results-brand-name">{card.name}</h3>
          {card.subtitle && (
            <p className="pb-results-brand-sub">{card.subtitle}</p>
          )}
          {card.marketplace && (
            <span className="pb-results-market-badge">
              {card.marketplace}
            </span>
          )}

          {card.statValue && (
            <div className="pb-results-stat-box">
              <div className="pb-results-stat-value">{card.statValue}</div>
              {card.statLabel && (
                <p className="pb-results-stat-label">{card.statLabel}</p>
              )}
            </div>
          )}

          {card.description && (
            <p className="pb-results-desc">{card.description}</p>
          )}

          <div className="pb-results-links">
            {card.caseStudyTo && (
              <Link
                to={card.caseStudyTo}
                className="pb-results-action-link"
              >
                <span className="pb-results-action-row">
                  <span>{card.caseStudyLabel || 'Case study'}</span>
                  <span aria-hidden="true">→</span>
                </span>
                <span className="pb-results-action-osw" aria-hidden="true" />
              </Link>
            )}

            {card.amazonUrl && (
              <a
                href={card.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pb-results-action-link"
              >
                <span className="pb-results-action-row">
                  <span>{card.amazonLabel || 'View on Amazon'}</span>
                  <span aria-hidden="true">↗</span>
                </span>
                <span className="pb-results-action-osw" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section className="pb-results" aria-labelledby="pb-results-heading">
      <div className="pb-results-inner">
        <header className="pb-results-header">
          {eyebrow && <p className="pb-results-eyebrow">{eyebrow}</p>}
          <h2 id="pb-results-heading" className="pb-results-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-results-subtext">{subtext}</p>}
        </header>

        {/* Split Row: Brand Card (Left) + Founder Quote Card (Right) */}
        {featuredRow?.variant === 'brand-and-quote' && (
          <div className="pb-results-split-grid">
            {featuredRow.brandCard && renderBrandCard(featuredRow.brandCard)}

            {featuredRow.quoteCard && (
              <figure className="pb-results-quote-card">
                <span className="pb-results-quote-mark" aria-hidden="true">
                  “
                </span>

                <blockquote className="pb-results-quote-text">
                  {featuredRow.quoteCard.quote}
                </blockquote>

                <figcaption className="pb-results-quote-person">
                  {featuredRow.quoteCard.avatar && (
                    <img
                      src={featuredRow.quoteCard.avatar}
                      alt={featuredRow.quoteCard.name}
                      className="pb-results-quote-avatar"
                    />
                  )}
                  <div className="pb-results-quote-meta">
                    <strong className="pb-results-quote-name">
                      {featuredRow.quoteCard.name}
                    </strong>
                    {featuredRow.quoteCard.role && (
                      <span className="pb-results-quote-role">
                        {featuredRow.quoteCard.role}
                      </span>
                    )}
                  </div>
                </figcaption>
              </figure>
            )}
          </div>
        )}

        {/* Standard 2-Column Featured Brand Cards Row */}
        {featuredCards.length > 0 && (
          <div className="pb-results-featured-grid">
            {featuredCards.map((card) => renderBrandCard(card))}
          </div>
        )}

        {/* Bottom 3 Small Cards Row */}
        {bottomCards.length > 0 && (
          <div className="pb-results-bottom-grid">
            {bottomCards.map((item) =>
              item.variant === 'dark' ? (
                <article
                  key={item.id}
                  className="pb-results-mini-card pb-results-mini-card--dark"
                >
                  <h3 className="pb-results-dark-heading">{item.title}</h3>
                  {item.linkText && item.linkTo && (
                    <Link to={item.linkTo} className="pb-results-dark-link">
                      <span>{item.linkText}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </article>
              ) : (
                <article
                  key={item.id}
                  className="pb-results-mini-card pb-results-mini-card--light"
                >
                  {item.eyebrow && (
                    <span className="pb-results-mini-eyebrow">
                      {item.eyebrow}
                    </span>
                  )}
                  {item.statValue && (
                    <div className="pb-results-mini-stat">
                      {item.statValue}
                    </div>
                  )}
                  {item.description && (
                    <p className="pb-results-mini-desc">{item.description}</p>
                  )}
                </article>
              )
            )}
          </div>
        )}

        {footnote && <p className="pb-results-footnote">{footnote}</p>}
      </div>
    </section>
  );
};

export default PlaybookBrandResults;