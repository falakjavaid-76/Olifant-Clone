import React from 'react';
import { Link } from 'react-router-dom';
import './cta.css';

const IndustriesCta = () => {
  return (
    <section className="ind-cta-wrapper" aria-labelledby="ind-cta-heading">

      <div className="ind-cta-banner">
        <div className="ind-cta-inner">
          <h2 id="ind-cta-heading" className="ind-cta-title">
            See how fast we can
            <br />
            scale your Amazon brand
          </h2>

          <p className="ind-cta-desc">
            Answer 5 quick questions and get your free marketing plan in 24 hours.
          </p>

          <Link to="/resources/free-marketing-plan" className="ind-cta-btn">
            <span>Get your free marketing plan</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IndustriesCta;