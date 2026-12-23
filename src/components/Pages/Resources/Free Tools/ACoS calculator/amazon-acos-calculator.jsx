import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './amazon-acos-calculator.css';

const CTA_BOX_IMAGE_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp';

const HOW_IT_WORKS_CARDS = [
  {
    id: 'formula',
    title: 'ACoS formula',
    description:
      'ACoS (advertising cost of sales) shows how much you spend on ads for every dollar of ad sales. ACoS = ad spend / ad sales x 100.',
  },
  {
    id: 'calculate',
    title: 'How to calculate ACoS',
    description:
      'Spend $250 on ads that bring in $1,000 in ad sales and your ACoS is $250 / $1,000 x 100 = 25%. Spend $200 for $100 in ad sales and your ACoS is 200%.',
  },
  {
    id: 'good-acos',
    title: 'What is a good ACoS',
    description:
      'Anything below your break-even ACoS, which equals your margin before ads. In our September 2026 benchmarks across 66 ad accounts, the median ACoS was 34.2%.',
  },
];

const MARGIN_ROWS = [
  { acos: '10%', marginLeft: '30%', result: 'Makes money' },
  { acos: '20%', marginLeft: '20%', result: 'Makes money' },
  { acos: '30%', marginLeft: '10%', result: 'Makes money' },
  { acos: '40%', marginLeft: '0%', result: 'Break-even' },
  { acos: '50%', marginLeft: '-10%', result: 'Loses money on ad sales' },
];

const FAQ_ITEMS = [
  {
    question: 'What is ACoS on Amazon?',
    answer:
      'ACoS (advertising cost of sales) is the share of your Amazon ad sales that you spent on ads. An ACoS of 25% means you paid $25 in ads for every $100 of sales your ads brought in.',
  },
  {
    question: 'How do you calculate ACoS?',
    answer:
      'Divide your ad spend by your ad sales and multiply by 100. Use the same campaigns and the same dates for both numbers. $250 in ad spend that brings in $1,000 in ad sales is a 25% ACoS.',
  },
  {
    question: 'What is the ACoS formula?',
    answer:
      'ACoS = ad spend / ad sales x 100. Ad sales are the sales Amazon attributes to your ads: 7 days after a click for Sponsored Products, 14 days for Sponsored Brands and Sponsored Display.',
  },
  {
    question: 'What is a good ACoS on Amazon?',
    answer:
      'A good ACoS is one below your break-even ACoS, which equals your profit margin before ads. With a 40% margin, any ACoS under 40% makes money on ad sales. Across the 66 Amazon ad accounts in our September 2026 benchmarks, the median ACoS was 34.2%.',
  },
  {
    question: 'What is break even ACoS?',
    answer:
      'Break-even ACoS is the highest ACoS you can run before ads stop making money. It equals your profit margin before ads. Example: a $100 product with $30 in Amazon fees and $30 in product cost has a 40% margin, so its break-even ACoS is 40%.',
  },
  {
    question: 'What is target ACoS?',
    answer:
      'Target ACoS is the ACoS you choose for a goal. For a product launch or ranking push you might accept an ACoS above break-even for a few weeks. For steady profit you set it well below break-even, so there is margin left after ads.',
  },
  {
    question: 'What is the difference between ACoS and ROAS?',
    answer:
      'They use the same two numbers, turned around. ACoS = ad spend / ad sales x 100 and ROAS = ad sales / ad spend. A 25% ACoS is a ROAS of 4.0 and a 50% ACoS is a ROAS of 2.0. Amazon reports ACoS, while Google and Meta usually report ROAS.',
  },
  {
    question: 'What is the difference between ACoS and TACoS?',
    answer:
      'ACoS compares ad spend with ad sales only, while TACoS compares ad spend with total sales (ad sales plus organic sales). TACoS shows how much of your whole business leans on ads.',
  },
];

const MORE_TOOLS = [
  {
    title: 'ROAS calculator',
    description:
      'Get your ROAS and ACoS, then the break-even ROAS your margin can afford.',
    to: '/tools/amazon-roas-calculator',
    type: 'roas',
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
  { label: 'TACoS vs ACoS', to: '/resources/blog' },
  { label: 'How to lower ACoS without losing sales', to: '/resources/blog' },
  { label: 'Amazon advertising benchmarks 2026', to: '/resources/research' },
];

const AmazonAcosCalculator = () => {
  const [adSpend, setAdSpend] = useState('');
  const [adSales, setAdSales] = useState('');
  const [marginBeforeAds, setMarginBeforeAds] = useState('');
  const [results, setResults] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleCalculate = (e) => {
    e.preventDefault();
    const spend = parseFloat(adSpend);
    const sales = parseFloat(adSales);
    const margin = parseFloat(marginBeforeAds);

    if (!spend || spend < 0 || !sales || sales <= 0) {
      setResults(null);
      return;
    }

    const acos = (spend / sales) * 100;
    const roas = sales / spend;
    const hasMargin = !Number.isNaN(margin);
    const marginLeftAfterAds = hasMargin ? margin - acos : null;

    setResults({
      acos,
      roas,
      breakEvenAcos: hasMargin ? margin : null,
      marginLeftAfterAds,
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
    <div className="acos-page">
      {/* Top Gold Calculator Hero (#FFD046) */}
      <header className="acos-hero">
        <div className="acos-hero-inner">
          <p className="acos-eyebrow">TOOLS / ACOS CALCULATOR</p>
          <h1 className="acos-title">Amazon ACoS calculator</h1>
          <p className="acos-subtitle">
            Enter your ad spend and ad sales to calculate your ACoS. Add your profit margin to see your break-even ACoS and how much margin is left after ads. Free, no signup.
          </p>

          <form className="acos-calc-form" onSubmit={handleCalculate}>
            <div className="acos-inputs-grid">
              <div className="acos-field">
                <label htmlFor="acos-ad-spend">Ad spend ($)</label>
                <input
                  id="acos-ad-spend"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 250"
                  value={adSpend}
                  onChange={(e) => setAdSpend(e.target.value)}
                />
              </div>

              <div className="acos-field">
                <label htmlFor="acos-ad-sales">Ad sales ($)</label>
                <input
                  id="acos-ad-sales"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 1000"
                  value={adSales}
                  onChange={(e) => setAdSales(e.target.value)}
                />
              </div>

              <div className="acos-field">
                <label htmlFor="acos-margin">Margin before ads (%)</label>
                <input
                  id="acos-margin"
                  type="number"
                  step="any"
                  placeholder="optional, e.g. 40"
                  value={marginBeforeAds}
                  onChange={(e) => setMarginBeforeAds(e.target.value)}
                />
              </div>
            </div>

            <div className="acos-actions">
              <button type="submit" className="acos-calc-btn">
                Calculate ACoS <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="acos-clear-btn" onClick={handleClear}>
                Clear
              </button>
            </div>

            {results && (
              <div className="acos-results-bar">
                <div className="acos-result-item">
                  <span>ACoS</span>
                  <strong>{results.acos.toFixed(2)}%</strong>
                </div>
                <div className="acos-result-item">
                  <span>ROAS</span>
                  <strong>{results.roas.toFixed(2)}x</strong>
                </div>
                {results.breakEvenAcos !== null && (
                  <div className="acos-result-item">
                    <span>Break-even ACoS</span>
                    <strong>{results.breakEvenAcos.toFixed(2)}%</strong>
                  </div>
                )}
                {results.marginLeftAfterAds !== null && (
                  <div className="acos-result-item">
                    <span>Margin left after ads</span>
                    <strong>{results.marginLeftAfterAds.toFixed(2)}%</strong>
                  </div>
                )}
              </div>
            )}

            <p className="acos-formula-note">
              Formula: ACoS = ad spend / ad sales x 100. Break-even ACoS = your profit margin before ads.
            </p>
          </form>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* 1. How It Works (#FFFEF9) */}
        <section className="acos-band acos-band--ivory">
          <div className="acos-zz-top is-gold" aria-hidden="true" />
          <div className="acos-band-inner">
            <p className="acos-section-eyebrow">HOW IT WORKS</p>
            <h2 className="acos-section-heading">
              What is advertising cost of sales (ACoS)?
            </h2>

            <div className="acos-info-grid">
              {HOW_IT_WORKS_CARDS.map((card) => (
                <article key={card.id} className="acos-info-card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            <div className="acos-margin-block">
              <h3>What your ACoS leaves you with a 40% margin</h3>

              <div className="acos-table-wrap">
                <table className="acos-table">
                  <thead>
                    <tr>
                      <th>ACoS</th>
                      <th>Margin left after ads</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MARGIN_ROWS.map((row) => (
                      <tr key={row.acos}>
                        <td className="acos-cell-bold">{row.acos}</td>
                        <td className="acos-cell-bold">{row.marginLeft}</td>
                        <td>{row.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FAQ (#FEF5DA) */}
        <section className="acos-band acos-band--cream acos-faq-section">
          <div className="acos-zz-top is-ivory" aria-hidden="true" />
          <div className="acos-band-inner">
            <p className="acos-section-eyebrow">FAQ</p>
            <h2 className="acos-section-heading">Frequently asked questions</h2>

            <div className="acos-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="acos-faq-item">
                    <button
                      type="button"
                      className="acos-faq-trigger"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="acos-faq-q">{item.question}</span>
                      <span className="acos-faq-circle" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="acos-faq-answer">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. More Free Amazon Tools (#FFFEF9) */}
        <section className="acos-band acos-band--ivory">
          <div className="acos-zz-top" aria-hidden="true" />
          <div className="acos-band-inner">
            <p className="acos-section-eyebrow">FREE TOOLS</p>
            <h2 className="acos-section-heading">More free Amazon tools</h2>

            <div className="acos-more-grid">
              {MORE_TOOLS.map((tool) => (
                <article key={tool.title} className="acos-more-card">
                  <div className="acos-more-top">
                    <span className={`acos-tool-icon acos-tool-icon--${tool.type}`} aria-hidden="true">
                      {tool.type === 'roas' && '↗'}
                      {tool.type === 'tacos' && 'T%'}
                      {tool.type === 'keyword' && '⌕'}
                    </span>
                    <span className="acos-free-badge">Free · No signup</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                  <Link to={tool.to} className="acos-open-link">
                    Open the tool <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>

            {/* Read Next Box */}
            <div className="acos-read-next">
              <h3 className="acos-read-next-title">Read next</h3>
              <div className="acos-read-next-grid">
                {READ_NEXT_LINKS.map((linkItem) => (
                  <Link key={linkItem.label} to={linkItem.to} className="acos-read-next-link">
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
      <section className="acos-dark-cta">
        <div className="acos-zz-top is-ivory" aria-hidden="true" />
        <div className="acos-dark-cta-inner">
          <div className="acos-dark-box-wrap">
            <img
              src={CTA_BOX_IMAGE_URL}
              alt="Olifant marketing plan box"
              className="acos-dark-box-img"
            />
          </div>

          <h2 className="acos-dark-title">Want an ACoS that leaves you profit?</h2>
          <p className="acos-dark-desc">
            Answer 5 quick questions and get your free marketing plan in 24 hours: what is wrong, what to fix first and the results you can expect.
          </p>

          <Link to="/resources/free-marketing-plan" className="acos-dark-btn">
            Get your free marketing plan
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AmazonAcosCalculator;