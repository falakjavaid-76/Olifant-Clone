import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookCategoryDifferences.css';

const PlaybookCategoryDifferences = ({ differences }) => {
  if (!differences) return null;

  const {
    eyebrow,
    heading,
    subtext,
    cards = [],
    ctaCard,
    bottomNote,
  } = differences;

  return (
    <section className="pb-diff" aria-labelledby="pb-diff-heading">
      <div className="pb-diff-inner">
        <header className="pb-diff-header">
          {eyebrow && <p className="pb-diff-eyebrow">{eyebrow}</p>}
          <h2 id="pb-diff-heading" className="pb-diff-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-diff-subtext">{subtext}</p>}
        </header>

        <div className="pb-diff-grid">
          {cards.map((card) => (
            <article key={card.id} className="pb-diff-card">
              {card.badge && (
                <span className="pb-diff-badge">{card.badge}</span>
              )}
              <h3 className="pb-diff-card-title">{card.title}</h3>
              <ul className="pb-diff-list">
                {(card.points || []).map((point, idx) => (
                  <li key={idx} className="pb-diff-list-item">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {ctaCard && (
            <article className="pb-diff-card pb-diff-card--cta">
              {ctaCard.badge && (
                <span className="pb-diff-badge">
                  {ctaCard.badge}
                </span>
              )}
              <h3 className="pb-diff-card-title">{ctaCard.title}</h3>
              <p className="pb-diff-cta-copy">{ctaCard.description}</p>
              {ctaCard.linkText && ctaCard.linkTo && (
                <Link to={ctaCard.linkTo} className="pb-diff-cta-link">
                  <span className="pb-diff-cta-row">
                    <span>{ctaCard.linkText}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                  <span className="pb-diff-cta-osw" aria-hidden="true" />
                </Link>
              )}
            </article>
          )}
        </div>

        {bottomNote && <p className="pb-diff-bottom-note">{bottomNote}</p>}
      </div>
    </section>
  );
};

export default PlaybookCategoryDifferences;