import React from 'react';
import SmartLink from './SmartLink';
import { ArrowIcon } from './icons';
import './IndustriesSection.css';

const industriesData = {
  label: 'Industries',
  h2: 'Amazon experience in your category',
  sub: 'We work with brands in most Amazon categories. Here are a few, with recent case studies and the plan we use for each.',
  cards: [
    {
      id: 'supplements',
      href: '/industries/supplements',
      h: 'Amazon agency for supplements and health',
      b: 'Eleva Nutrition, HakaLife',
    },
    {
      id: 'beauty-personal-care',
      href: '/industries/beauty-personal-care',
      h: 'Amazon agency for beauty and skincare',
      b: 'Onsen Secret, Beauty by Earth',
    },
    {
      id: 'food-beverage',
      href: '/industries/food-beverage',
      h: 'Amazon agency for food and beverage',
      b: 'MatchaBar, Balanced Tiger',
    },
    {
      id: 'sports-outdoors',
      href: '/industries/sports-outdoors',
      h: 'Amazon agency for sports and outdoors',
      b: 'Wedge Guys, Elite Jumps',
    },
    {
      id: 'fashion-accessories',
      href: '/industries/fashion-accessories',
      h: 'Amazon agency for fashion and accessories',
      b: 'Ekster, Bullstrap',
    },
    {
      id: 'electronics',
      href: '/industries/electronics',
      h: 'Amazon agency for electronics and tech',
      b: 'AYO',
    },
    {
      id: 'pet',
      href: '/industries/pet',
      h: 'Amazon agency for pet products',
      b: 'Coat Defense',
    },
    {
      id: 'home-kitchen',
      href: '/industries/home-kitchen',
      h: 'Amazon agency for home and kitchen',
      b: 'Rainbow Chalk',
    },
  ],
  more: 'Don\'t see your category? We likely work in it too.',
  moreLink: {
    href: '/resources/free-marketing-plan',
    text: 'Tell us about your brand',
  },
};

const IndustriesSection = () => {
  return (
    <section className="home-ind-section">
      <div className="home-ind-container">
        <span className="home-eyebrow">{industriesData.label}</span>
        <h2 className="home-h2">{industriesData.h2}</h2>
        <p className="home-lead home-ind-sub">{industriesData.sub}</p>

        {/* 4 x 2 - one bordered box, each whole cell is a link */}
        <div className="home-ind-grid">
          {industriesData.cards.map((card) => (
            <SmartLink key={card.id} to={card.href} className="home-ind-card">
              <span className="home-ind-card-text">
                <span className="home-ind-card-title">{card.h}</span>
                <span className="home-ind-card-brands">{card.b}</span>
              </span>
              <span className="home-ind-card-arrow" aria-hidden="true">
                <ArrowIcon size={20} />
              </span>
            </SmartLink>
          ))}
        </div>

        <p className="home-ind-more">
          {industriesData.more}
          <br />
          <SmartLink to={industriesData.moreLink.href} className="home-ind-more-link">
            {industriesData.moreLink.text}
          </SmartLink>
        </p>
      </div>
    </section>
  );
};

export default IndustriesSection;
