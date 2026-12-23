import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookFounders.css';

const PlaybookFounders = ({ founders }) => {
  if (!founders) return null;

  const {
    eyebrow,
    heading,
    subtext,
    variant,
    items = [],
  } = founders;

  // Use centered single-column layout when explicitly set or when there is 1 founder card
  const resolvedVariant =
    variant || (items.length === 1 ? 'centered-quote' : 'grid');

  return (
    <section
      className={`founders-sec founders-sec--${resolvedVariant}`}
      aria-labelledby="founders-heading"
    >
      <div className="founders-wrap">
        <header className="founders-head">
          {eyebrow && <p className="founders-eyebrow">{eyebrow}</p>}
          <h2 id="founders-heading" className="founders-title">
            {heading}
          </h2>
          {subtext && <p className="founders-subtext">{subtext}</p>}
        </header>

        <div className={`founders-list founders-list--${resolvedVariant}`}>
          {items.map((item) => (
            <figure key={item.id} className="founders-card">
              <span className="founders-quote-mark" aria-hidden="true">
                “
              </span>

              <blockquote className="founders-quote">{item.quote}</blockquote>

              <figcaption className="founders-person">
                {item.avatar && (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="founders-avatar"
                  />
                )}

                <div className="founders-meta">
                  <b className="founders-name">{item.name}</b>
                  {item.role && <span className="founders-role">{item.role}</span>}
                  {item.linkTo && (
                    <Link to={item.linkTo} className="founders-link">
                      <span className="founders-link-row">
                        <span>{item.linkText || 'Read the case study'}</span>
                        <span aria-hidden="true">→</span>
                      </span>
                      <span className="founders-link-osw" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlaybookFounders;