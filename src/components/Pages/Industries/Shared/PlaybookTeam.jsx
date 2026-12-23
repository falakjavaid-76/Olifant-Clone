import React from 'react';
import './PlaybookTeam.css';

const PlaybookTeam = ({ team }) => {
  if (!team) return null;

  const { eyebrow, heading, subtext, members = [] } = team;

  return (
    <section className="team-sec" aria-labelledby="team-heading">
      <div className="team-sawtooth" aria-hidden="true" />

      <div className="team-wrap">
        <header className="team-head">
          {eyebrow && <p className="team-eyebrow">{eyebrow}</p>}
          <h2 id="team-heading" className="team-title">
            {heading}
          </h2>
          {subtext && <p className="team-subtext">{subtext}</p>}
        </header>

        <div className="team-grid">
          {members.map((member, idx) => (
            <article key={member.id || idx} className="team-card">
              {member.image && (
                <div className="team-card-media">
                  <img
                    src={member.image}
                    alt={member.imageAlt || member.title}
                    className={`team-card-img ${member.flip ? 'is-flipped' : ''}`}
                  />
                </div>
              )}

              <h3 className="team-card-title">{member.title}</h3>
              {member.description && (
                <p className="team-card-desc">{member.description}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlaybookTeam;