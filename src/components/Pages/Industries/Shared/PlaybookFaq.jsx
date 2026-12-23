import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './PlaybookFaq.css';

const PlaybookFaq = ({ faq }) => {
  const [openId, setOpenId] = useState(null);

  if (!faq) return null;

  const { heading, subtext, items = [], sideCard } = faq;

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="faq-sec" aria-labelledby="faq-heading">
      <div className="faq-wrap">
        <header className="faq-head">
          <h2 id="faq-heading" className="faq-title">
            {heading}
          </h2>
          {subtext && <p className="faq-subtext">{subtext}</p>}
        </header>

        <div className="faq-layout">
          <div className="faq-list">
            {items.map((item, idx) => {
              const id = item.id || idx;
              const isOpen = openId === id;

              return (
                <div
                  key={id}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(id)}
                  >
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-panel">
                      <p className="faq-answer">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {sideCard && (
            <aside className="faq-card" aria-label="Founder call to action">
              {sideCard.avatar && (
                <img
                  src={sideCard.avatar}
                  alt={sideCard.name || 'Alex Stoykov'}
                  className="faq-avatar"
                />
              )}

              {(sideCard.name || sideCard.role) && (
                <div className="faq-author">
                  {sideCard.name && (
                    <span className="faq-author-name">{sideCard.name}</span>
                  )}
                  {sideCard.role && (
                    <span className="faq-author-role">{sideCard.role}</span>
                  )}
                </div>
              )}

              {sideCard.heading && (
                <h3 className="faq-card-title">{sideCard.heading}</h3>
              )}

              {sideCard.description && (
                <p className="faq-card-desc">{sideCard.description}</p>
              )}

              {sideCard.buttonLabel && sideCard.to && (
                <Link to={sideCard.to} className="faq-btn">
                  <span>{sideCard.buttonLabel}</span>
                </Link>
              )}
            </aside>
          )}
        </div>
      </div>
    </section>
  );
};

export default PlaybookFaq;