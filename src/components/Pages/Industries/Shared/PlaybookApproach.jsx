import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookApproach.css';

const PlaybookApproach = ({ approach }) => {
  if (!approach) return null;

  const { eyebrow, heading, subtext, items = [] } = approach;

  return (
    <section className="pb-approach" aria-labelledby="pb-approach-heading">
      <div className="pb-approach-inner">
        <header className="pb-approach-header">
          {eyebrow && <p className="pb-approach-eyebrow">{eyebrow}</p>}
          <h2 id="pb-approach-heading" className="pb-approach-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-approach-subtext">{subtext}</p>}
        </header>

        <div className="pb-approach-list">
          {items.map((item, idx) => (
            <React.Fragment key={item.id || idx}>
              <article className="pb-approach-row">
                {/* Left Column: Issue + Fix */}
                <div className="pb-approach-left">
                  <h3 className="pb-approach-item-title">{item.title}</h3>

                  {item.holdsBack && (
                    <div className="pb-approach-block">
                      {item.holdsBack.label && (
                        <p className="pb-approach-label">
                          {item.holdsBack.label}
                        </p>
                      )}
                      <div className="pb-approach-point">
                        <span
                          className="pb-approach-icon pb-approach-icon--bad"
                          aria-hidden="true"
                        >
                          ✕
                        </span>
                        <div className="pb-approach-copy-group">
                          {item.holdsBack.lead && (
                            <p className="pb-approach-lead">
                              {item.holdsBack.lead}
                            </p>
                          )}
                          {item.holdsBack.body && (
                            <p className="pb-approach-body">
                              {item.holdsBack.body}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {item.howWeFixIt && (
                    <div className="pb-approach-block">
                      {item.howWeFixIt.label && (
                        <p className="pb-approach-label">
                          {item.howWeFixIt.label}
                        </p>
                      )}
                      <div className="pb-approach-point">
                        <span
                          className="pb-approach-icon pb-approach-icon--good"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <div className="pb-approach-copy-group">
                          {item.howWeFixIt.lead && (
                            <p className="pb-approach-lead">
                              {item.howWeFixIt.lead}
                            </p>
                          )}
                          {item.howWeFixIt.body && (
                            <p className="pb-approach-body">
                              {item.howWeFixIt.body}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: White Card with Title + Yellow Badge, Table, Note & Footer Link */}
                {item.card && (
                  <div className="pb-approach-right">
                    <div className="pb-approach-card">
                      <div className="pb-approach-card-header">
                        {item.card.cardTitle && (
                          <h4 className="pb-approach-card-title">
                            {item.card.cardTitle}
                          </h4>
                        )}
                        {item.card.badge && (
                          <span className="pb-approach-badge">
                            {item.card.badge}
                          </span>
                        )}
                      </div>

                      <div className="pb-approach-table-head">
                        <span className="pb-approach-col-head">
                          {item.card.leftColHeader}
                        </span>
                        <span className="pb-approach-col-head pb-approach-col-head--right">
                          {item.card.rightColHeader}
                        </span>
                      </div>

                      <div className="pb-approach-table">
                        {(item.card.rows || []).map((row, rIdx) => (
                          <div key={rIdx} className="pb-approach-table-row">
                            <span className="pb-approach-cell-left">
                              {row.left}
                            </span>
                            <span className="pb-approach-cell-right">
                              {row.right}
                            </span>
                          </div>
                        ))}
                      </div>

                      {item.card.note && (
                        <p className="pb-approach-card-note">{item.card.note}</p>
                      )}

                      {item.card.footer && (
                        <div className="pb-approach-card-footer">
                          {item.card.footer.title && (
                            <p className="pb-approach-footer-title">
                              {item.card.footer.title}
                            </p>
                          )}

                          <div className="pb-approach-footer-row">
                            {item.card.footer.subtitle && (
                              <p className="pb-approach-footer-sub">
                                {item.card.footer.subtitle}
                              </p>
                            )}

                            {item.card.footer.linkText &&
                              item.card.footer.linkTo && (
                                <Link
                                  to={item.card.footer.linkTo}
                                  className="pb-approach-footer-link"
                                >
                                  <span className="pb-approach-footer-link-text">
                                    <span>{item.card.footer.linkText}</span>
                                    <span aria-hidden="true">→</span>
                                  </span>
                                  <span
                                    className="pb-approach-footer-osw"
                                    aria-hidden="true"
                                  />
                                </Link>
                              )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>

              {idx < items.length - 1 && (
                <hr className="pb-approach-divider" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlaybookApproach;