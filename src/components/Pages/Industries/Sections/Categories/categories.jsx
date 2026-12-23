import React from 'react';
import { Link } from 'react-router-dom';
import './categories.css';

const CATEGORY_CARDS = [
  {
    id: 'supplements',
    title: 'Supplements & Health',
    description:
      'Compliant claims, high-CPC keywords and Subscribe & Save.',
    metrics: [
      { label: 'CPC $2.33' },
      { label: '12.0% ad conversion' },
    ],
    brands: 'Brands include Eleva Nutrition, HakaLife',
    to: '/industries/supplements',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028fa1c73557407b646a5_cs-d25429f8ab59.webp',
    imageAlt: 'Product of a supplements & health brand we manage',
  },
  {
    id: 'beauty',
    title: 'Beauty & Personal Care',
    description:
      'Main images, A+ and variations built for repeat buyers.',
    metrics: [
      { label: 'CPC $1.10' },
      { label: '10.0% ad conversion' },
    ],
    brands: 'Brands include Onsen Secret, Beauty by Earth',
    to: '/industries/beauty-personal-care',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028fa91308bf9225cdcbe_cs-3f175782f0fe.webp',
    imageAlt: 'Product of a beauty & personal care brand we manage',
  },
  {
    id: 'food',
    title: 'Food & Beverage',
    description:
      'Shelf life, bundles and Subscribe & Save for products bought every week.',
    metrics: [
      { label: 'CPC $1.72' },
      { label: '11.2% ad conversion' },
    ],
    brands: 'Brands include MatchaBar, Balanced Tiger',
    to: '/industries/food-beverage',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028fe4d9bcb0d12005c35_cs-0e0f0973528a.webp',
    imageAlt: 'Product of a food & beverage brand we manage',
  },
  {
    id: 'pet',
    title: 'Pet Products',
    description:
      'Pet supplements and care, with claims, reviews and repeat orders planned.',
    metrics: [
      { label: 'CPC $1.71' },
      { label: '12.1% ad conversion' },
    ],
    brands: 'Brands include Coat Defense',
    to: '/industries/pet',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b009d6f341334f719a537c4_cs-a96aa09ef5ac.webp',
    imageAlt: 'Product of a pet products brand we manage',
  },
  {
    id: 'home-kitchen',
    title: 'Home & Kitchen',
    description:
      'High order values, bulky stock and gifting peaks planned months ahead.',
    metrics: [
      { label: 'CPC $1.93' },
      { label: '6.5% ad conversion' },
    ],
    brands: 'Brands include Dreamfarm, Rainbow Chalk',
    to: '/industries/home-kitchen',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f5cf7ddb2b615ec4fa_cs-4a492abce514.webp',
    imageAlt: 'Product of a home & kitchen brand we manage',
  },
  {
    id: 'sports-outdoors',
    title: 'Sports & Outdoors',
    description:
      'Seasonal demand, sizing and variations, and ads that follow the season.',
    metrics: [
      { label: 'CPC $1.14' },
      { label: '6.6% ad conversion' },
    ],
    brands: 'Brands include Wedge Guys, Elite Jumps',
    to: '/industries/sports-outdoors',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028fbd3b7ea8e9712f700_cs-f6c7e8648503.webp',
    imageAlt: 'Product of a sports & outdoors brand we manage',
  },
  {
    id: 'fashion',
    title: 'Fashion & Accessories',
    description:
      'Cheap clicks, low conversion and variations that decide which size sells.',
    metrics: [
      { label: 'CPC $0.63' },
      { label: '3.3% ad conversion' },
    ],
    brands: 'Brands include Ekster, Bullstrap',
    to: '/industries/fashion-accessories',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f6b27d9d001f033440_cs-0b949c5fe5ba.webp',
    imageAlt: 'Product of a fashion & accessories brand we manage',
  },
  {
    id: 'electronics',
    title: 'Electronics & Tech',
    description:
      'Premium devices where the listing has to explain the product before it sells.',
    metrics: [
      { label: 'CPC $1.09' },
      { label: '6.1% ad conversion' },
    ],
    brands: 'Brands include Ultrahuman, AYO, Inito',
    to: '/industries/electronics',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f4a40ce402827cc527_cs-2af82ccf67d1.webp',
    imageAlt: 'Product of a electronics & tech brand we manage',
  },
  {
    id: 'baby-kids',
    title: 'Baby & Kids',
    description:
      'Large catalogs, clean variations and compliance documents tracked per product.',
    metrics: [
      { label: '130+ products launched' },
      { label: 'Compliance tracked' },
    ],
    brands: 'Brands include Ukje, Parker Baby',
    to: '/industries/baby-kids',
    imageUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b034b395878199bfc937044_cs-ad311da94f93.webp',
    imageAlt: 'Product of a baby & kids brand we manage',
  },
];

const Categories = () => {
  return (
    <section className="ind-categories" aria-labelledby="ind-categories-heading">
      <div className="ind-categories-inner">
        <header className="ind-categories-header">
          <p className="ind-categories-eyebrow">INDUSTRIES WE RUN ON AMAZON</p>
          <h2 id="ind-categories-heading" className="ind-categories-title">
            Pick your category
          </h2>
          <p className="ind-categories-subtitle">
            Each playbook is built from the accounts we manage in that category: the rules, the ad costs and the brands behind the numbers.
          </p>
        </header>

        <div className="ind-categories-grid">
          {CATEGORY_CARDS.map((card) => (
            <Link key={card.id} to={card.to} className="ind-category-card">
              <div className="ind-category-media">
                {card.imageUrl && (
                  <img
                    src={card.imageUrl}
                    alt={card.imageAlt}
                    className="ind-category-img"
                  />
                )}
              </div>

              <div className="ind-category-body">
                <h3 className="ind-category-title">{card.title}</h3>
                <p className="ind-category-desc">{card.description}</p>

                {card.metrics && (
                  <div className="ind-category-stats">
                    {card.metrics.map((metric) => (
                      <div key={metric.label} className="ind-category-stat">
                        <span className="ind-stat-label">{metric.label}</span>
                        {metric.value && (
                          <span className="ind-stat-value">{metric.value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <p className="ind-category-brands">{card.brands}</p>

                <span className="ind-category-link">
                  <span className="ind-category-link-row">
                    See the playbook <span aria-hidden="true">→</span>
                  </span>
                  <svg
                    className="ind-category-osw"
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

        <p className="ind-categories-footnote">
          Medians per account on Amazon.com, September 2026. Product images from the live listings of brands we manage.
        </p>
      </div>
    </section>
  );
};

export default Categories;