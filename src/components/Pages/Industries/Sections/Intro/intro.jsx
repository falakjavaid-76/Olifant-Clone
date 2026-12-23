import React from 'react';
import { Link } from 'react-router-dom';
import './intro.css';

const Intro = () => {
  return (
    <section className="ind-intro" aria-labelledby="ind-intro-heading">
      <div className="ind-intro-inner">
        <nav className="ind-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="ind-breadcrumb-link">
            Home
          </Link>
          <span className="ind-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <span className="ind-breadcrumb-current">Industries</span>
        </nav>

        <h1 id="ind-intro-heading" className="ind-intro-title">
          Amazon Agency for CPG and Consumer Brands: 9 Category Playbooks
        </h1>

        <p className="ind-intro-subtitle">
          Olifant Digital runs Amazon for CPG and consumer brands in almost every category, from supplements and beauty to gifts, toys and lawn and garden. Below are 9 category playbooks, each built from the brands we run in that category: keywords, claims, bids and stock timing.
        </p>

        <div className="ind-intro-cta-wrap">
          <Link to="/resources/free-marketing-plan" className="ind-intro-btn">
            Get your free marketing plan
          </Link>
          <p className="ind-intro-guarantee">
            If performance does not improve in 60 days, we refund our management fees.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Intro;