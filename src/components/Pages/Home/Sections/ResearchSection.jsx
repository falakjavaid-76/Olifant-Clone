import React from 'react';
import SmartLink from './SmartLink';
import { ArrowIcon } from './icons';
import './ResearchSection.css';

const researchData = {
  label: 'Olifant Digital Research',
  h2: 'Every decision starts with research',
  p: [
    'We publish benchmarks from the Amazon accounts we manage, anonymized and aggregated.',
    'We combine them with your margins to set the ACoS targets, bids and budgets in your account.',
  ],
  upd: 'Last updated November 2026',
  feat: {
    href: '#',
    k: 'Flagship study',
    h: 'Amazon advertising benchmarks 2026',
    p: 'CTR, conversion rate, CPC and ACoS from the accounts we manage, broken down by region, match type and placement.',
    btn: 'Read the benchmarks',
    metrics: [
      {
        v: '21.0%',
        l: 'ACoS across $671,757 in US ad spend in one month',
      },
      {
        v: '8.05%',
        l: 'median conversion rate on ad clicks',
      },
      {
        v: '2.02x',
        l: 'higher conversion at the top of search than on product pages',
      },
    ],
  },
  cards: [
    {
      id: 'reduce-amazon-acos',
      href: '#',
      k: 'Amazon PPC',
      t: 'Where Amazon ad budgets leak',
      stat: 'Only 4.8%',
      desc: 'of budget went to search terms with 10+ clicks and no sale in the median account we manage.',
      more: 'Read the study',
    },
    {
      id: 'amazon-keyword-research',
      href: '#',
      k: 'Amazon PPC',
      t: 'Which Amazon searches actually sell',
      stat: '1 in 3',
      desc: 'converting searches was first found by an automatic campaign.',
      more: 'Read the study',
    },
    {
      id: 'amazon-ppc-campaign-architecture',
      href: '#',
      k: 'Amazon PPC',
      t: 'How campaign structure changes ACoS',
      stat: '24% vs 65%',
      desc: 'ACoS of the best quarter of campaigns against the worst quarter in the median account.',
      more: 'Read the study',
    },
  ],
  flow: [
    {
      n: '1',
      t: 'Data',
      d: 'Anonymized benchmarks from the Amazon accounts we manage, with every study dated.',
    },
    {
      n: '2',
      t: 'Olifant AI',
      d: 'Our in-house platform checks every Amazon account daily against your contribution margin target.',
    },
    {
      n: '3',
      t: 'Decisions',
      d: 'Your specialists review what Olifant AI surfaces and act on it the same day.',
    },
  ],
  cta: [
    {
      href: '/resources/research',
      text: 'See our research',
    },
    {
      href: '/tech',
      text: 'How Olifant AI works',
    },
  ],
};

const ResearchSection = () => {
  const { feat } = researchData;

  return (
    <section className="home-research-section">
      <div className="cs-zz-top is-sand" aria-hidden="true" />

      <div className="home-research-container">
        {/* Header */}
        <div className="home-research-header">
          <span className="home-eyebrow">{researchData.label}</span>
          <h2 className="home-h2">{researchData.h2}</h2>
          <p className="home-lead home-research-subtitle">
            {researchData.p[0]}{' '}
            <br />
            {researchData.p[1]}
          </p>
          <p className="home-research-updated">{researchData.upd}</p>
        </div>

        {/* Flagship dark card (whole card is the link) */}
        <SmartLink to={feat.href} className="home-flagship-card">
          <span className="home-flagship-left">
            <span className="home-flagship-badge">{feat.k}</span>
            <h3 className="home-flagship-heading">{feat.h}</h3>
            <span className="home-flagship-desc">{feat.p}</span>
            <span className="home-flagship-btn">
              {feat.btn}
              <ArrowIcon size={16} />
            </span>
          </span>

          <span className="home-flagship-metrics">
            {feat.metrics.map((metric) => (
              <span key={metric.v} className="home-flagship-metric">
                <span className="home-flagship-stat">{metric.v}</span>
                <span className="home-flagship-metric-desc">{metric.l}</span>
              </span>
            ))}
          </span>
        </SmartLink>

        {/* 3 PPC study cards (whole card is the link) */}
        <div className="home-ppc-grid">
          {researchData.cards.map((study) => (
            <SmartLink key={study.id} to={study.href} className="home-ppc-card">
              <span className="home-ppc-tag">{study.k}</span>
              <h3 className="home-ppc-card-title">{study.t}</h3>
              <span className="home-ppc-stat">{study.stat}</span>
              <span className="home-ppc-desc">{study.desc}</span>
              <span className="home-ppc-link">
                {study.more}
                <ArrowIcon size={16} />
              </span>
            </SmartLink>
          ))}
        </div>

        {/* 1 Data / 2 Olifant AI / 3 Decisions */}
        <div className="home-workflow-grid">
          {researchData.flow.map((step) => (
            <div key={step.n} className="home-workflow-item">
              <div className="home-workflow-head">
                <span className="home-workflow-num">{step.n}</span>
                <h3 className="home-workflow-title">{step.t}</h3>
              </div>
              <p className="home-workflow-desc">{step.d}</p>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="home-research-actions">
          <SmartLink to={researchData.cta[0].href} className="home-dark-pill-btn">
            {researchData.cta[0].text}
            <ArrowIcon size={16} />
          </SmartLink>
          <SmartLink to={researchData.cta[1].href} className="home-light-pill-btn">
            {researchData.cta[1].text}
            <ArrowIcon size={16} />
          </SmartLink>
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
