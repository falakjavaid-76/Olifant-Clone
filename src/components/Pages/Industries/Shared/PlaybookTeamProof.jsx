import React from 'react';
import './PlaybookTeamProof.css';

const PlaybookTeamProof = ({ teamProof }) => {
  if (!teamProof) return null;

  const { heading, subtext, stats = [] } = teamProof;

  return (
    <section className="pb-proof" aria-labelledby="pb-proof-heading">
      <div className="pb-proof-inner">
        <header className="pb-proof-header">
          <h2 id="pb-proof-heading" className="pb-proof-heading">
            {heading}
          </h2>
          {subtext && <p className="pb-proof-subtext">{subtext}</p>}
        </header>

        <div className="pb-proof-grid">
          {stats.map((item, idx) => (
            <div key={item.id || idx} className="pb-proof-stat">
              <div className="pb-proof-value">{item.value}</div>
              <p className="pb-proof-label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlaybookTeamProof;