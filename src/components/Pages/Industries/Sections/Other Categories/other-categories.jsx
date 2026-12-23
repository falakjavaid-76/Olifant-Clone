import React from 'react';
import { Link } from 'react-router-dom';
import './other-categories.css';

const OTHER_CATEGORY_LINKS = [
  {
    id: 'consumer-brands',
    eyebrow: 'CONSUMER BRANDS',
    title: 'Best Amazon agencies for consumer brands',
    to: '/resources/blog',
  },
  {
    id: 'dtc-brands',
    eyebrow: 'DTC BRANDS',
    title: 'Best Amazon agencies for DTC brands',
    to: '/resources/blog',
  },
  {
    id: 'electronics-agencies',
    eyebrow: 'ELECTRONICS',
    title: 'Best Amazon agencies for electronics brands',
    to: '/resources/blog',
  },
  {
    id: 'tech-brands',
    eyebrow: 'TECH BRANDS',
    title: 'Best Amazon agencies for tech brands',
    to: '/resources/blog',
  },
  {
    id: 'selling-abroad',
    eyebrow: 'SELLING ABROAD',
    title: 'Best Amazon agencies for international expansion',
    to: '/resources/blog',
  },
  {
    id: 'sell-supplements',
    eyebrow: 'GUIDE',
    title: 'How to sell supplements on Amazon',
    to: '/resources/guides',
  },
  {
    id: 'beauty-strategy',
    eyebrow: 'GUIDE',
    title: 'Amazon marketing strategy for beauty brands',
    to: '/resources/guides',
  },
  {
    id: 'food-beverage-guide',
    eyebrow: 'GUIDE',
    title: 'How to sell food and beverage on Amazon',
    to: '/resources/guides',
  },
  {
    id: 'home-kitchen-guide',
    eyebrow: 'GUIDE',
    title: 'How to scale a home and kitchen brand',
    to: '/resources/guides',
  },
  {
    id: 'pet-advertising',
    eyebrow: 'GUIDE',
    title: 'Amazon advertising for pet products',
    to: '/resources/guides',
  },
  {
    id: 'fashion-brand-guide',
    eyebrow: 'GUIDE',
    title: 'How to scale a fashion brand on Amazon',
    to: '/resources/guides',
  },
];

const OtherCategories = () => {
  return (
    <section className="ind-other-cats" aria-labelledby="ind-other-cats-heading">
      <div className="ind-other-cats-inner">
        <header className="ind-other-cats-header">
          <p className="ind-other-cats-eyebrow">OTHER CATEGORIES</p>
          <h2 id="ind-other-cats-heading" className="ind-other-cats-title">
            Selling in another category?
          </h2>
          <p className="ind-other-cats-subtitle">
            We run accounts in gifts, toys, lawn and garden, office supplies and more. A category gets its own playbook here once we manage enough brands in it to back it with data.
          </p>
        </header>

        <div className="ind-other-cats-grid">
          {OTHER_CATEGORY_LINKS.map((item) => (
            <Link key={item.id} to={item.to} className="ind-other-cat-card">
              <span className="ind-other-cat-eyebrow">{item.eyebrow}</span>
              <span className="ind-other-cat-title">{item.title}</span>
            </Link>
          ))}
        </div>

        <p className="ind-other-cats-footer">
          Not sure where your products fit?{' '}
          <Link to="/resources/free-marketing-plan" className="ind-other-cats-cta-link">
            Get your free marketing plan
          </Link>{' '}
          and we look at your category first.
        </p>
      </div>
    </section>
  );
};

export default OtherCategories;