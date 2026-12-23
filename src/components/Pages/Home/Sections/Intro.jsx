import React from 'react';
import SmartLink from './SmartLink';
import './Intro.css';

const heroData = {
  sub: [
    'Every product gets its own growth plan, built on its margin.',
    'Tell us your goals, and we\'ll show you how to get there.',
  ],
  cta: 'Get your free marketing plan',
  ctaHref: '/free-marketing-plan',
  no: 'Free and no obligation.',
  badges: [
    {
      href: 'https://clutch.co/profile/olifant-digital-full-service-amazon-agency',
      src: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba20860faf3892e18730_5-192w.webp',
      alt: 'Rated 5.0 on Clutch',
    },
    {
      href: 'https://advertising.amazon.com/partners/directory/details/amzn1.ads1.ma1.cyppp16t1fe16evnc2dtabdrh/Olifant-Digital-LLC',
      src: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba222c1f2a17803e3c8b_amz-ads-badge-clean-192w.webp',
      alt: 'Amazon Ads Partner',
    },
  ],
};

const Intro = () => {
  return (
    <section className="home-intro-section">
      <div className="home-intro-container">
        <h1 className="home-intro-heading">
          The full-service Amazon agency that grows{' '}
          <br />
          your sales without giving up profit
        </h1>

        <p className="home-intro-subtext">
          {heroData.sub[0]}{' '}
          <br />
          {heroData.sub[1]}
        </p>

        <div className="home-intro-cta-wrap">
          <SmartLink to={heroData.ctaHref} className="home-intro-btn">
            {heroData.cta}
          </SmartLink>
        </div>

        <p className="home-intro-guarantee">{heroData.no}</p>

        <div className="home-intro-trust">
          {heroData.badges.map((badge, index) => (
            <React.Fragment key={badge.alt}>
              {index > 0 && <span className="home-intro-trust-sep" aria-hidden="true" />}
              <SmartLink to={badge.href} className="home-intro-badge" aria-label={badge.alt}>
                <img src={badge.src} alt={badge.alt} loading="lazy" />
              </SmartLink>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Intro;
