import React from 'react';
import './PlaybookOperations.css';

const PlaybookOperations = ({ operations }) => {
  if (!operations) return null;

  const {
    barTitle,
    marketplace,
    leftLabel,
    capabilities = [],
    footprintLabel,
    footprintSubtext,
    footprintTags = [],
    brandsLabel,
    brands = [],
    resultsLinkText,
    resultsLinkTo,
    rightCard,
  } = operations;

  return (
    <section className="pb-ops" aria-labelledby="pb-ops-heading">
      <div className="pb-ops-inner">
        <div className="pb-ops-box">
          {(barTitle || marketplace) && (
            <div className="pb-ops-bar">
              <h2 id="pb-ops-heading" className="pb-ops-bar-title">
                {barTitle}
              </h2>
              {marketplace && (
                <span className="pb-ops-bar-market">{marketplace}</span>
              )}
            </div>
          )}

          <div className="pb-ops-grid">
            {/* Left Side Card (#f7f4ec) */}
            <div className="pb-ops-left-card">
              {leftLabel && <p className="pb-ops-label">{leftLabel}</p>}

              <div className="pb-ops-tiles">
                {capabilities.map((cap) => (
                  <div key={cap.id} className="pb-ops-tile">
                    <strong className="pb-ops-tile-title">{cap.title}</strong>
                    <span className="pb-ops-tile-desc">{cap.description}</span>
                  </div>
                ))}
              </div>

              {/* Nested White Card (#ffffff) inside Left Card */}
              <div className="pb-ops-subcard">
                {footprintLabel && (
                  <p className="pb-ops-label">{footprintLabel}</p>
                )}
                {footprintSubtext && (
                  <p className="pb-ops-footprint-lead">{footprintSubtext}</p>
                )}
                <div className="pb-ops-chips">
                  {footprintTags.map((tag) => (
                    <span key={tag} className="pb-ops-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {brands.length > 0 && (
                  <div className="pb-ops-brands">
                    {brandsLabel && (
                      <p className="pb-ops-label pb-ops-brands-label">
                        {brandsLabel}
                      </p>
                    )}
                    <div className="pb-ops-brand-list">
                      {brands.map((brand) => (
                        <span key={brand.id} className="pb-ops-brand-item">
                          {brand.name}
                        </span>
                      ))}
                    </div>
                    {resultsLinkText && resultsLinkTo && (
                      <a href={resultsLinkTo} className="pb-ops-link">
                        <span>{resultsLinkText}</span>
                        <span aria-hidden="true">↓</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Dark Stat Card + White Listings Card */}
            {rightCard && (
              <aside
                className="pb-ops-right"
                aria-label="Category proof and live listings"
              >
                <div className="pb-ops-metric-card">
                  {rightCard.dateLabel && (
                    <p className="pb-ops-metric-label">{rightCard.dateLabel}</p>
                  )}
                  {rightCard.statValue && (
                    <div className="pb-ops-metric-num">{rightCard.statValue}</div>
                  )}
                  {rightCard.statCaption && (
                    <p className="pb-ops-metric-desc">{rightCard.statCaption}</p>
                  )}
                </div>

                <div className="pb-ops-listings-card">
                  {rightCard.listingsTitle && (
                    <p className="pb-ops-label">{rightCard.listingsTitle}</p>
                  )}

                  <div className="pb-ops-listings">
                    {(rightCard.listings || []).map((item) => (
                      <a
                        key={item.id}
                        href={item.amazonUrl || '#'}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="pb-ops-listing"
                      >
                        <div className="pb-ops-thumb">
                          {item.imgUrl && (
                            <img
                              src={item.imgUrl}
                              alt={
                                item.imgAlt || `${item.name} listing on Amazon`
                              }
                              className="pb-ops-thumb-img"
                            />
                          )}
                        </div>
                        <div className="pb-ops-listing-body">
                          <span className="pb-ops-listing-brand">
                            {item.name}
                          </span>
                          <p className="pb-ops-listing-text">{item.title}</p>
                        </div>
                        <span className="pb-ops-ext" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlaybookOperations;