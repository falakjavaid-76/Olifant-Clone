import React from 'react';
import './PlaybookOlifantAi.css';

const PlaybookOlifantAi = ({ olifantAi }) => {
  if (!olifantAi) return null;

  const {
    eyebrow,
    heading,
    subtext,
    topLayer,
    middleLayer,
    bottomLayer,
    mobileRows = [],
  } = olifantAi;

  return (
    <section className="pb-oai" aria-labelledby="pb-oai-heading">
      <div className="pb-oai-inner">
        <header className="pb-oai-header">
          {eyebrow && <p className="pb-oai-eyebrow">{eyebrow}</p>}
          <h2 id="pb-oai-heading" className="pb-oai-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-oai-subtext">{subtext}</p>}
        </header>

        {/* Desktop / Tablet Isometric Diagram */}
        <div className="pb-oai-diagram">
          {/* Left Top: Tech Callout */}
          {topLayer && (
            <div className="pb-oai-callout pb-oai-callout--top-left">
              <div className="pb-oai-callout-head">
                <span className="pb-oai-callout-title">{topLayer.label}</span>
                <span className="pb-oai-pointer" aria-hidden="true">
                  <span className="pb-oai-pointer-dot" />
                  <span className="pb-oai-pointer-line" />
                </span>
              </div>
              <p className="pb-oai-callout-desc">{topLayer.description}</p>
            </div>
          )}

          {/* Center Vertical Stack of 3 Isometric Layers */}
          <div className="pb-oai-stack">
            {topLayer && (
              <div className="pb-oai-layer pb-oai-layer--top">
                <img
                  src={topLayer.imageSrc}
                  alt={topLayer.imageAlt || topLayer.label}
                  className="pb-oai-layer-img"
                />
              </div>
            )}

            {/* Left & Right Dotted Lines Connecting Top & Middle Edges */}
            <div
              className="pb-oai-dotted-span pb-oai-dotted-span--upper"
              aria-hidden="true"
            >
              <span className="pb-oai-dotted-col" />
              <span className="pb-oai-dotted-col" />
            </div>

            {middleLayer && (
              <div className="pb-oai-layer pb-oai-layer--middle">
                <img
                  src={middleLayer.imageSrc}
                  alt={middleLayer.imageAlt || middleLayer.calloutText}
                  className="pb-oai-layer-img"
                />
              </div>
            )}

            {/* Left & Right Dotted Lines Connecting Middle & Bottom Edges */}
            <div
              className="pb-oai-dotted-span pb-oai-dotted-span--lower"
              aria-hidden="true"
            >
              <span className="pb-oai-dotted-col" />
              <span className="pb-oai-dotted-col" />
            </div>

            {bottomLayer && (
              <div className="pb-oai-layer pb-oai-layer--bottom">
                <img
                  src={bottomLayer.imageSrc}
                  alt={bottomLayer.imageAlt || bottomLayer.label}
                  className="pb-oai-layer-img"
                />
              </div>
            )}
          </div>

          {/* Right Middle: "You are here!" + Curved Arrow */}
          {middleLayer && (
            <div className="pb-oai-you-here">
              <span className="pb-oai-you-text">
                {middleLayer.calloutText || 'You are here!'}
              </span>
              {middleLayer.arrowSrc ? (
                <img
                  src={middleLayer.arrowSrc}
                  alt=""
                  aria-hidden="true"
                  className="pb-oai-you-arrow-img"
                />
              ) : (
                <svg
                  className="pb-oai-you-arrow-svg"
                  viewBox="0 0 64 36"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M58 6C42 6 24 12 10 25"
                    stroke="#2f8544"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 27L9 26L11 16"
                    stroke="#2f8544"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          )}

          {/* Left Bottom: Talent Callout */}
          {bottomLayer && (
            <div className="pb-oai-callout pb-oai-callout--bottom-left">
              <div className="pb-oai-callout-head">
                <span className="pb-oai-callout-title">{bottomLayer.label}</span>
                <span className="pb-oai-pointer" aria-hidden="true">
                  <span className="pb-oai-pointer-dot" />
                  <span className="pb-oai-pointer-line" />
                </span>
              </div>
              <p className="pb-oai-callout-desc">{bottomLayer.description}</p>
            </div>
          )}
        </div>

        {/* Compact Mobile Fallback */}
        {mobileRows.length > 0 && (
          <div className="pb-oai-mobile">
            {mobileRows.map((row) => (
              <div
                key={row.id}
                className={`pb-oai-mobile-row ${
                  row.highlighted ? 'is-highlighted' : ''
                }`}
              >
                <img
                  src={row.imageSrc}
                  alt={row.imageAlt || row.title}
                  className="pb-oai-mobile-img"
                />
                <div className="pb-oai-mobile-copy">
                  <strong className="pb-oai-mobile-title">{row.title}</strong>
                  <span className="pb-oai-mobile-sub">{row.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PlaybookOlifantAi;