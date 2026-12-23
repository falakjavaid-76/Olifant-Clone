import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './contact.css';

const TOPIC_OPTIONS = [
  'Partnership',
  'Press or media',
  'Podcast or speaking',
  'Careers',
  'Something else',
];

const BRAND_BENEFITS = [
  'You already sell on Amazon, with product-market fit and good reviews.',
  'You measure marketing by revenue and profit.',
  'You want experienced Amazon specialists who own your numbers.',
  'You like month-to-month terms, with no lock-in.',
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    topic: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.topic || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      website: '',
      topic: '',
      message: '',
    });
    setSubmitted(false);
  };

  return (
    <section className="contact-page" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <header className="contact-header">
          <p className="contact-eyebrow">CONTACT US</p>
          <h1 id="contact-heading" className="contact-title">
            Let&apos;s talk about your growth
          </h1>
          <p className="contact-subtitle">
            Brands, partners, press or future teammates: pick the path that fits and you will hear from the right person fast.
          </p>
        </header>

        <div className="contact-grid">
          {/* Left Dark Card: For Brands */}
          <article className="contact-card contact-card--dark">
            <span className="contact-badge contact-badge--gold">FOR BRANDS</span>

            <h2 className="contact-card-title contact-card-title--light">
              Want to grow on Amazon?
            </h2>

            <p className="contact-card-lead contact-card-lead--light">
              The fastest route is a free marketing plan. Answer 5 quick questions and get your plan and 3 pricing options in 24 hours.
            </p>

            <p className="contact-list-heading">
              You will get the most from Olifant Digital if:
            </p>

            <ul className="contact-benefits">
              {BRAND_BENEFITS.map((item, idx) => (
                <li key={idx} className="contact-benefit-item">
                  <span className="contact-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="contact-dark-footer">
              <Link to="/free-marketing-plan" className="contact-btn contact-btn--primary">
                <span>Get your free marketing plan</span>
              </Link>

              <p className="contact-pricing-note">
                From $2,000/month, depending on complexity and workload.{' '}
                <Link to="/pricing" className="contact-pricing-link">
                  See pricing
                </Link>
              </p>
            </div>
          </article>

          {/* Right White Card: General Contact Form */}
          <article className="contact-card contact-card--light">
            <span className="contact-badge contact-badge--sage">
              PARTNERS, PRESS AND EVERYONE ELSE
            </span>

            <h2 className="contact-card-title contact-card-title--dark">
              Send us a message
            </h2>

            <p className="contact-card-lead contact-card-lead--dark">
              Messages go straight to our CEO.
            </p>

            {submitted ? (
              <div className="contact-success" role="status">
                <h3 className="contact-success-title">Message sent</h3>
                <p className="contact-success-text">
                  Thanks, {formData.name}. Your note has been sent directly to our CEO and we will get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="contact-btn contact-btn--submit"
                >
                  <span>Send another message</span>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name" className="contact-label">
                      Your name <span className="contact-req">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="contact-input"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email" className="contact-label">
                      Work email <span className="contact-req">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-input"
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-company" className="contact-label">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="contact-input"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-website" className="contact-label">
                      Website
                    </label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      placeholder="yourbrand.com"
                      value={formData.website}
                      onChange={handleChange}
                      className="contact-input"
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-topic" className="contact-label">
                    What is it about? <span className="contact-req">*</span>
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    required
                    value={formData.topic}
                    onChange={handleChange}
                    className="contact-select"
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    {TOPIC_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message" className="contact-label">
                    Message <span className="contact-req">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="contact-textarea"
                  />
                </div>

                <div className="contact-submit-wrap">
                  <button type="submit" className="contact-btn contact-btn--submit">
                    <span>Send message</span>
                  </button>
                </div>
              </form>
            )}

            <div className="contact-direct">
              <span>
                Prefer email?{' '}
                <a href="mailto:alex@olifantdigital.com" className="contact-direct-link">
                  alex@olifantdigital.com
                </a>
              </span>
              <span>
                Call us:{' '}
                <a href="tel:+13322916320" className="contact-direct-link">
                  +1 332-291-6320
                </a>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Contact;