import React from 'react';
import './PlaybookCta.css';

const PlaybookCta = ({ cta }) => {
  if (!cta) return null;

  const { heading, subtext, steps = [], guarantee } = cta;

  return (
    <section className="cta-sec" aria-labelledby="cta-heading">
      <div className="cta-wrap">
        <header className="cta-head">
          <h2 id="cta-heading" className="cta-title">
            {heading}
          </h2>
          {subtext && <p className="cta-subtext">{subtext}</p>}
        </header>

        <div className="cta-steps">
          {steps.map((step, idx) => (
            <article key={step.id || idx} className="cta-step-card">
              <div className="cta-step-top">
                {step.badgeImage ? (
                  <img
                    src={step.badgeImage}
                    alt={step.badgeAlt || `Step ${step.number}`}
                    className="cta-step-img"
                  />
                ) : (
                  <span className="cta-step-num">{step.number}</span>
                )}
              </div>

              <h3 className="cta-step-title">{step.title}</h3>
              {step.description && (
                <p className="cta-step-desc">{step.description}</p>
              )}
            </article>
          ))}
        </div>

        {guarantee && (
          <div className="cta-banner">
            <p className="cta-banner-text">{guarantee}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlaybookCta;