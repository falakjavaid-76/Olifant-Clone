import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookRelated.css';

const PlaybookRelated = ({ related }) => {
  if (!related) return null;

  const {
    eyebrow,
    servicesHeading,
    services = [],
    guidesHeading,
    guides = [],
    otherIndustries,
  } = related;

  return (
    <section className="rel-sec" aria-labelledby="rel-services-heading">
      <div className="rel-wrap">
        {eyebrow && <p className="rel-eyebrow">{eyebrow}</p>}

        {servicesHeading && (
          <h2 id="rel-services-heading" className="rel-title">
            {servicesHeading}
          </h2>
        )}

        {services.length > 0 && (
          <div className="rel-grid">
            {services.map((item, idx) => (
              <Link
                key={item.id || idx}
                to={item.to}
                className="rel-card"
              >
                {item.badge && <span className="rel-badge">{item.badge}</span>}
                <h3 className="rel-card-title">{item.title}</h3>
                {item.description && (
                  <p className="rel-card-desc">{item.description}</p>
                )}
                <span className="rel-cta">
                  <span>{item.ctaLabel || 'Learn more'}</span>
                  <span className="rel-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}

        {guidesHeading && (
          <h3 className="rel-guides-title">{guidesHeading}</h3>
        )}

        {guides.length > 0 && (
          <div className="rel-grid">
            {guides.map((item, idx) => (
              <Link
                key={item.id || idx}
                to={item.to}
                className="rel-card"
              >
                {item.badge && <span className="rel-badge">{item.badge}</span>}
                <h4 className="rel-card-title">{item.title}</h4>
                {item.description && (
                  <p className="rel-card-desc">{item.description}</p>
                )}
                <span className="rel-cta">
                  <span>{item.ctaLabel || 'Read the guide'}</span>
                  <span className="rel-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}

        {otherIndustries && (otherIndustries.items || []).length > 0 && (
          <nav
            aria-label={otherIndustries.label || 'Other industries'}
            className="rel-industries"
          >
            {otherIndustries.label && (
              <span className="rel-industries-label">
                {otherIndustries.label}
              </span>
            )}
            <div className="rel-pills">
              {otherIndustries.items.map((ind, idx) => (
                <Link
                  key={ind.id || idx}
                  to={ind.to}
                  className={`rel-pill ${ind.highlight ? 'is-highlight' : ''}`}
                >
                  {ind.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </section>
  );
};

export default PlaybookRelated;