import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './amazon-roas-calculator.css';

const HOW_IT_WORKS_CARDS = [
  {
    id: 'formula',
    title: 'ROAS formula',
    description:
      'ROAS = ad sales / ad spend. Ad sales are the sales Amazon attributes to your ads, and ad spend is what you paid for the clicks. Use the same campaigns and the same dates for both, or the result means little.',
  },
  {
    id: 'calculate',
    title: 'How to calculate ROAS',
    description:
      'Spend $500 on Sponsored Products, get $2,000 in ad sales, and your ROAS is $2,000 / $500 = 4.0. That is a 25% ACoS. Amazon shows ACoS by default, so to get ROAS, divide 100 by your ACoS.',
  },
  {
    id: 'good-roas',
    title: 'What is a good ROAS',
    description:
      'Anything above your break-even ROAS. A product with a 25% margin before ads needs a 4.0 ROAS to break even, and one with a 50% margin needs only 2.0. In our September 2026 benchmarks across 66 Amazon ad accounts, the median ACoS was 34.2%, which is a ROAS of about 2.9.',
  },
];

const EXAMPLE_PRODUCT_ROWS = [
  { item: 'Selling price', forSale: '$40.00' },
  { item: 'Product cost and shipping to Amazon', forSale: '$12.00' },
  { item: 'Referral fee (15%)', forSale: '$6.00' },
  { item: 'FBA fulfilment fee', forSale: '$8.00' },
  { item: 'Left before ads', forSale: '$14.00 (35%)' },
];

const ACOS_TO_ROAS_ROWS = [
  { acos: '10%', roas: '10.0' },
  { acos: '20%', roas: '5.0' },
  { acos: '25%', roas: '4.0' },
  { acos: '33%', roas: '3.0' },
  { acos: '40%', roas: '2.5' },
  { acos: '50%', roas: '2.0' },
  { acos: '75%', roas: '1.33' },
  { acos: '100%', roas: '1.0' },
];

const FAQ_ITEMS = [
  {
    question: 'What is ROAS on Amazon?',
    answer:
      'ROAS (return on ad spend) shows how many dollars of ad sales you get for every dollar you spend on Amazon ads. A ROAS of 4.0 means $4 in ad sales for every $1 of ad spend.',
  },
  {
    question: 'How do you calculate ROAS?',
    answer:
      'ROAS = ad sales / ad spend. Take the attributed sales and the spend for the same campaigns and the same dates. $2,000 in ad sales from $500 in ad spend is a ROAS of 4.0.',
  },
  {
    question: 'What is a good ROAS on Amazon?',
    answer:
      'A good ROAS is one above your break-even ROAS, which depends on your margin. With a 40% profit margin before ads, break-even ROAS is 2.5, so anything above 2.5 makes money on ad sales. Across the 66 Amazon ad accounts in our September 2026 benchmarks, the median ACoS was 34.2%, which is a ROAS of about 2.9.',
  },
  {
    question: 'What is break even ROAS?',
    answer:
      'Break-even ROAS = 1 / profit margin before ads. It is the lowest ROAS at which your ads still cover their cost. With a 30% margin you need a ROAS of 3.33. With a 50% margin you need 2.0.',
  },
  {
    question: 'What is the difference between ROAS and ACoS?',
    answer:
      'They are the same numbers turned around. ACoS = ad spend / ad sales x 100, ROAS = ad sales / ad spend. A 25% ACoS is a 4.0 ROAS, and a 50% ACoS is a 2.0 ROAS. Amazon reports ACoS, while Google and Meta usually report ROAS.',
  },
  {
    question: 'Can ROAS be too high?',
    answer:
      'Yes. A very high ROAS usually means your ads only reach shoppers who were already going to buy. Each sale is profitable, but you reach few new customers and growth stalls.',
  },
  {
    question: 'Is ROAS the same as ROI?',
    answer:
      'No. ROAS compares ad sales with ad spend and ignores every other cost. ROI looks at profit after all costs, so a ROAS of 3.0 can still lose money if your margin before ads is under 33%.',
  },
  {
    question: 'Does Amazon ROAS include organic sales?',
    answer:
      'No. ROAS only counts sales Amazon attributes to your ads (7 days for Sponsored Products, 14 days for Sponsored Brands and Sponsored Display). To see ad spend against all sales, ad and organic, use TACoS.',
  },
  {
    question: 'Can I use this calculator for Walmart or Google Ads?',
    answer:
      'Yes—the ROAS and break-even ROAS math works the same way for any ad channel once you enter your ad spend, ad sales, and margin before ads.',
  },
];

const MORE_TOOLS = [
  {
    title: 'ACoS calculator',
    description:
      'Work out your ACoS from ad spend and ad sales in seconds.',
    to: '/tools/amazon-acos-calculator',
    type: 'acos',
  },
  {
    title: 'TACoS calculator',
    description:
      'Measure ad spend against total sales, ad and organic, not just ad sales.',
    to: '/tools/amazon-tacos-calculator',
    type: 'tacos',
  },
  {
    title: 'Keyword research tool',
    description:
      'Find the Amazon searches worth targeting in your listings and campaigns.',
    to: '/tools/amazon-keyword-research-tool',
    type: 'keyword',
  },
];

const READ_NEXT_LINKS = [
  { label: 'What is a good ACoS on Amazon?', to: '/resources/blog' },
  { label: 'How to lower ACoS without losing sales', to: '/resources/blog' },
  { label: 'TACoS vs ACoS', to: '/resources/blog' },
  { label: 'Amazon advertising benchmarks 2026', to: '/resources/research' },
];

const AmazonRoasCalculator = () => {
  const [adSpend, setAdSpend] = useState('');
  const [adSales, setAdSales] = useState('');
  const [marginBeforeAds, setMarginBeforeAds] = useState('');
  const [results, setResults] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleCalculate = (e) => {
    e.preventDefault();
    const spend = parseFloat(adSpend);
    const sales = parseFloat(adSales);
    const marginPercent = parseFloat(marginBeforeAds);

    if (!spend || spend <= 0 || !sales || sales < 0) {
      setResults(null);
      return;
    }

    const roas = sales / spend;
    const acos = sales > 0 ? (spend / sales) * 100 : null;
    const hasMargin = !Number.isNaN(marginPercent) && marginPercent > 0;
    const breakEvenRoas = hasMargin ? 1 / (marginPercent / 100) : null;

    setResults({
      roas,
      acos,
      breakEvenRoas,
      beatsBreakEven: breakEvenRoas !== null ? roas >= breakEvenRoas : null,
    });
  };

  const handleClear = () => {
    setAdSpend('');
    setAdSales('');
    setMarginBeforeAds('');
    setResults(null);
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="roas-page">
      {/* Top Gold Calculator Hero (#FFD046) */}
      <header className="roas-hero">
        <div className="roas-hero-inner">
          <p className="roas-eyebrow">TOOLS / ROAS CALCULATOR</p>
          <h1 className="roas-title">Amazon ROAS calculator</h1>
          <p className="roas-subtitle">
            Enter your ad spend and ad sales to see your ROAS and ACoS. Add your profit margin to see the break-even ROAS your ads need to hit. Free, no signup.
          </p>

          <form className="roas-calc-form" onSubmit={handleCalculate}>
            <div className="roas-inputs-grid">
              <div className="roas-field">
                <label htmlFor="roas-ad-spend">Ad spend ($)</label>
                <input
                  id="roas-ad-spend"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 500"
                  value={adSpend}
                  onChange={(e) => setAdSpend(e.target.value)}
                />
              </div>

              <div className="roas-field">
                <label htmlFor="roas-ad-sales">Ad sales ($)</label>
                <input
                  id="roas-ad-sales"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 2000"
                  value={adSales}
                  onChange={(e) => setAdSales(e.target.value)}
                />
              </div>

              <div className="roas-field">
                <label htmlFor="roas-margin">Margin before ads (%)</label>
                <input
                  id="roas-margin"
                  type="number"
                  step="any"
                  min="0"
                  max="100"
                  placeholder="optional, e.g. 40"
                  value={marginBeforeAds}
                  onChange={(e) => setMarginBeforeAds(e.target.value)}
                />
              </div>
            </div>

            <div className="roas-actions">
              <button type="submit" className="roas-calc-btn">
                Calculate ROAS <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="roas-clear-btn" onClick={handleClear}>
                Clear
              </button>
            </div>

            {results && (
              <div className="roas-results-bar">
                <div className="roas-result-item">
                  <span>ROAS</span>
                  <strong>{results.roas.toFixed(2)}</strong>
                </div>
                {results.acos !== null && (
                  <div className="roas-result-item">
                    <span>ACoS</span>
                    <strong>{results.acos.toFixed(2)}%</strong>
                  </div>
                )}
                {results.breakEvenRoas !== null && (
                  <div className="roas-result-item">
                    <span>Break-even ROAS</span>
                    <strong>{results.breakEvenRoas.toFixed(2)}</strong>
                  </div>
                )}
                {results.beatsBreakEven !== null && (
                  <div className="roas-result-item">
                    <span>Status</span>
                    <strong>
                      {results.beatsBreakEven ? 'Above break-even' : 'Below break-even'}
                    </strong>
                  </div>
                )}
              </div>
            )}

            <p className="roas-formula-note">
              Formula: ROAS = ad sales / ad spend. Break-even ROAS = 1 / profit margin before ads.
            </p>
          </form>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* 1. How It Works (#FFFEF9) */}
        <section className="roas-band roas-band--ivory">
          <div className="roas-zz-top is-gold" aria-hidden="true" />
          <div className="roas-band-inner">
            <p className="roas-section-eyebrow">HOW IT WORKS</p>
            <h2 className="roas-section-heading">
              What is return on ad spend (ROAS)?
            </h2>
            <p className="roas-intro-copy">
              ROAS (return on ad spend) shows how much your ads earn for every dollar you spend on them. A ROAS of 4.0 means every $1 you spent on Amazon ads brought in $4 in sales.
            </p>
            <p className="roas-intro-copy roas-intro-copy--spaced">
              ROAS measures sales, not profit. That is why this calculator also shows your break-even ROAS, so you can see if your ads actually make money.
            </p>

            <div className="roas-info-grid">
              {HOW_IT_WORKS_CARDS.map((card) => (
                <article key={card.id} className="roas-info-card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            {/* Break-even ROAS Example Table */}
            <div className="roas-subblock">
              <h3>How to find your break-even ROAS</h3>
              <p className="roas-subblock-copy">
                Break-even ROAS is the lowest ROAS at which your ads still cover their cost. To find it, you need your margin before ads: the share of the price you keep after product cost and Amazon fees.
              </p>
              <p className="roas-subblock-lead">Say you sell a product for $40:</p>

              <div className="roas-table-wrap">
                <table className="roas-table">
                  <thead>
                    <tr>
                      <th>Example product</th>
                      <th>For sale</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXAMPLE_PRODUCT_ROWS.map((row) => (
                      <tr key={row.item}>
                        <td>{row.item}</td>
                        <td>{row.forSale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="roas-formula-callout">
                Break-even ROAS = 1 / margin before ads = 1 / 0.35 = 2.86
              </div>

              <p className="roas-subblock-copy roas-subblock-copy--after">
                Above 2.86, your ad sales make a profit. Below it, ad sales still show up as revenue in your reports, but each one loses money.
              </p>
              <p className="roas-subblock-copy">
                Count every cost, including storage fees and returns. They are easy to leave out, and leaving them out makes your margin look higher than it is. If you are not sure about a cost, include it.
              </p>
            </div>

            {/* ACoS to ROAS Conversion Table */}
            <div className="roas-subblock roas-subblock--spaced">
              <h3>ACoS to ROAS</h3>
              <p className="roas-subblock-copy">
                Use this table to convert ACoS to ROAS at a glance.
              </p>

              <div className="roas-table-wrap">
                <table className="roas-table">
                  <thead>
                    <tr>
                      <th>ACoS</th>
                      <th>ROAS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ACOS_TO_ROAS_ROWS.map((row) => (
                      <tr key={row.acos}>
                        <td>{row.acos}</td>
                        <td>{row.roas}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FAQ (#FEF5DA) */}
        <section className="roas-band roas-band--cream roas-faq-section">
          <div className="roas-zz-top is-ivory" aria-hidden="true" />
          <div className="roas-band-inner">
            <p className="roas-section-eyebrow">FAQ</p>
            <h2 className="roas-section-heading">Frequently asked questions</h2>

            <div className="roas-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="roas-faq-item">
                    <button
                      type="button"
                      className="roas-faq-trigger"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="roas-faq-q">{item.question}</span>
                      <span className="roas-faq-circle" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="roas-faq-answer">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. More Free Amazon Tools (#FFFEF9) */}
        <section className="roas-band roas-band--ivory">
          <div className="roas-zz-top" aria-hidden="true" />
          <div className="roas-band-inner">
            <p className="roas-section-eyebrow">FREE TOOLS</p>
            <h2 className="roas-section-heading">More free Amazon tools</h2>

            <div className="roas-more-grid">
              {MORE_TOOLS.map((tool) => (
                <article key={tool.title} className="roas-more-card">
                  <div className="roas-more-top">
                    <span className={`roas-tool-icon roas-tool-icon--${tool.type}`} aria-hidden="true">
                      {tool.type === 'acos' && '◎'}
                      {tool.type === 'tacos' && 'T%'}
                      {tool.type === 'keyword' && '⌕'}
                    </span>
                    <span className="roas-free-badge">Free · No signup</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                  <Link to={tool.to} className="roas-open-link">
                    Open the tool <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>

            {/* Read Next Box */}
            <div className="roas-read-next">
              <h3 className="roas-read-next-title">Read next</h3>
              <div className="roas-read-next-grid">
                {READ_NEXT_LINKS.map((linkItem) => (
                  <Link key={linkItem.label} to={linkItem.to} className="roas-read-next-link">
                    <span>{linkItem.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Last Dark CTA Section (#0F0B08) */}
      <section className="roas-dark-cta">
        <div className="roas-zz-top is-ivory" aria-hidden="true" />
        <div className="roas-dark-cta-inner">
          <div className="roas-dark-box-wrap">
            <img
              src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp"
              alt="Olifant marketing plan box"
              className="roas-dark-box-img"
            />
          </div>

          <h2 className="roas-dark-title">Want a ROAS that actually makes money?</h2>
          <p className="roas-dark-desc">
            Answer 5 quick questions and get your free marketing plan in 24 hours: what is wrong, what to fix first and the results you can expect.
          </p>

          <Link to="/resources/free-marketing-plan" className="roas-dark-btn">
            Get your free marketing plan
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AmazonRoasCalculator;