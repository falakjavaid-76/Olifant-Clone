import React from 'react';
import SmartLink from './SmartLink';
import { ArrowIcon } from './icons';
import './AmazonServicesSection.css';

const servicesData = {
  label: 'What we do',
  h2: 'Amazon services we run for you',
  pPre: 'Every service is managed by in-house specialists with 7+ years of experience, supported by ',
  pHref: '/tech',
  pLink: 'Olifant AI',
  pPost: ', our own platform that spots opportunities, catches issues and helps us act faster.',
  cards: [
    {
      id: 'amazon-account-management',
      href: '/amazon-services/account-management',
      h: 'Amazon Account Management',
      p: 'Our experts run your whole Amazon account: ads, listings, catalog, inventory and reporting, with a clear growth plan every month.',
    },
    {
      id: 'amazon-ppc',
      href: '/amazon-advertising/ppc',
      h: 'Amazon PPC',
      p: 'A dedicated PPC specialist optimizes your ad account daily, based on your goals and focused on profitable growth.',
    },
    {
      id: 'amazon-dsp',
      href: '/amazon-advertising/dsp',
      h: 'Amazon DSP',
      p: 'Display and video ads on and off Amazon that retarget shoppers who viewed your products and reach new buyers with Amazon\'s shopper data.',
    },
    {
      id: 'amazon-listing-optimization',
      href: '/amazon-services/listing-optimization',
      h: 'Amazon Listing Optimization',
      p: 'Titles, bullets, images and A+ Content written to rank and convert, so the traffic you pay for turns into more sales.',
    },
    {
      id: 'amazon-seo',
      href: '/amazon-services/seo',
      h: 'Amazon SEO',
      p: 'Keyword research, listing updates and rank tracking that move your products up in organic search, so more of your sales come without paying for the click.',
    },
    {
      id: 'amazon-brand-management',
      href: '/amazon-services/brand-management',
      h: 'Amazon Brand Management',
      p: 'Brand Registry, Brand Store, pricing and reseller control, so your brand looks and sells the way it should.',
    },
    {
      id: 'vendor-central',
      href: '/amazon-services/vendor-central-management',
      h: 'Vendor Central',
      p: 'For brands selling to Amazon as a vendor: catalog, POs, chargebacks, retail analytics and advertising, run by the same team.',
    },
    {
      id: 'amazon-product-launch',
      href: '/amazon-services/product-launch',
      h: 'Amazon Product Launch',
      p: 'Listings, launch ads and a ranking plan for new products.',
    },
    {
      id: 'amazon-account-audit',
      href: '/amazon-services/account-audit',
      h: 'Amazon Account Audit',
      p: 'A deep review of your ads, listings and account health, with a clear list of what is costing you sales and how to fix it.',
    },
  ],
  wm: {
    h: 'Three ways to work with us',
    p: 'We review your account first and recommend the right fit.',
  },
  ways: [
    {
      id: 'way-1',
      eb: '01 · Expert guidance',
      h: 'Consulting',
      href: '/amazon-services/consulting',
      p: 'Our Amazon specialists work with your team on whatever you need, from PPC and account strategy to launches and inventory planning, with as many sessions as your brand needs.',
      fit: 'pre-launch brands, and brands with their own Amazon team that want expert help',
      full: false,
    },
    {
      id: 'way-2',
      eb: '02 · Ads only',
      h: 'Amazon PPC management',
      href: '/amazon-advertising/ppc',
      p: 'Your PPC specialist manages every Amazon ad format around the goal you set: more revenue, a lower ACoS or higher profit. You get a report every week.',
      fit: 'brands that handle listings and operations in house and want specialists on their ads',
      full: false,
    },
    {
      id: 'way-3',
      eb: '03 · Done for you',
      h: 'Full-service management',
      href: '/amazon-services/account-management',
      p: 'Your dedicated Amazon team runs the whole account: strategy, PPC, listings, A+ Content, promotions, inventory and Seller Central cases. You get an update every week on Slack or email.',
      fit: 'brands that want our Amazon team running the account end to end, including brands new to Amazon',
      full: true,
    },
  ],
  off: {
    text: 'Not sure which option fits your brand?',
    links: [
      {
        href: '/services',
        text: 'See all services',
      },
      {
        href: '/resources/free-marketing-plan',
        text: 'Get your free marketing plan',
      },
    ],
  },
};

const AmazonServicesSection = () => {
  return (
    <section className="home-services-section">
      <div className="cs-zz-top is-dark" aria-hidden="true" />

      <div className="home-services-container">
        {/* Part 1: Header */}
        <div className="home-services-header">
          <span className="home-eyebrow">{servicesData.label}</span>
          <h2 className="home-h2">{servicesData.h2}</h2>
          <p className="home-lead home-services-subtitle">
            {servicesData.pPre}
            <SmartLink to={servicesData.pHref} className="home-services-inline-link">
              {servicesData.pLink}
            </SmartLink>
            {servicesData.pPost}
          </p>
        </div>

        {/* Part 1: 3 x 3 services - one bordered box, each whole card is a link */}
        <div className="home-services-grid">
          {servicesData.cards.map((service) => (
            <SmartLink key={service.id} to={service.href} className="home-service-card">
              <span className="home-service-card-top">
                <h3 className="home-service-card-title">{service.h}</h3>
                <p className="home-service-card-desc">{service.p}</p>
              </span>

              <span className="home-service-arrow" aria-hidden="true">
                <ArrowIcon size={22} />
              </span>
            </SmartLink>
          ))}
        </div>

        {/* Part 2: Three ways to work with us */}
        <div className="home-ways-block">
          <div className="home-ways-header">
            <h3 className="home-ways-title">{servicesData.wm.h}</h3>
            <p className="home-ways-subtitle">{servicesData.wm.p}</p>
          </div>

          <div className="home-ways-grid">
            {servicesData.ways.map((way) => (
              <div
                key={way.id}
                className={`home-way-card ${way.full ? 'is-featured' : ''}`}
              >
                <span className="home-way-tag">{way.eb}</span>
                <h4 className="home-way-title">
                  {way.href ? (
                    <SmartLink to={way.href} className="home-way-title-link">
                      {way.h}
                    </SmartLink>
                  ) : (
                    way.h
                  )}
                </h4>
                <p className="home-way-desc">{way.p}</p>
                <p className="home-way-best-for">
                  <strong>Best for:</strong> {way.fit}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="home-off-amazon-bar">
            <p className="home-off-amazon-text">{servicesData.off.text}</p>

            <div className="home-off-amazon-actions">
              <SmartLink to={servicesData.off.links[0].href} className="home-off-amazon-link">
                {servicesData.off.links[0].text}
              </SmartLink>
              <SmartLink to={servicesData.off.links[1].href} className="home-off-amazon-btn">
                {servicesData.off.links[1].text}
                <ArrowIcon size={16} />
              </SmartLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmazonServicesSection;
