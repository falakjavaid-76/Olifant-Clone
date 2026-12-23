import React from 'react';
import { Link } from 'react-router-dom';
import './tools.css';

const TOOLS_LIST = [
  {
    id: 'tacos',
    title: 'TACoS calculator',
    description:
      'Enter ad spend, ad sales and total sales to see how much of your revenue goes to ads and whether organic sales are growing.',
    actionLabel: 'Use calculator',
    to: '/tools/amazon-tacos-calculator',
    badgeClass: 'tools-icon-badge--tacos',
    icon: (
      <img
        src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6979d888e761e4be3041a30f_Frame-2.svg"
        loading="lazy"
        alt=""
        className="image-fit-cover"
      />
    ),
  },
  {
    id: 'acos',
    title: 'ACoS calculator',
    description:
      'Enter ad spend and ad sales to get your ACoS and ROAS, then add your margin to see your break-even ACoS.',
    actionLabel: 'Use calculator',
    to: '/tools/amazon-acos-calculator',
    badgeClass: 'tools-icon-badge--acos',
    icon: (
      <img
        src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6979e391b49ec17bc20612b3_Frame.svg"
        loading="lazy"
        alt=""
        className="image-fit-cover"
      />
    ),
  },
  {
    id: 'roas',
    title: 'ROAS calculator',
    description:
      'Get your ROAS and ACoS from ad spend and ad sales, then the break-even ROAS your margin can afford.',
    actionLabel: 'Use calculator',
    to: '/tools/amazon-roas-calculator',
    badgeClass: 'tools-icon-badge--roas',
    icon: (
      <img
        src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6979d88805aea13fdbe5beba_Frame.svg"
        loading="lazy"
        alt=""
        className="image-fit-cover"
      />
    ),
  },
  {
    id: 'keyword',
    title: 'Keyword research tool',
    description:
      'Find the Amazon searches worth targeting in your listings and PPC campaigns.',
    actionLabel: 'Use tool',
    to: '/tools/amazon-keyword-research-tool',
    badgeClass: 'tools-icon-badge--keyword',
    icon: (
      <img
        src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6979d888608b92bfcec21c5c_Frame-1.svg"
        loading="lazy"
        alt=""
        className="image-fit-cover"
      />
    ),
  },
];

const Tools = () => {
  return (
    <section className="tools-page">
      <div className="tools-container">
        <header className="tools-header">
          <h1 className="tools-title">Free Amazon seller tools and calculators</h1>
          <p className="tools-subtitle">
            The ACoS, TACoS and ROAS calculators and the keyword research tool our specialists use on the Amazon accounts we manage. Free to use, no signup.
          </p>
        </header>

        <div className="tools-grid">
          {TOOLS_LIST.map((tool) => (
            <Link key={tool.id} to={tool.to} className="tool-card">
              <div className={`tools-icon-badge ${tool.badgeClass}`} aria-hidden="true">
                {tool.icon}
              </div>

              <h2 className="tool-card-title">{tool.title}</h2>
              <p className="tool-card-desc">{tool.description}</p>

              <div className="tool-card-footer">
                <span className="tool-free-pill">Free</span>
                <span className="tool-action-link">
                  <span className="tool-action-label">{tool.actionLabel}</span>
                  <svg
                    className="rs-osw-svg"
                    viewBox="0 0 153 4"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M70.96 0C72.83 0 74.68 0 76.5 0C78.32 0 80.17 0 82.04 0C122.4 0 146.16 2.67 153 4C135.26 2.5 114.19 1.5 82.04 1.5C80.18 1.5 78.34 1.51 76.5 1.52C74.66 1.51 72.82 1.5 70.96 1.5C38.81 1.5 17.74 2.5 0 4C6.84 2.67 30.6 0 70.96 0Z" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Sawtooth Gold CTA Banner */}
      <div className="tools-cta-wrapper">
        <div className="tools-sawtooth tools-sawtooth--top" aria-hidden="true" />

        <div className="tools-cta-banner">
          <div className="tools-cta-inner">
            <div className="tools-cta-content">
              <h2 className="tools-cta-title">
                Want our specialists to run these numbers on your account?
              </h2>
              <p className="tools-cta-desc">
                Get a free marketing plan in 24 hours: where your Amazon account loses money, what to fix first and the results you can expect.
              </p>
              <Link to="/resources/free-marketing-plan" className="tools-cta-btn">
                Get your free marketing plan
              </Link>
            </div>

            <div className="tools-cta-art">
              <img
                src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/694a8636cba6f631b6909f88_illustration.avif"
                alt="Olifant specialists sliding down a marketing growth swirl"
                className="tools-slide-illustration"
              />
            </div>
          </div>
        </div>

        <div className="tools-sawtooth tools-sawtooth--bottom" aria-hidden="true" />
      </div>
    </section>
  );
};

export default Tools;