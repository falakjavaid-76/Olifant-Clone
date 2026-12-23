import React from 'react';
import { CheckIcon, DashIcon, CrossIcon } from './icons';
import './CompareSection.css';

const compareData = {
  h2: 'How Olifant Digital compares',
  p: 'How we compare with a typical Amazon agency, a freelancer, an in-house hire and software only.',
  cols: ['Olifant Digital', 'Typical Amazon agency', 'Freelancer', 'In-house hire', 'Software only'],
  rows: [
    {
      id: 'row-1',
      h: 'Specialists with 7+ years on Amazon',
      sub: 'Account manager, PPC, designer, copywriter',
      cells: [
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 'n',
        },
      ],
    },
    {
      id: 'row-2',
      h: 'The whole Amazon account',
      sub: 'PPC, DSP, SEO, A+ Content, catalog',
      cells: [
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
      ],
    },
    {
      id: 'row-3',
      h: 'Daily PPC management',
      sub: 'Bids, budgets and search terms checked every day',
      cells: [
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
      ],
    },
    {
      id: 'row-4',
      h: 'Listings built to convert',
      sub: 'Titles, images and A+ Content, A/B tested on Amazon',
      cells: [
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 'n',
        },
      ],
    },
    {
      id: 'row-5',
      h: 'A strategy for every product',
      sub: 'Built on margin, rank and stock',
      cells: [
        {
          k: 'y',
        },
        {
          k: 'n',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 'n',
        },
      ],
    },
    {
      id: 'row-6',
      h: 'Our own AI platform',
      sub: 'Olifant AI checks accounts daily',
      cells: [
        {
          k: 'y',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 'y',
        },
      ],
    },
    {
      id: 'row-7',
      h: 'Benchmarks from 50+ Amazon accounts',
      sub: 'Published research',
      cells: [
        {
          k: 'y',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 's',
        },
      ],
    },
    {
      id: 'row-8',
      h: 'Weekly reporting',
      sub: 'Weekly reports and a direct Slack channel',
      cells: [
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 's',
        },
        {
          k: 'y',
        },
        {
          k: 's',
        },
      ],
    },
    {
      id: 'row-9',
      h: 'Pricing',
      sub: 'How you pay',
      cells: [
        {
          t: 'From $2,000 per month',
        },
        {
          t: 'Often a % of ad spend or sales',
        },
        {
          t: 'Hourly or per project',
        },
        {
          t: 'A full salary plus benefits',
        },
        {
          t: 'Monthly subscription, you do the work',
        },
      ],
    },
    {
      id: 'row-10',
      h: 'Month to month',
      sub: 'No 6 to 12 month lock-in',
      cells: [
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 'y',
        },
        {
          k: 's',
        },
        {
          k: 'y',
        },
      ],
    },
    {
      id: 'row-11',
      h: '60-day refund on our fees',
      sub: 'If performance does not improve',
      cells: [
        {
          k: 'y',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
        {
          k: 'n',
        },
      ],
    },
  ],
  sumLead: 'In short:',
  sum: 'Olifant Digital covers every row. A typical Amazon agency sometimes covers the whole account, a freelancer covers one part such as PPC or listings, an in-house hire depends on one person\'s skills, and software gives you the tools without the people to act on them.',
};

/* y = yes, s = sometimes, n = no */
const CELL_ICON = { y: CheckIcon, s: DashIcon, n: CrossIcon };
const CELL_LABEL = { y: 'Yes', s: 'Sometimes', n: 'No' };

const CompareSection = () => {
  return (
    <section className="home-compare-section">
      <div className="home-compare-container">
        <div className="home-compare-header">
          <h2 className="home-h2">{compareData.h2}</h2>
          <p className="home-lead home-compare-subtitle">{compareData.p}</p>
        </div>

        <div className="home-compare-table-wrap">
          <table className="home-compare-table">
            <thead>
              <tr>
                <th className="home-compare-th-empty" aria-label="Comparison criteria" />
                {compareData.cols.map((col, index) => (
                  <th
                    key={col}
                    scope="col"
                    className={index === 0 ? 'home-compare-th is-olifant' : 'home-compare-th'}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareData.rows.map((row) => (
                <tr key={row.id} className="home-compare-row">
                  <th scope="row" className="home-compare-feature">
                    <span className="home-compare-feature-title">{row.h}</span>
                    <span className="home-compare-feature-sub">{row.sub}</span>
                  </th>
                  {row.cells.map((cell, index) => {
                    const Icon = cell.k ? CELL_ICON[cell.k] : null;
                    return (
                      <td
                        key={index}
                        className={`home-compare-cell${index === 0 ? ' is-olifant' : ''}${
                          cell.k ? ` is-${cell.k}` : ''
                        }`}
                      >
                        {Icon ? (
                          <>
                            <Icon size={20} />
                            <span className="home-compare-sr">{CELL_LABEL[cell.k]}</span>
                          </>
                        ) : (
                          <span className="home-compare-cell-text">{cell.t}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="home-compare-key" aria-hidden="true">
          <span><CheckIcon size={18} /> Yes</span>
          <span><DashIcon size={18} /> Sometimes</span>
          <span><CrossIcon size={18} /> No</span>
        </div>

        <p className="home-compare-summary">
          <strong>{compareData.sumLead}</strong> {compareData.sum}
        </p>
      </div>
    </section>
  );
};

export default CompareSection;
