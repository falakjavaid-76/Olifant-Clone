import React from 'react';
import './PlaybookWhyUs.css';

const PlaybookWhyUs = ({ whyUs }) => {
  if (!whyUs) return null;

  const { eyebrow, heading, subtext, pillars = [], comparison } = whyUs;

  return (
    <section className="why-sec" aria-labelledby="why-heading">
      <div className="why-wrap">
        <header className="why-head">
          {eyebrow && <p className="why-eyebrow">{eyebrow}</p>}
          <h2 id="why-heading" className="why-title">
            {heading}
          </h2>
          {subtext && <p className="why-subtext">{subtext}</p>}
        </header>

        <div className="why-grid">
          {pillars.map((item, idx) => (
            <article key={item.id || idx} className="why-card">
              {item.icon && (
                <div className="why-card-icon">
                  <img
                    src={item.icon}
                    alt={item.iconAlt || ''}
                    aria-hidden={item.iconAlt ? undefined : 'true'}
                    className="why-card-img"
                  />
                </div>
              )}
              <h3 className="why-card-title">{item.title}</h3>
              {item.description && (
                <p className="why-card-desc">{item.description}</p>
              )}
            </article>
          ))}
        </div>

        {comparison && (
          <div className="why-cmp">
            {comparison.heading && (
              <h3 className="why-cmp-title">{comparison.heading}</h3>
            )}

            <div className="why-table-box">
              <table className="why-table">
                {comparison.caption && (
                  <caption className="why-sr-only">{comparison.caption}</caption>
                )}
                <thead>
                  <tr>
                    <th scope="col" className="why-th-empty">
                      <span className="why-sr-only">Criteria</span>
                    </th>
                    {(comparison.columns || []).map((col, cIdx) => (
                      <th
                        key={col.key || cIdx}
                        scope="col"
                        className={`why-th ${col.highlight ? 'is-olifant' : ''}`}
                      >
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(comparison.rows || []).map((row, rIdx) => (
                    <tr key={row.id || rIdx}>
                      <th scope="row" className="why-row-label">
                        {row.feature}
                      </th>
                      {(comparison.columns || []).map((col, cIdx) => (
                        <td
                          key={col.key || cIdx}
                          className={`why-td ${
                            col.highlight ? 'is-olifant' : ''
                          }`}
                        >
                          {row.values ? row.values[col.key] : row[col.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {comparison.swipeHint && (
              <p className="why-swipe">{comparison.swipeHint}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PlaybookWhyUs;