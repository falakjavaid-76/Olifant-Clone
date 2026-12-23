import React from 'react';
import './PlaybookSupplementData.css';

const PlaybookSupplementData = ({ supplementData }) => {
  if (!supplementData) return null;

  const {
    eyebrow,
    heading,
    subtext,
    tableHeaders = {},
    rows = [],
    footnote,
    fourThingsHeading,
    cards = [],
    fourThingsNote,
  } = supplementData;

  return (
    <section className="pb-supp-data" aria-labelledby="pb-supp-data-heading">
      {/* Top Sawtooth Divider */}
      <div className="pb-supp-sawtooth-top" aria-hidden="true" />

      <div className="pb-supp-inner">
        <header className="pb-supp-header">
          {eyebrow && <p className="pb-supp-eyebrow">{eyebrow}</p>}
          <h2 id="pb-supp-data-heading" className="pb-supp-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-supp-subtext">{subtext}</p>}
        </header>

        {/* Transparent Border-Only Comparison Card */}
        <div className="pb-supp-table-card">
          <div className="pb-supp-table-head">
            <span className="pb-supp-col-label">
              {tableHeaders.category || 'CATEGORY'}
            </span>
            <span className="pb-supp-col-label pb-supp-col-label--center">
              {tableHeaders.acos || 'MEDIAN ACOS'}
            </span>
            <span className="pb-supp-col-label pb-supp-col-label--right">
              {tableHeaders.conversion || 'MEDIAN AD CONVERSION'}
            </span>
          </div>

          <div className="pb-supp-table-body">
            {rows.map((row) => (
              <div
                key={row.id}
                className={`pb-supp-table-row ${
                  row.highlighted ? 'pb-supp-table-row--highlight' : ''
                }`}
              >
                <div className="pb-supp-row-name">{row.category}</div>

                {/* Median ACoS: Yellow/Gold Bar + Value */}
                <div className="pb-supp-metric-cell pb-supp-metric-cell--acos">
                  <div className="pb-supp-bar-track" aria-hidden="true">
                    <div
                      className={`pb-supp-bar-fill pb-supp-bar-fill--gold ${
                        row.highlighted ? 'is-primary' : 'is-secondary'
                      }`}
                      style={{ width: `${row.acosBarPercent ?? 50}%` }}
                    />
                  </div>
                  <span className="pb-supp-metric-value">{row.acosValue}</span>
                </div>

                {/* Median Ad Conversion: White Bar + Value */}
                <div className="pb-supp-metric-cell pb-supp-metric-cell--conv">
                  <div className="pb-supp-bar-track" aria-hidden="true">
                    <div
                      className={`pb-supp-bar-fill pb-supp-bar-fill--white ${
                        row.highlighted ? 'is-primary' : 'is-secondary'
                      }`}
                      style={{ width: `${row.conversionBarPercent ?? 30}%` }}
                    />
                  </div>
                  <span className="pb-supp-metric-value">
                    {row.conversionValue}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {footnote && <p className="pb-supp-footnote">{footnote}</p>}
        </div>

        {/* Four Things We See Sub-Section */}
        {cards.length > 0 && (
          <div className="pb-supp-four-block">
            {fourThingsHeading && (
              <h3 className="pb-supp-four-heading">{fourThingsHeading}</h3>
            )}

            <div className="pb-supp-four-grid">
              {cards.map((card) => (
                <article key={card.id} className="pb-supp-info-card">
                  {card.tag && (
                    <span className="pb-supp-info-tag">{card.tag}</span>
                  )}
                  <h4 className="pb-supp-info-title">{card.title}</h4>
                  <p className="pb-supp-info-body">{card.description}</p>
                </article>
              ))}
            </div>

            {fourThingsNote && (
              <p className="pb-supp-four-note">{fourThingsNote}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PlaybookSupplementData;