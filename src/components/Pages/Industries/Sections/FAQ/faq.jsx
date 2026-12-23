import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './faq.css';

// Paste Alex Stoykov avatar image URL here
const ALEX_AVATAR_URL = 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif';

const FAQ_ITEMS = [
  {
    id: 'need-experience',
    question: 'Does an Amazon agency need experience in my category?',
    answerParts: [
      'Yes. Every Amazon category has its own ad costs, buyer behavior, compliance rules and keyword landscape. An agency that has already run accounts in your category knows which claims get flagged, what bids convert and how to structure variations and restock timing from day one.',
    ],
  },
  {
    id: 'what-to-look-for',
    question: 'What should a CPG brand look for in an Amazon agency?',
    answerParts: [
      'Look for proven category data, focus on TACoS and net profit rather than vanity ROAS, full-service execution across PPC, listings, A+ content and inventory planning, and transparent benchmarks from real brands they manage.',
    ],
  },
  {
    id: 'which-industries',
    question: 'Which industries does Olifant Digital work with on Amazon?',
    answerParts: [
      'We have Amazon experience in most niches. The 9 categories where we manage the most brands are supplements and health, beauty and personal care, food and beverage, pet products, home and kitchen, sports and outdoors, fashion and accessories, and electronics and tech. We also have a playbook for baby and kids brands, and we run accounts in gifts, toys, lawn and garden, office supplies and more.',
    ],
  },
  {
    id: 'most-expensive-ads',
    question: 'Which Amazon category has the most expensive ads?',
    answerParts: [
      'Of the categories we manage, supplements and health, with a median CPC of $2.33 in September 2026. Fashion and accessories had the cheapest clicks at $0.63, but also the lowest ad conversion, 3.3%.',
    ],
  },
  {
    id: 'good-acos',
    question: 'What is a good ACoS for my category?',
    answerParts: [
      'It depends on your margin. Our September 2026 medians range from 18.4% in electronics and tech to 56.9% in beauty; but a beauty brand with strong repeat orders can be profitable at an ACoS that would lose money for a one-time purchase. That is why we set ACoS and TACoS targets for each product separately.',
    ],
  },
  {
    id: 'outside-9-categories',
    question: 'Do you work with brands outside these 9 categories?',
    answerParts: [
      'Yes. The 9 playbooks are the categories where we have the most experience. For other categories we start with an audit of your account and your competitors, and tell you honestly whether we are a good fit.',
    ],
  },
  {
    id: 'service-different',
    question: 'Is the service different by industry?',
    answerParts: [
      'Every brand gets the same full account management: PPC, listings, A+ content, stock and account health. The strategy is built per brand, from your unit economics and your goal: faster growth, more profit or profitable growth. Keywords, claims, images, bids, promotions and stock timing then follow the rules and buying habits of your category.',
    ],
  },
  {
    id: 'how-long-results',
    question: 'How long until results on Amazon?',
    answerParts: [
      'For brands already selling, the first changes show in weeks. For a new launch, across our managed accounts, ads settle in 30 to 60 days and organic rank takes 60 to 90 days.',
    ],
  },
  {
    id: 'how-to-start',
    question: 'How do I get started?',
    answerParts: [
      'Request a ',
      { label: 'free marketing plan', to: '/resources/free-marketing-plan' },
      '. We review your account and category, and show you what we would change, the ad budget and the team who would run it.',
    ],
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(-1);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className="ind-faq" aria-labelledby="ind-faq-heading">
      <div className="ind-faq-inner">
        <header className="ind-faq-header">
          <h2 id="ind-faq-heading" className="ind-faq-title">
            Frequently asked questions about Amazon agencies by industry
          </h2>
          <p className="ind-faq-subtitle">
            Don&apos;t see your question? We&apos;ll cover it during your free Amazon marketing plan.
          </p>
        </header>

        <div className="ind-faq-layout">
          {/* Left Accordion */}
          <div className="ind-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.id} className="ind-faq-item">
                  <button
                    type="button"
                    className="ind-faq-trigger"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="ind-faq-question">{item.question}</span>
                    <span className="ind-faq-icon" aria-hidden="true">
                      {isOpen ? '×' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="ind-faq-answer">
                      {item.answerParts.map((part, partIdx) =>
                        typeof part === 'string' ? (
                          <React.Fragment key={partIdx}>{part}</React.Fragment>
                        ) : (
                          <Link
                            key={partIdx}
                            to={part.to}
                            className="ind-faq-inline-link"
                          >
                            {part.label}
                          </Link>
                        )
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Sticky CTA Card */}
          <aside className="ind-faq-sidebar">
            <div className="ind-faq-cta-card">
              <div className="ind-faq-avatar-wrap">
                {ALEX_AVATAR_URL && (
                  <img
                    src={'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif'}
                    alt="Alex Stoykov, CEO at Olifant Digital"
                    className="ind-faq-avatar"
                  />
                )}
              </div>

              <h3 className="ind-faq-person-name">Alex Stoykov</h3>
              <p className="ind-faq-person-role">CEO @ Olifant Digital</p>

              <h4 className="ind-faq-card-heading">Want a plan for your category?</h4>
              <p className="ind-faq-card-desc">
                Work with a team that already runs brands in your category and judges every product on profit.
              </p>

              <Link to="/resources/free-marketing-plan" className="ind-faq-cta-btn">
                Get your free marketing plan
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Faq;