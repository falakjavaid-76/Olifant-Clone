import React from 'react';
import './benchmarks.css';

const BENCHMARK_ROWS = [
  {
    category: 'Supplements & Health',
    cpc: '$3.33',
    acos: '38.0%',
    conversion: '12.0%',
    orderValue: '$66.60',
    isSummary: false,
  },
  {
    category: 'Beauty & Personal Care',
    cpc: '$1.50',
    acos: '56.9%',
    conversion: '10.9%',
    orderValue: '$22.30',
    isSummary: false,
  },
  {
    category: 'Food & Beverage',
    cpc: '$1.72',
    acos: '40.7%',
    conversion: '11.2%',
    orderValue: '$40.67',
    isSummary: false,
  },
  {
    category: 'Pet Products',
    cpc: '$1.71',
    acos: '50.4%',
    conversion: '12.7%',
    orderValue: '$26.98',
    isSummary: false,
  },
  {
    category: 'Home & Kitchen',
    cpc: '$1.93',
    acos: '31.1%',
    conversion: '6.5%',
    orderValue: '$142.18',
    isSummary: false,
  },
  {
    category: 'Sports & Outdoors',
    cpc: '$1.14',
    acos: '36.4%',
    conversion: '6.6%',
    orderValue: '$50.32',
    isSummary: false,
  },
  {
    category: 'Fashion & Accessories',
    cpc: '$0.63',
    acos: '29.6%',
    conversion: '3.3%',
    orderValue: '$82.61',
    isSummary: false,
  },
  {
    category: 'Electronics & Tech',
    cpc: '$1.09',
    acos: '18.4%',
    conversion: '6.7%',
    orderValue: '$120.99',
    isSummary: false,
  },
  {
    category: 'All 8 categories',
    cpc: '$1.80',
    acos: '34.8%',
    conversion: '8.2%',
    orderValue: '$41.82',
    isSummary: true,
  },
];

const TAKEAWAY_CARDS = [
  {
    id: 'clicks',
    eyebrow: 'CLICKS',
    title: 'Supplement clicks cost 3.7x fashion clicks.',
    description:
      'A median $2.33 against $0.63. A bid that is profitable in one category can lose money in another.',
  },
  {
    id: 'acos',
    eyebrow: 'ACOS',
    title: 'Beauty runs the highest ACoS on the lowest order value.',
    description:
      '56.9% ACoS on a $22.30 median order. Profit comes from repeat buyers and bundles.',
  },
  {
    id: 'order-value',
    eyebrow: 'ORDER VALUE',
    title: 'Home and kitchen performs even with a lower conversion rate.',
    description:
      'A $142.18 median order means 6.5% ad conversion still pays back. The same rate would lose money in beauty.',
  },
];

const Benchmarks = () => {
  return (
    <section className="ind-benchmarks" aria-labelledby="ind-benchmarks-heading">
      <div className="ind-benchmarks-inner">
        <header className="ind-benchmarks-header">
          <p className="ind-benchmarks-eyebrow">OUR CATEGORY DATA</p>
          <h2 id="ind-benchmarks-heading" className="ind-benchmarks-title">
            Amazon ad benchmarks by category
          </h2>
          <p className="ind-benchmarks-subtitle">
            Median Sponsored Products results per account, September 2026, from the Amazon accounts we manage. The same budget buys very different results from one category to the next.
          </p>
        </header>

        <div className="ind-benchmarks-table-wrap">
          <table className="ind-benchmarks-table">
            <thead>
              <tr>
                <th>CATEGORY</th>
                <th>MEDIAN CPC</th>
                <th>MEDIAN ACOS</th>
                <th>AD CONVERSION</th>
                <th>ORDER VALUE</th>
              </tr>
            </thead>
            <tbody>
              {BENCHMARK_ROWS.map((row) => (
                <tr
                  key={row.category}
                  className={row.isSummary ? 'ind-benchmarks-summary-row' : undefined}
                >
                  <td className="ind-bench-cat">{row.category}</td>
                  <td>{row.cpc}</td>
                  <td>{row.acos}</td>
                  <td>{row.conversion}</td>
                  <td>{row.orderValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="ind-benchmarks-footnote">
          Ad conversion means orders per ad click, on Amazon&apos;s 7-day attribution. Categories assigned by brand.
        </p>

        <div className="ind-takeaways">
          <h3 className="ind-takeaways-heading">Three things the category data shows</h3>

          <div className="ind-takeaways-grid">
            {TAKEAWAY_CARDS.map((card) => (
              <article key={card.id} className="ind-takeaway-card">
                <p className="ind-takeaway-eyebrow">{card.eyebrow}</p>
                <h4 className="ind-takeaway-title">{card.title}</h4>
                <p className="ind-takeaway-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benchmarks;