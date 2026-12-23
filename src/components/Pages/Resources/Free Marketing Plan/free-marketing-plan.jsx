import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './free-marketing-plan.css';

const ACHIEVE_OPTIONS = [
  'Grow sales',
  'Improve profitability',
  'Turn around declining sales',
  'Launch new products',
  'Get a clear growth plan',
];

const HELP_OPTIONS = [
  'Full Amazon management',
  'Amazon Ads (PPC & DSP)',
  'Listings & A+ Content',
  'Amazon SEO',
  'New product launch',
  'Consulting for my team',
  'Off-Amazon Growth (Meta, Google, TikTok)',
];

const AD_SPEND_OPTIONS = [
  'Under $1,000',
  '$1,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000 - $100,000',
  '$100,000 - $250,000',
  '$250,000+',
];

const COUNTRY_CODES = [
  { code: '+359', flag: '🇧🇬', label: 'BG' },
  { code: '+1', flag: '🇺🇸', label: 'US' },
  { code: '+44', flag: '🇬🇧', label: 'UK' },
  { code: '+49', flag: '🇩🇪', label: 'DE' },
  { code: '+92', flag: '🇵🇰', label: 'PK' },
];

const MultiSelectDropdown = ({
  placeholder,
  options,
  selected,
  onToggle,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const displayText =
    selected.length > 0 ? selected.join(', ') : placeholder;

  return (
    <div className="fmp-dropdown" ref={containerRef}>
      <button
        type="button"
        className={`fmp-dropdown-trigger ${selected.length > 0 ? 'has-value' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="fmp-dropdown-text">{displayText}</span>
        <span className={`fmp-chevron ${open ? 'is-open' : ''}`} aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div className="fmp-dropdown-menu" role="listbox" aria-multiselectable="true">
          {options.map((option) => {
            const checked = selected.includes(option);
            return (
              <label key={option} className="fmp-checkbox-row">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(option)}
                />
                <span className="fmp-checkbox-label">{option}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
};

const FreeMarketingPlan = () => {
  const [goals, setGoals] = useState([]);
  const [helpWith, setHelpWith] = useState([]);
  const [adSpend, setAdSpend] = useState('');
  const [brandName, setBrandName] = useState('');
  const [websiteOrLink, setWebsiteOrLink] = useState('');
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [phone, setPhone] = useState('');
  const [hearAboutUs, setHearAboutUs] = useState('');
  const [anythingElse, setAnythingElse] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleItem = (setter, item) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fmp-page">
      {/* Standalone Top Bar (Logo + Phone only; no main site navbar/footer) */}
      <header className="fmp-topbar">
        <Link to="/" className="fmp-logo-link">
          <img src="/Images/Logo.svg" alt="Olifant Digital Logo" className="fmp-logo-img" />
        </Link>

        <a href="tel:+13322916320" className="fmp-phone-link">
          +1 332-291-6320
        </a>
      </header>

      <main className="fmp-container">
        <div className="fmp-header">
          <h1 className="fmp-title">Apply for a free marketing plan</h1>
          <p className="fmp-subtitle">
            Answer 5 quick questions and get your free marketing plan in 24 hours. No obligation.
          </p>
        </div>

        {submitted ? (
          <div className="fmp-success-card">
            <h2>Request received</h2>
            <p>
              Thanks{fullName ? `, ${fullName}` : ''}. We will send your free marketing plan within 24 hours.
            </p>
            <button
              type="button"
              className="fmp-submit-btn"
              onClick={() => setSubmitted(false)}
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form className="fmp-form" onSubmit={handleSubmit}>
            {/* 1 */}
            <div className="fmp-question-block">
              <label className="fmp-question-label">
                1. What would you like to achieve?
              </label>
              <MultiSelectDropdown
                placeholder="Select all that apply"
                options={ACHIEVE_OPTIONS}
                selected={goals}
                onToggle={(item) => toggleItem(setGoals, item)}
              />
            </div>

            {/* 2 */}
            <div className="fmp-question-block">
              <label className="fmp-question-label">
                2. What would you like help with?
              </label>
              <MultiSelectDropdown
                placeholder="Select all that apply"
                options={HELP_OPTIONS}
                selected={helpWith}
                onToggle={(item) => toggleItem(setHelpWith, item)}
              />
            </div>

            {/* 3 */}
            <div className="fmp-question-block">
              <label htmlFor="fmp-ad-spend" className="fmp-question-label">
                3. What is your approximate monthly ad spend?
              </label>
              <div className="fmp-select-wrap">
                <select
                  id="fmp-ad-spend"
                  className={`fmp-select ${adSpend ? 'has-value' : ''}`}
                  value={adSpend}
                  onChange={(e) => setAdSpend(e.target.value)}
                >
                  <option value="">Select your monthly ad spend</option>
                  {AD_SPEND_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="fmp-chevron" aria-hidden="true">▾</span>
              </div>
            </div>

            {/* 4 */}
            <div className="fmp-question-block">
              <label className="fmp-question-label">
                4. Tell us about your brand
              </label>
              <div className="fmp-field-stack">
                <input
                  type="text"
                  className="fmp-input"
                  placeholder="Brand or company name"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                />
                <input
                  type="text"
                  className="fmp-input"
                  placeholder="Website or Amazon link (optional)"
                  value={websiteOrLink}
                  onChange={(e) => setWebsiteOrLink(e.target.value)}
                />
              </div>
            </div>

            {/* 5 */}
            <div className="fmp-question-block">
              <label className="fmp-question-label">
                5. Where should we send your plan?
              </label>
              <div className="fmp-field-stack">
                <input
                  type="text"
                  className="fmp-input"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  type="email"
                  className="fmp-input"
                  placeholder="Work email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                />

                <div className="fmp-phone-row">
                  <div className="fmp-country-box">
                    <span aria-hidden="true">{countryCode.flag}</span>
                    <select
                      aria-label="Country code"
                      className="fmp-country-select"
                      value={countryCode.code}
                      onChange={(e) => {
                        const found = COUNTRY_CODES.find((c) => c.code === e.target.value);
                        if (found) setCountryCode(found);
                      }}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="tel"
                    className="fmp-input fmp-phone-input"
                    placeholder="Phone (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <input
                  type="text"
                  className="fmp-input"
                  placeholder="How did you hear about us? (optional)"
                  value={hearAboutUs}
                  onChange={(e) => setHearAboutUs(e.target.value)}
                />

                <textarea
                  className="fmp-textarea"
                  placeholder="Anything else? (optional)"
                  rows={4}
                  value={anythingElse}
                  onChange={(e) => setAnythingElse(e.target.value)}
                />
              </div>
            </div>

            <div className="fmp-submit-wrap">
              <button type="submit" className="fmp-submit-btn">
                Get your free marketing plan
              </button>
              <p className="fmp-guarantee">
                If performance does not improve in 60 days, we refund our management fees.
              </p>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default FreeMarketingPlan;