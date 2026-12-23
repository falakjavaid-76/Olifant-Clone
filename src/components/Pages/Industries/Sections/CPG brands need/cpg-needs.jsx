import React from 'react';
import { Link } from 'react-router-dom';
import './cpg-needs.css';

const CPG_PILLARS = [
  {
    id: 'repeat-orders',
    eyebrow: 'REPEAT ORDERS',
    title: 'A first order should turn into a regular buyer.',
    descriptionParts: [
      'Subscribe & Save, bundles and reorder timing are planned per product, so repeat orders bring the profit.',
    ],
  },
  {
    id: 'organic-rank',
    eyebrow: 'ORGANIC RANK',
    title: 'Ads should move products up in search.',
    descriptionParts: [
      'PPC pushes each product up for its main keywords. Spend is judged on TACoS, and keywords that build rank stay live, so organic sales carry the margin.',
    ],
  },
  {
    id: 'stock',
    eyebrow: 'STOCK',
    title: 'Best sellers have to stay in stock.',
    descriptionParts: [
      'Restock is planned around FBA limits, expiry dates and seasonal peaks. See ',
      { label: 'inventory management', to: '/amazon/inventory-management' },
      '.',
    ],
  },
  {
    id: 'seller-or-vendor',
    eyebrow: 'SELLER OR VENDOR',
    title: 'Both ways of selling to Amazon are covered.',
    descriptionParts: [
      'We run Seller Central for brands that sell direct and ',
      { label: 'Vendor Central', to: '/amazon/vendor-central' },
      ' for brands that sell to Amazon as a supplier.',
    ],
  },
];

const CpgNeeds = () => {
  return (
    <section className="ind-cpg-needs" aria-labelledby="ind-cpg-needs-heading">
      <div className="ind-cpg-needs-inner">
        <header className="ind-cpg-needs-header">
          <p className="ind-cpg-needs-eyebrow">CPG BRANDS ON AMAZON</p>
          <h2 id="ind-cpg-needs-heading" className="ind-cpg-needs-title">
            What CPG brands need from an Amazon agency
          </h2>
          <p className="ind-cpg-needs-subtitle">
            Consumer packaged goods are bought again and again. On Amazon, profit comes from repeat orders, organic rank and stock that never runs out. Every playbook above is built on these four.
          </p>
        </header>

        <div className="ind-cpg-grid">
          {CPG_PILLARS.map((pillar) => (
            <article key={pillar.id} className="ind-cpg-card">
              <p className="ind-cpg-card-eyebrow">{pillar.eyebrow}</p>
              <h3 className="ind-cpg-card-title">{pillar.title}</h3>
              <p className="ind-cpg-card-desc">
                {pillar.descriptionParts.map((part, idx) =>
                  typeof part === 'string' ? (
                    <React.Fragment key={idx}>{part}</React.Fragment>
                  ) : (
                    <Link key={idx} to={part.to} className="ind-cpg-inline-link">
                      {part.label}
                    </Link>
                  )
                )}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpgNeeds;