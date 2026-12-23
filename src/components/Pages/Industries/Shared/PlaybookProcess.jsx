import React from 'react';
import './PlaybookProcess.css';

const ArrowBadge = ({ direction = 'right' }) => {
  const rotationMap = {
    right: '0deg',
    down: '90deg',
    left: '180deg',
    up: '-90deg',
  };

  return (
    <span
      className="pb-proc-arrow"
      style={{ transform: `rotate(${rotationMap[direction] || '0deg'})` }}
      aria-hidden="true"
    >
      <svg width="22" height="22" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="#19130D" />
        <path
          d="M7 12h10m-4-4 4 4-4 4"
          fill="none"
          stroke="#FFD046"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

const ProcessStepCard = ({ step, extraClass = '' }) => {
  if (!step) return null;

  return (
    <article className={`pb-proc-card ${extraClass}`}>
      <div className="pb-proc-card-head">
        <span className="pb-proc-num">{step.number}</span>
        <h3 className="pb-proc-card-title">{step.title}</h3>
      </div>

      <p className="pb-proc-card-desc">{step.description}</p>

      {step.includedLabel && (
        <p className="pb-proc-inc-label">{step.includedLabel}</p>
      )}

      {step.bullets && step.bullets.length > 0 && (
        <ul className="pb-proc-list">
          {step.bullets.map((bullet, idx) => (
            <li key={idx} className="pb-proc-list-item">
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

const PlaybookProcess = ({ processData }) => {
  if (!processData) return null;

  const {
    eyebrow,
    heading,
    subtext,
    setupTag,
    setupSteps = [],
    loopTag,
    loopSteps = [],
    loopConnectors = {},
    growthEngine,
    dailyPpc,
  } = processData;

  // Map loop steps by order: [3 (top-left), 4 (top-right), 5 (bottom-right), 6 (bottom-left)]
  const step3 = loopSteps[0];
  const step4 = loopSteps[1];
  const step5 = loopSteps[2];
  const step6 = loopSteps[3];

  return (
    <section className="pb-proc" aria-labelledby="pb-proc-heading">
      {/* Top Sawtooth Divider */}
      <div className="pb-proc-sawtooth" aria-hidden="true" />

      <div className="pb-proc-inner">
        {/* Dark Header */}
        <header className="pb-proc-header">
          {eyebrow && <p className="pb-proc-eyebrow">{eyebrow}</p>}
          <h2 id="pb-proc-heading" className="pb-proc-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-proc-subtext">{subtext}</p>}
        </header>

        {/* Cream Arched Main Panel */}
        <div className="pb-proc-panel">
          {/* Phase 1: First Audit and Setup */}
          {setupTag && (
            <div className="pb-proc-tag-row">
              <span className="pb-proc-phase-tag">{setupTag}</span>
            </div>
          )}

          <div className="pb-proc-setup-grid">
            <ProcessStepCard step={setupSteps[0]} />

            <div className="pb-proc-setup-mid">
              <span className="pb-proc-line-h" aria-hidden="true" />
              <ArrowBadge direction="right" />
              <span className="pb-proc-line-h" aria-hidden="true" />
            </div>

            <ProcessStepCard step={setupSteps[1]} />
          </div>

          {/* Phase 2: Then Listings, Ads, Launch and Scale */}
          {loopTag && (
            <div className="pb-proc-tag-row pb-proc-tag-row--loop">
              <span className="pb-proc-phase-tag">{loopTag}</span>
            </div>
          )}

          {/* 3x3 Loop Grid with Center Growth Engine Hub */}
          <div className="pb-proc-loop-grid">
            {/* Top-Left: Card 3 */}
            <ProcessStepCard step={step3} extraClass="pb-proc-area-c3" />

            {/* Top-Center: Daily PPC Connector (3 -> 4) */}
            <div className="pb-proc-conn pb-proc-conn--top pb-proc-area-k1">
              <span className="pb-proc-line-h" aria-hidden="true" />
              <span className="pb-proc-pill">
                {loopConnectors.top || 'Daily PPC'}
              </span>
              <ArrowBadge direction="right" />
              <span className="pb-proc-line-h" aria-hidden="true" />
            </div>

            {/* Top-Right: Card 4 */}
            <ProcessStepCard step={step4} extraClass="pb-proc-area-c4" />

            {/* Middle-Left: Weekly Profit Review Connector (6 -> 3) */}
            <div className="pb-proc-conn pb-proc-conn--left pb-proc-area-k4">
              <span className="pb-proc-line-v" aria-hidden="true" />
              <ArrowBadge direction="up" />
              <span className="pb-proc-pill">
                {loopConnectors.left || 'Weekly profit review'}
              </span>
              <span className="pb-proc-line-v" aria-hidden="true" />
            </div>

            {/* Center: Growth Engine Circular Core */}
            {growthEngine && (
              <div className="pb-proc-hub pb-proc-area-hub">
                <div className="pb-proc-core">
                  <span className="pb-proc-core-title">
                    {growthEngine.title}
                  </span>
                  <small className="pb-proc-core-sub">
                    {growthEngine.subtitle}
                  </small>
                </div>
              </div>
            )}

            {/* Middle-Right: Organic Rank Connector (4 -> 5) */}
            <div className="pb-proc-conn pb-proc-conn--right pb-proc-area-k2">
              <span className="pb-proc-line-v" aria-hidden="true" />
              <span className="pb-proc-pill">
                {loopConnectors.right || 'Organic rank'}
              </span>
              <ArrowBadge direction="down" />
              <span className="pb-proc-line-v" aria-hidden="true" />
            </div>

            {/* Bottom-Left: Card 6 */}
            <ProcessStepCard step={step6} extraClass="pb-proc-area-c6" />

            {/* Bottom-Center: Launch Connector (5 -> 6) */}
            <div className="pb-proc-conn pb-proc-conn--bottom pb-proc-area-k3">
              <span className="pb-proc-line-h" aria-hidden="true" />
              <ArrowBadge direction="left" />
              <span className="pb-proc-pill">
                {loopConnectors.bottom || 'Launch'}
              </span>
              <span className="pb-proc-line-h" aria-hidden="true" />
            </div>

            {/* Bottom-Right: Card 5 */}
            <ProcessStepCard step={step5} extraClass="pb-proc-area-c5" />
          </div>

          {/* Bottom Dark Card: Daily PPC */}
          {dailyPpc && (
            <div className="pb-proc-ppc-box">
              {dailyPpc.eyebrow && (
                <p className="pb-proc-ppc-eyebrow">{dailyPpc.eyebrow}</p>
              )}
              <h3 className="pb-proc-ppc-heading">{dailyPpc.heading}</h3>

              <div className="pb-proc-ppc-grid">
                {(dailyPpc.pillars || []).map((pillar) => (
                  <div key={pillar.number} className="pb-proc-ppc-item">
                    <span className="pb-proc-ppc-num">{pillar.number}</span>
                    <h4 className="pb-proc-ppc-title">{pillar.title}</h4>
                    <p className="pb-proc-ppc-desc">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PlaybookProcess;