import React from 'react';
import SmartLink from './SmartLink';
import { ArrowIcon } from './icons';
import './WhyOlifant.css';

const whyData = {
  label: 'Why Olifant Digital',
  h2: 'Why brands selling on Amazon choose Olifant Digital',
  defPre: 'Olifant Digital is a ',
  defHref: '/amazon-services/account-management',
  defLink: 'full-service Amazon agency',
  defPost: ' in New York. We run your Amazon account end to end: Amazon PPC, listing optimization, Amazon SEO, inventory and account health, from $2,000 per month, month to month.',
  cards: [
    {
      id: 'card-01',
      n: '01',
      h: 'Experienced specialists on your account',
      p: 'Every client gets a dedicated team built around the services they hire us for: an account manager, PPC specialist, designer and copywriter, each with 7+ years in their field. You talk to them directly on Slack.',
      href: '/about',
      link: 'Meet the company',
      quote: null,
    },
    {
      id: 'card-02',
      n: '02',
      h: 'A written plan before you sign',
      p: 'Before you sign, you get a written plan: what we fix first, the targets and the timeline. Every weekly update then shows what we changed and what comes next.',
      href: '/resources/free-marketing-plan',
      link: 'Get your free plan',
      quote: null,
    },
    {
      id: 'card-03',
      n: '03',
      h: 'A strategy for every product',
      p: 'Each product gets its own plan, built on its margin, organic rank and stock. We track sales, ACoS and TACoS against the goals we agree with you. Your specialists review your account daily with Olifant AI, and what already works stays.',
      href: '#',
      link: 'Read the HakaLife case study',
      quote: {
        text: '“They’ve shown genuine interest in our profitability rather than driving up ad spend.”',
        img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba25f9cdf11ef92980be_andrew_casey_hakalife__3x_132-88w.webp',
        alt: 'Andrew Casey',
        name: 'Andrew Casey',
        role: 'Co-Founder & CEO at HakaLife, on Clutch',
      },
    },
    {
      id: 'card-04',
      n: '04',
      h: 'Always know what changed and why',
      p: 'Weekly reports and a direct Slack channel with your team. When results go up, we tell you why. When they dip, we tell you why and what we are changing.',
      href: '#',
      link: 'Read the Ekster case study',
      quote: {
        text: '“Their team is always one step ahead, proactively monitoring performance and making smart optimizations without us having to ask or micromanage.”',
        img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba26d80ac892cbbe41fd_olivier_momma_ekter_3x_132-88w.webp',
        alt: 'Olivier Momma',
        name: 'Olivier Momma',
        role: 'Founder & Creative Director at Ekster',
      },
    },
  ],
  founder: {
    img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af0e1fe84412031939108be_alex-stoykov-founder-192.webp',
    alt: 'Alex Stoykov, Founder and CEO of Olifant Digital',
    q: '“My name and my reputation are on every brand we work with, so I hold our work to the highest standard there is.”',
    name: 'Alex Stoykov',
    role: ', Founder and CEO, Olifant Digital',
    links: [
      {
        href: 'https://www.linkedin.com/in/alex-stoykov/',
        text: 'LinkedIn',
      },
      {
        href: '/about',
        text: 'Read my letter',
      },
    ],
  },
};

const WhyOlifant = () => {
  return (
    <section className="why-olifant-section">
      <div className="cs-zz-top" aria-hidden="true" />

      <div className="why-olifant-container">
        {/* Header */}
        <div className="why-olifant-header">
          <span className="why-olifant-eyebrow">{whyData.label}</span>
          <h2 className="why-olifant-title">
            Why brands selling on{' '}
            <br />
            Amazon choose Olifant Digital
          </h2>
          <p className="why-olifant-subtext">
            {whyData.defPre}
            <SmartLink to={whyData.defHref} className="why-def-link">
              {whyData.defLink}
            </SmartLink>
            {whyData.defPost}
          </p>
        </div>

        {/* 2x2 cards - each whole card is one link */}
        <div className="why-olifant-grid">
          {whyData.cards.map((card) => (
            <SmartLink key={card.id} to={card.href} className="why-card">
              <span className="why-card-num">{card.n}</span>
              <h3 className="why-card-heading">{card.h}</h3>
              <p className="why-card-text">{card.p}</p>

              {card.quote ? (
                <figure className="why-quote-box">
                  <span className="why-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <blockquote className="why-quote-text">{card.quote.text}</blockquote>
                  <figcaption className="why-author-row">
                    <img
                      src={card.quote.img}
                      alt={card.quote.alt}
                      className="why-avatar-circle"
                      loading="lazy"
                    />
                    <span className="why-author-meta">
                      <b className="why-author-name">{card.quote.name}</b>
                      <span className="why-author-role">{card.quote.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ) : (
                <span className="why-quote-box is-empty" aria-hidden="true" />
              )}

              <span className="why-gold-link">
                {card.link}
                <ArrowIcon size={15} />
              </span>
            </SmartLink>
          ))}
        </div>

        {/* Founder strip */}
        <div className="why-founder-strip">
          <img
            src={whyData.founder.img}
            alt={whyData.founder.alt}
            className="why-founder-avatar"
            loading="lazy"
          />
          <div className="why-founder-content">
            <p className="why-founder-quote">{whyData.founder.q}</p>
            <p className="why-founder-meta">
              <b>{whyData.founder.name}</b>
              {whyData.founder.role}
              {whyData.founder.links.map((link) => (
                <React.Fragment key={link.text}>
                  {' \u00b7 '}
                  <SmartLink to={link.href} className="why-founder-link">
                    {link.text}
                  </SmartLink>
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyOlifant;
