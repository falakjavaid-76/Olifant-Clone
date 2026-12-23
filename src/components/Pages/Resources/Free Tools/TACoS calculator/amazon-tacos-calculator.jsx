import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './amazon-tacos-calculator.css';

const CTA_BOX_IMAGE_URL = 'YOUR_IMAGE_URL_HERE';

const HOW_IT_WORKS_CARDS = [
  {
    id: 'formula',
    title: 'TACoS formula',
    description:
      'TACoS (total advertising cost of sales) = ad spend / total sales x 100. Total sales include both ad sales and organic sales.',
  },
  {
    id: 'calculate',
    title: 'How to calculate TACoS',
    description:
      'Spend $2,500 on ads in a month with $20,000 in total sales and your TACoS is $2,500 / $20,000 x 100 = 12.5%. It shows how much of your revenue goes to ads.',
  },
  {
    id: 'good-tacos',
    title: 'What is a good TACoS',
    description:
      'One that leaves profit after ads and falls over time while ad spend holds. A falling TACoS means organic sales are growing, so your ads are building rank, not just buying sales.',
  },
];

const SIGNAL_ROWS = [
  {
    tacos: 'Down',
    acos: 'Flat',
    meaning: 'Organic sales are growing. Your ads are building rank, not only buying sales.',
  },
  {
    tacos: 'Up',
    acos: 'Flat',
    meaning: 'Organic sales are falling or ad spend grew faster than total sales. Check rank, stock and the listing.',
  },
  {
    tacos: 'Up',
    acos: 'Up',
    meaning: 'Campaigns got less efficient and the business leans more on ads. Review bids and search terms.',
  },
  {
    tacos: 'Down',
    acos: 'Down',
    meaning: 'Clicks cost more, but organic sales are growing faster, usually from a push for rank.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'What is TACoS on Amazon?',
    answer:
      'TACoS stands for total advertising cost of sales. It shows how much of all your Amazon sales, ad and organic, you spent on ads. A TACoS of 10% means you spent $10 on ads for every $100 of total sales.',
  },
  {
    question: 'How do you calculate TACoS?',
    answer:
      'Divide your total ad spend by your total sales and multiply by 100. Take ad spend from the Amazon Ads console and total sales (ordered product sales) from the Business Reports in Seller Central, for the same dates. $2,500 in ad spend with $20,000 in total sales is a 12.5% TACoS.',
  },
  {
    question: 'What is the TACoS formula?',
    answer:
      'TACoS = ad spend / total sales x 100. Total sales include ad sales and organic sales. The ACoS formula uses the same ad spend but divides it by ad sales only.',
  },
  {
    question: 'What is a good TACoS on Amazon?',
    answer:
      'It depends on your gross margin and whether you are launching or scaling. Compare TACoS to your margin before ads to see what is left over for profit. If your margin before ads is 30% and your TACoS is 10%, about 20% of total sales is left after ads. The trend matters most: a TACoS that falls while ad spend holds means organic sales are growing.',
  },
  {
    question: 'What is the difference between TACoS and ACoS?',
    answer:
      'ACoS compares ad spend with ad sales only, so it shows how efficient your campaigns are. TACoS compares ad spend with total sales, so it shows how much your whole business depends on ads. You can have a good ACoS and a rising TACoS if organic sales are falling.',
  },
  {
    question: 'Does TACoS include organic sales?',
    answer:
      'Yes. Total sales are your ad sales plus your organic sales. That is why TACoS can fall even when you spend the same on ads: more organic sales make the total bigger.',
  },
  {
    question: 'Why is my TACoS going up?',
    answer:
      'Either ad spend grew faster than total sales or organic sales dropped. Common causes are a lost organic rank, a new competitor, a listing that converts worse or a push into new keywords. Check ACoS at the same time: if ACoS is flat and TACoS rises, look at organic sales first.',
  },
  {
    question: 'How often should you check TACoS?',
    answer:
      'Check weekly to spot shifts in organic momentum and monthly to judge profit after ad spend against your margin goals.',
  },
];

const MORE_TOOLS = [
  {
    title: 'ACoS calculator',
    description:
      'Get your ACoS and ROAS, then see your break-even ACoS from your margin.',
    to: '/tools/amazon-acos-calculator',
    type: 'acos',
  },
  {
    title: 'ROAS calculator',
    description:
      'Get your ROAS and ACoS, then the break-even ROAS your margin can afford.',
    to: '/tools/amazon-roas-calculator',
    type: 'roas',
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
  { label: 'TACoS vs ACoS', to: '/resources/blog' },
  { label: 'How to lower ACoS without losing sales', to: '/resources/blog' },
  { label: 'How PPC builds organic rank and lowers TACoS', to: '/resources/blog' },
  { label: 'Amazon advertising benchmarks 2026', to: '/resources/research' },
];

const AmazonTacosCalculator = () => {
  const [adSpend, setAdSpend] = useState('');
  const [adSales, setAdSales] = useState('');
  const [totalSales, setTotalSales] = useState('');
  const [results, setResults] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleCalculate = (e) => {
    e.preventDefault();
    const spend = parseFloat(adSpend);
    const total = parseFloat(totalSales);
    const ad = parseFloat(adSales);

    if (!spend || spend < 0 || !total || total <= 0) {
      setResults(null);
      return;
    }

    const tacos = (spend / total) * 100;
    const acos = ad > 0 ? (spend / ad) * 100 : null;
    const roas = ad > 0 ? ad / spend : null;
    const organicSales = ad > 0 ? Math.max(total - ad, 0) : null;
    const organicShare =
      organicSales !== null ? (organicSales / total) * 100 : null;

    setResults({
      tacos,
      acos,
      roas,
      organicSales,
      organicShare,
    });
  };

  const handleClear = () => {
    setAdSpend('');
    setAdSales('');
    setTotalSales('');
    setResults(null);
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="tacos-page">
      {/* Top Gold Calculator Hero */}
      <header className="tacos-hero">
        <div className="tacos-hero-inner">
          <p className="tacos-eyebrow">TOOLS / TACOS CALCULATOR</p>
          <h1 className="tacos-title">Amazon TACoS calculator</h1>
          <p className="tacos-subtitle">
            Enter your ad spend and total sales to calculate your TACoS. Add your ad sales to see your ACoS and how much of your sales is organic. Free, no signup.
          </p>

          <form className="tacos-calc-form" onSubmit={handleCalculate}>
            <div className="tacos-inputs-grid">
              <div className="tacos-field">
                <label htmlFor="tacos-ad-spend">Ad spend ($)</label>
                <input
                  id="tacos-ad-spend"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 2500"
                  value={adSpend}
                  onChange={(e) => setAdSpend(e.target.value)}
                />
              </div>

              <div className="tacos-field">
                <label htmlFor="tacos-ad-sales">Ad sales ($)</label>
                <input
                  id="tacos-ad-sales"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 8000"
                  value={adSales}
                  onChange={(e) => setAdSales(e.target.value)}
                />
              </div>

              <div className="tacos-field">
                <label htmlFor="tacos-total-sales">Total sales ($)</label>
                <input
                  id="tacos-total-sales"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 20000"
                  value={totalSales}
                  onChange={(e) => setTotalSales(e.target.value)}
                />
              </div>
            </div>

            <div className="tacos-actions">
              <button type="submit" className="tacos-calc-btn">
                Calculate TACoS <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="tacos-clear-btn" onClick={handleClear}>
                Clear
              </button>
            </div>

            {results && (
              <div className="tacos-results-bar">
                <div className="tacos-result-item">
                  <span>TACoS</span>
                  <strong>{results.tacos.toFixed(2)}%</strong>
                </div>
                {results.acos !== null && (
                  <div className="tacos-result-item">
                    <span>ACoS</span>
                    <strong>{results.acos.toFixed(2)}%</strong>
                  </div>
                )}
                {results.roas !== null && (
                  <div className="tacos-result-item">
                    <span>ROAS</span>
                    <strong>{results.roas.toFixed(2)}x</strong>
                  </div>
                )}
                {results.organicSales !== null && (
                  <div className="tacos-result-item">
                    <span>Organic sales</span>
                    <strong>
                      ${results.organicSales.toLocaleString()} ({results.organicShare.toFixed(1)}%)
                    </strong>
                  </div>
                )}
              </div>
            )}

            <p className="tacos-formula-note">
              Formula: TACoS = ad spend / total sales x 100. ACoS = ad spend / ad sales x 100.
            </p>
          </form>
        </div>

        <div className="tacos-sawtooth-gold-bottom" aria-hidden="true" />
      </header>

      {/* Main Content */}
      <main className="tacos-main">
<main>
        {/* 1. How It Works (#FFFEF9) */}
        <section className="tacos-band tacos-band--ivory">
          <div className="tacos-zz-top is-gold" aria-hidden="true" />
          <div className="tacos-band-inner">
            <p className="tacos-section-eyebrow">HOW IT WORKS</p>
            <h2 className="tacos-section-heading">
              What is total advertising cost of sales (TACoS)?
            </h2>

            <div className="tacos-info-grid">
              {HOW_IT_WORKS_CARDS.map((card) => (
                <article key={card.id} className="tacos-info-card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            <div className="tacos-signals-block">
              <h3>What a change in TACoS and ACoS tells you</h3>

              <div className="tacos-table-wrap">
                <table className="tacos-table">
                  <thead>
                    <tr>
                      <th>TACoS</th>
                      <th>ACoS</th>
                      <th>What it usually means</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIGNAL_ROWS.map((row, idx) => (
                      <tr key={idx}>
                        <td className="tacos-cell-bold">{row.tacos}</td>
                        <td className="tacos-cell-bold">{row.acos}</td>
                        <td>{row.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FAQ (#FEF5DA) */}
        <section className="tacos-band tacos-band--cream tacos-faq-section">
          <div className="tacos-zz-top is-ivory" aria-hidden="true" />
          <div className="tacos-band-inner">
            <p className="tacos-section-eyebrow">FAQ</p>
            <h2 className="tacos-section-heading">Frequently asked questions</h2>

            <div className="tacos-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="tacos-faq-item">
                    <button
                      type="button"
                      className="tacos-faq-trigger"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="tacos-faq-q">{item.question}</span>
                      <span className="tacos-faq-circle" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="tacos-faq-answer">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. More Free Amazon Tools (#FFFEF9) */}
        <section className="tacos-band tacos-band--ivory">
          <div className="tacos-zz-top" aria-hidden="true" />
          <div className="tacos-band-inner">
            <p className="tacos-section-eyebrow">FREE TOOLS</p>
            <h2 className="tacos-section-heading">More free Amazon tools</h2>

            <div className="tacos-more-grid">
              {MORE_TOOLS.map((tool) => (
                <article key={tool.title} className="tacos-more-card">
                  <div className="tacos-more-top">
                    <span className={`tacos-tool-icon tacos-tool-icon--${tool.type}`} aria-hidden="true">
                      {tool.type === 'acos' && '◎'}
                      {tool.type === 'roas' && '↗'}
                      {tool.type === 'keyword' && '⌕'}
                    </span>
                    <span className="tacos-free-badge">Free · No signup</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                  <Link to={tool.to} className="tacos-open-link">
                    Open the tool <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>

            <div className="tacos-read-next">
              <h3 className="tacos-read-next-title">Read next</h3>
              <div className="tacos-read-next-grid">
                {READ_NEXT_LINKS.map((linkItem) => (
                  <Link key={linkItem.label} to={linkItem.to} className="tacos-read-next-link">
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
      <section className="tacos-dark-cta">
        <div className="tacos-zz-top is-ivory" aria-hidden="true" />
        <div className="tacos-dark-cta-inner">
          <div className="tacos-dark-box-wrap">
            <img
              src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp"
              alt="Olifant marketing plan box"
              className="tacos-dark-box-img"
            />
          </div>

          <h2 className="tacos-dark-title">Want ads that grow your organic sales?</h2>
          <p className="tacos-dark-desc">
            Answer 5 quick questions and get your free marketing plan in 24 hours: where your Amazon account loses money, what to fix first and the results you can expect.
          </p>

          <Link to="/resources/free-marketing-plan" className="tacos-dark-btn">
            Get your free marketing plan
          </Link>
        </div>
      </section>
      </main>

    </div>
  );
};

export default AmazonTacosCalculator;