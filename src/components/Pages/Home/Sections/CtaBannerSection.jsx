import React from 'react';
import SmartLink from './SmartLink';
import './CtaBannerSection.css';

const ctaData = {
  h: 'See what your brand could add in revenue and profit',
  p: 'Before you pay us anything, you\'ll know exactly what we\'d do, which team would run your account, and what it costs.',
  steps: [
    {
      id: 'step-1',
      n: '1',
      t: 'Apply for a marketing plan',
      d: 'Answer a few questions about your brand and goals.',
    },
    {
      id: 'step-2',
      n: '2',
      t: 'Receive your plan',
      d: 'An account audit, a 90-day roadmap, competitor gaps and 3 pricing options.',
    },
    {
      id: 'step-3',
      n: '3',
      t: 'Meet your team and start',
      d: 'We begin with the highest-impact work first.',
    },
  ],
  btn: {
    href: '/resources/free-marketing-plan',
    text: 'Get your free marketing plan',
  },
  g: 'If performance does not improve in 60 days, we refund our management fees.',
};

const CtaBannerSection = () => {
  return (
    <section className="home-cta-banner-section" aria-label={ctaData.btn.text}>
      <div className="cs-zz-top is-ivory" aria-hidden="true" />

      <div className="home-cta-banner-inner">
        <h2 className="home-cta-banner-title">
          See what your brand could{' '}
          <br />
          add in revenue and profit
        </h2>
        <p className="home-cta-banner-subtitle">{ctaData.p}</p>

        {/* 3 steps joined by a dashed line */}
        <ol className="home-cta-steps">
          {ctaData.steps.map((step) => (
            <li key={step.id} className="home-cta-step">
              <span className="home-cta-step-num">{step.n}</span>
              <b className="home-cta-step-title">{step.t}</b>
              <span className="home-cta-step-desc">{step.d}</span>
            </li>
          ))}
        </ol>

        <SmartLink to={ctaData.btn.href} className="home-cta-banner-btn">
          {ctaData.btn.text}
        </SmartLink>

        <p className="home-cta-guarantee">{ctaData.g}</p>
      </div>
    </section>
  );
};

export default CtaBannerSection;
