import React from 'react';
import { Link } from 'react-router-dom';
import './PlaybookHero.css';

const PlaybookHero = ({ categoryName, title, subtitle, ctaTo, guaranteeText }) => {
  return (
    <section className="pb-hero" aria-labelledby="pb-hero-heading">
      <div className="pb-hero-inner">
        <nav className="pb-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="pb-breadcrumb-link">
            Home
          </Link>
          <span className="pb-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <Link to="/industries" className="pb-breadcrumb-link">
            Industries
          </Link>
          <span className="pb-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <span className="pb-breadcrumb-current">{categoryName}</span>
        </nav>

        <h1 id="pb-hero-heading" className="pb-hero-title">
          {title}
        </h1>

        <p className="pb-hero-subtitle">{subtitle}</p>

        <div className="pb-hero-cta-wrap">
          <Link to={ctaTo} className="pb-hero-btn">
            <span>Get your free marketing plan</span>
          </Link>
          <p className="pb-hero-guarantee">
            {guaranteeText ||
              'If performance does not improve in 60 days, we refund our management fees'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlaybookHero;