import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookKeyFacts.css';

const PlaybookKeyFacts = ({ keyFacts }) => {
  if (!keyFacts) return null;

  const {
    heading,
    updatedLabel,
    reviewerName,
    reviewerTitle,
    reviewerTo,
    stats = [],
    sourceText,
  } = keyFacts;

  return (
    <section className="pb-facts" aria-labelledby="pb-facts-heading">
      <div className="pb-facts-inner">
        <div className="pb-facts-shell">
          <header className="pb-facts-header">
            <h2 id="pb-facts-heading" className="pb-facts-heading">
              {heading}
            </h2>

            {(updatedLabel || reviewerName) && (
              <p className="pb-facts-meta">
                {updatedLabel && <span>{updatedLabel}</span>}
                {updatedLabel && reviewerName && (
                  <span className="pb-facts-dot" aria-hidden="true">
                    {' '}
                    •{' '}
                  </span>
                )}
                {reviewerName && (
                  <>
                    <span>Reviewed by </span>
                    {reviewerTo ? (
                      <Link to={reviewerTo} className="pb-facts-inline-link">
                        {reviewerName}
                      </Link>
                    ) : (
                      <span>{reviewerName}</span>
                    )}
                    {reviewerTitle && <span>, {reviewerTitle}</span>}
                  </>
                )}
              </p>
            )}
          </header>

          <div className="pb-facts-grid">
            {stats.map((stat, idx) => (
              <div key={stat.id || idx} className="pb-facts-col-card">
                <h3 className="pb-facts-value"><b>{stat.value}</b></h3>
                <p className="pb-facts-desc">
                  {(stat.descriptionParts || []).map((part, pIdx) =>
                    typeof part === 'string' ? (
                      <React.Fragment key={pIdx}>{part}</React.Fragment>
                    ) : (
                      <Link
                        key={pIdx}
                        to={part.to}
                        className="pb-facts-inline-link"
                      >
                        {part.label}
                      </Link>
                    )
                  )}
                </p>
              </div>
            ))}
          </div>

          {sourceText && <p className="pb-facts-source">{sourceText}</p>}
        </div>
      </div>
    </section>
  );
};

export default PlaybookKeyFacts;