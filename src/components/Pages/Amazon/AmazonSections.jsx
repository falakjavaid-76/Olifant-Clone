import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './amazon-shared.css';

/* ==========================================================
   Shared building blocks for the five Amazon service pages
   (PPC management, DSP management, PPC audit, account health,
   account reinstatement). Every page file only holds its data
   and calls <AmazonPage data={...} />.
   ========================================================== */

const X_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8d5a07dc0b11b41e625d2d_X.svg';
const CHECK_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8d5e9099426b0fa468d130_Check.svg';
const PLAY_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cbcfc0f8d77ac8f5fb97_Play.svg';
const STEP_BADGES = [
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
];

const SQUARE_COLORS = { g: '#4f9a3a', y: '#ffd046', r: '#c0503a' };

/* background of each section type, used to draw the zig-zag edge */
const SECTION_BG = {
  strategy: 'ivory',
  metrics: 'ivory',
  founders: 'ivory',
  process: 'black',
  market: 'ivory',
  tech: 'green',
  team: 'cream',
  why: 'ivory',
  stories: 'green',
  results: 'green',
  cta: 'ivory',
  related: 'ivory',
  faq: 'ivory',
  final: 'yellow',
  cards8: 'ivory',
  lessons: 'dark',
  findings: 'ivory',
  services: 'ivory',
  timeline: 'ivory',
  beforeafter: 'cream',
  examples: 'ivory',
  parts: 'ivory',
  tiles: 'ivory',
  plan: 'ivory',
  markets: 'ivory',
  marketData: 'dark',
  abroad: 'cream',
};

const ZZ_CLASS = {
  cream: '',
  ivory: 'is-ivory',
  dark: 'is-dark',
  black: 'is-black',
  green: 'is-green',
  yellow: 'is-yellow',
};

/* ---------- small helpers ---------- */

const isInternal = (to) => typeof to === 'string' && to.startsWith('/');

/* internal path -> <Link>, external url -> <a> (opens in a new tab) */
const SmartLink = ({ to, className, children, ...rest }) =>
  isInternal(to) ? (
    <Link to={to} className={className} {...rest}>
      {children}
    </Link>
  ) : (
    <a
      href={to}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );

/* text with inline links / bold / highlighted words */
const Rich = ({ value }) => {
  if (!value) return null;
  if (typeof value === 'string') return <>{value}</>;
  return (
    <>
      {value.map((part, i) => {
        if (typeof part === 'string') {
          return <React.Fragment key={i}>{part}</React.Fragment>;
        }
        if (part.t === 'a') {
          return (
            <SmartLink key={i} to={part.to} className="az-inline-link">
              {part.label}
            </SmartLink>
          );
        }
        if (part.t === 'hl') {
          return (
            <mark key={i} className="az-hl">
              {part.text}
            </mark>
          );
        }
        return <strong key={i}>{part.text}</strong>;
      })}
    </>
  );
};

/* the hand-drawn underline that hides on hover */
const Swoosh = () => (
  <svg
    className="az-osw"
    viewBox="0 0 153 4"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M70.96 0C72.83 0 74.68 0 76.5 0C78.32 0 80.17 0 82.04 0C122.4 0 146.16 2.67 153 4C135.26 2.5 114.19 1.5 82.04 1.5C80.18 1.5 78.34 1.51 76.5 1.52C74.66 1.51 72.82 1.5 70.96 1.5C38.81 1.5 17.74 2.5 0 4C6.84 2.67 30.6 0 70.96 0Z" />
  </svg>
);

const Arrow = ({ size = 14 }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Trend = ({ down }) => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none">
    <path
      d={down ? 'M4 7l6 6 4-4 6 7M14 16h6v-6' : 'M4 17l6-6 4 4 6-7M14 8h6v6'}
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* text link with the swoosh underline underneath */
const UnderLink = ({ to, children, className = '' }) => (
  <SmartLink to={to} className={`az-ulink ${className}`}>
    <span className="az-ulink-row">
      {children} <Arrow />
    </span>
    <Swoosh />
  </SmartLink>
);

/* same look, but not a link itself (the whole card is the link) */
const UnderText = ({ children, className = '' }) => (
  <span className={`az-ulink ${className}`}>
    <span className="az-ulink-row">
      {children} <Arrow />
    </span>
    <Swoosh />
  </span>
);

const Zz = ({ zz }) =>
  zz === null || zz === undefined ? null : (
    <span className={`cs-zz-top ${zz}`} aria-hidden="true" />
  );

const Head = ({ eyebrow, title, text, light = false, className = '' }) => (
  <header className={`az-head ${light ? 'is-light' : ''} ${className}`}>
    {eyebrow && <p className="az-eyebrow">{eyebrow}</p>}
    <h2 className="az-h2">
      {Array.isArray(title)
        ? title.map((t, i) => (
            <React.Fragment key={i}>
              {i > 0 && <br className="az-br" />}
              {t}
            </React.Fragment>
          ))
        : title}
    </h2>
    {text ? (
      <p className="az-lead">
        <Rich value={text} />
      </p>
    ) : null}
  </header>
);

const hGrid = (n) =>
  n >= 4 ? '1.3fr 1.15fr 1fr 1.35fr' : '1.5fr 0.7fr 1.6fr';

/* marketplace map card (international expansion hero) */
const MapBox = ({ m }) => (
  <div className="az-hbox az-mapbox">
    <div className="az-hbox-head">
      <span>{m.title}</span>
      <b className="az-demo-pill">{m.badge}</b>
    </div>
    <div className="az-map-grid">
      <div className="az-map">
        {m.regions.map((r) => (
          <div key={r.label} className="az-map-region">
            <small>{r.label}</small>
            <div className="az-map-chips">
              {r.chips.map((c) => (
                <span key={c.code} className={`az-chip ${c.live ? 'is-live' : ''}`}>
                  <b>{c.code}</b>
                  <em>{c.domain}</em>
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="az-map-key">
          {m.key.map((k) => (
            <span key={k.text}>
              <i className={`az-chip-dot ${k.live ? 'is-live' : ''}`} />
              {k.text}
            </span>
          ))}
        </div>
      </div>
      <div className="az-map-side">
        <div className="az-hside-card">
          <small>{m.stat.small}</small>
          <b>{m.stat.big}</b>
          <span>{m.stat.text}</span>
        </div>
        <div className="az-map-listings">
          <small>{m.listingsTitle}</small>
          {m.listings.map((l) => (
            <div key={l.text} className="az-map-listing">
              <img src={l.img} alt="" loading="lazy" />
              <div>
                <small>{l.domain}</small>
                <p>{l.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <p className="az-map-foot">{m.foot}</p>
  </div>
);

/* ==========================================================
   HERO
   ========================================================== */
const Hero = ({ hero }) => (
  <header className="az-hero az-bg-cream">
    <div className="az-wrap az-hero-inner">
      <nav className="az-bc" aria-label="Breadcrumb">
        {hero.breadcrumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="az-bc-sep">/</span>}
            {c.to ? (
              <Link to={c.to} className="az-bc-link">
                {c.label}
              </Link>
            ) : (
              <span className="az-bc-current" aria-current="page">
                {c.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </nav>

      <h1 className="az-hero-title">
        {hero.titleLines.map((line, i) => (
          <span key={i} className="az-hero-line">
            {line}{' '}
          </span>
        ))}
      </h1>

      <p className="az-hero-sub">
        <Rich value={hero.subtitle} />
      </p>

      <div className="az-hero-ctas">
        <SmartLink to={hero.ctaTo} className="az-btn az-btn-yellow">
          <span className="az-btn-label">{hero.ctaLabel}</span>
        </SmartLink>
      </div>
      <p className="az-hero-note">{hero.note}</p>

      <div className="az-trust">
        {hero.trust.map((t, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="az-trust-sep" aria-hidden="true" />}
            <a href={t.to} target="_blank" rel="noopener noreferrer">
              <img src={t.src} alt={t.alt} width={t.width} height={t.height} />
            </a>
          </React.Fragment>
        ))}
      </div>

      {hero.footNote && (
        <p className="az-hero-foot">
          <Rich value={hero.footNote} />
        </p>
      )}

      {hero.cases && (
        <>
          <div className="az-cases">
            {hero.cases.map((c) => (
              <SmartLink key={c.to} to={c.to} className="az-case">
                <span className="az-case-logo">
                  <img src={c.logo} alt={c.alt} loading="lazy" />
                </span>
                <span className="az-case-pill">
                  {c.value} <Trend down={c.down} />
                </span>
                <span className="az-case-cap">
                  {c.caption.map((l, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <br />}
                      {l}
                    </React.Fragment>
                  ))}
                </span>
              </SmartLink>
            ))}
          </div>
          <div className="az-cases-all">
            {hero.casesAll.pre && <p className="az-cases-pre">{hero.casesAll.pre}</p>}
            <UnderLink to={hero.casesAll.to}>{hero.casesAll.label}</UnderLink>
          </div>
        </>
      )}

      {hero.mapBox && <MapBox m={hero.mapBox} />}

      {hero.box && (
        <div className="az-hbox">
          <div className="az-hbox-head">
            <span>{hero.box.title}</span>
            <b className="az-demo-pill">{hero.box.badge}</b>
          </div>
          <div className="az-hbox-grid">
            <div className="az-htable">
              <div
                className={`az-htable-row is-head ${hero.box.rows[0] && hero.box.rows[0].cells ? 'is-generic' : ''}`}
                style={{ '--az-hgrid': hGrid(hero.box.cols.length) }}
              >
                {hero.box.cols.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              {hero.box.rows.map((r, i) =>
                r.cells ? (
                  <div
                    key={i}
                    className="az-htable-row is-generic"
                    style={{ '--az-hgrid': hGrid(hero.box.cols.length) }}
                  >
                    <span className="az-htable-issue">
                      {r.img ? (
                        <img className="az-htable-img" src={r.img} alt="" loading="lazy" />
                      ) : (
                        <span className="az-htable-ic" aria-hidden="true">
                          {r.icon}
                        </span>
                      )}
                      <span>
                        <b>{r.title}</b>
                        <em>{r.sub}</em>
                      </span>
                    </span>
                    {r.cells.map((c, ci) =>
                      c.k === 'pill' ? (
                        <span key={ci} className={`az-htable-pill is-${c.tone}`}>
                          {c.text}
                        </span>
                      ) : c.k === 'bar' ? (
                        <span key={ci} className="az-cov">
                          <span className="az-cov-track">
                            <i className={c.tone ? `is-${c.tone}` : ''} style={{ width: `${c.pct}%` }} />
                          </span>
                          <b>{c.text}</b>
                        </span>
                      ) : (
                        <span key={ci} className="az-htable-txt">
                          {c.bold && <b>{c.bold}</b>} {c.text}
                        </span>
                      )
                    )}
                  </div>
                ) : (
                <div key={i} className="az-htable-row">
                  <span className="az-htable-issue">
                    <span className="az-htable-ic" aria-hidden="true">
                      {r.icon}
                    </span>
                    <span>
                      <b>{r.title}</b>
                      <em>{r.sub}</em>
                    </span>
                  </span>
                  <span className="az-htable-txt">{r.a}</span>
                  <span className={`az-htable-pill is-${r.tone}`}>{r.status}</span>
                  <span className="az-htable-txt">{r.next}</span>
                </div>
                )
              )}
            </div>
            <div className="az-hside">
              {hero.box.side.map((s, i) => (
                <div key={i} className={`az-hside-card ${s.light ? 'is-light' : ''}`}>
                  {s.small && <small>{s.small}</small>}
                  <b>{s.big}</b>
                  <span>{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  </header>
);

/* ==========================================================
   STRATEGY / APPROACH (problem rows with a data card)
   ========================================================== */
const CardBlock = ({ b }) => {
  switch (b.kind) {
    case 'stat':
      return (
        <div className="az-stat">
          <span className="az-stat-n">{b.big}</span>
          <p className="az-stat-l">{b.text}</p>
        </div>
      );
    case 'bar':
      return (
        <div className="az-bar">
          {b.segments.map((s, i) => (
            <span
              key={i}
              style={{ width: `${s.pct}%`, background: s.bg, color: s.color }}
            >
              {s.text}
            </span>
          ))}
        </div>
      );
    case 'key':
      return (
        <ul className={`az-key ${b.row ? 'is-row' : ''}`}>
          {b.items.map((k, i) => (
            <li key={i}>
              <i style={{ background: k.color }} />
              {k.bold && <b>{k.bold}</b>} {k.text}
            </li>
          ))}
        </ul>
      );
    case 'note':
      return <p className="az-note">{b.text}</p>;
    case 'placement':
      return (
        <div className="az-pl">
          <div className="az-pl-row is-head">
            {b.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {b.rows.map((r, i) => (
            <div key={i} className={`az-pl-row ${r.top ? 'is-top' : ''}`}>
              <span className="az-pl-n">{r.n}</span>
              <span className="az-pl-bar">
                <span className="az-pl-track">
                  <i style={{ width: `${r.pct}%` }} />
                </span>
                <em>{r.v}</em>
              </span>
              <span className="az-pl-a">{r.a}</span>
            </div>
          ))}
        </div>
      );
    case 'table2':
      return (
        <div className="az-t2">
          <div className="az-t2-row is-head">
            {b.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {b.rows.map((r, i) => (
            <div key={i} className="az-t2-row">
              <span className="az-t2-n">{r.n}</span>
              <span className="az-t2-a">{r.a}</span>
            </div>
          ))}
        </div>
      );
    case 'squares':
      return (
        <div className="az-sq">
          {b.runs.map(([c, n], ri) =>
            Array.from({ length: n }).map((_, i) => (
              <i key={`${ri}-${i}`} style={{ background: SQUARE_COLORS[c] }} />
            ))
          )}
        </div>
      );
    case 'ex':
      return (
        <div className="az-ex">
          {b.items.map((it, i) => (
            <div key={i} className={`az-ex-col is-${it.tone}`}>
              <p>{it.title}</p>
              {it.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
              <b>{it.result}</b>
            </div>
          ))}
        </div>
      );
    case 'vs':
      return (
        <div className="az-vs">
          {b.items.map((it, i) => (
            <div key={i} className={`az-vs-col is-${it.tone}`}>
              <p>{it.title}</p>
              <ul>
                {it.items.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case 'checklist':
      return (
        <ul className="az-check">
          {b.items.map((it, i) => (
            <li key={i}>
              <i aria-hidden="true" />
              <span>
                <b>{it.t}</b>
                <em>{it.s}</em>
              </span>
            </li>
          ))}
        </ul>
      );
    case 'arrow':
      return (
        <div className="az-arrow-note">
          <Arrow size={18} />
          {b.text}
        </div>
      );
    case 'svtable': {
      const n = b.head.length;
      const cols = n === 2 ? 'minmax(0, 1.7fr) minmax(0, 1fr)' : 'minmax(0, 1.7fr) minmax(0, 1fr) minmax(0, 1fr)';
      return (
        <div className="az-svt">
          <div className="az-svt-row is-head" style={{ gridTemplateColumns: cols }}>
            {b.head.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {b.rows.map((r, i) => (
            <div key={i} className="az-svt-row" style={{ gridTemplateColumns: cols }}>
              {r.map((c, ci) =>
                c.k === 'pill' ? (
                  <span key={ci} className={`az-svt-pill is-${c.tone}`}>
                    {c.text}
                  </span>
                ) : c.k === 'bold' ? (
                  <b key={ci} className="az-svt-b">
                    {c.text}
                  </b>
                ) : (
                  <span key={ci}>{c.text}</span>
                )
              )}
            </div>
          ))}
        </div>
      );
    }
    case 'svstep':
      return b.pct !== null && b.pct !== undefined ? (
        <div className="az-svs is-bar">
          <small>{b.label}</small>
          <span className="az-svs-track">
            <i style={{ width: `${b.pct}%` }} />
          </span>
          <b>{b.big}</b>
          <span className="az-svs-t">{b.text}</span>
        </div>
      ) : (
        <div className="az-svs">
          <small>{b.label}</small>
          <b>{b.big}</b>
          <span className="az-svs-t">{b.text}</span>
        </div>
      );
    case 'chatq':
      return <div className="az-chatq">{b.text}</div>;
    case 'chata':
      return (
        <div className="az-chata">
          <b>{b.tag}</b>
          {b.text}
        </div>
      );
    case 'chips':
      return (
        <div className="az-chips">
          {b.items.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      );
    case 'acctBars':
      return (
        <div className="az-ab">
          <p className="az-ab-cap">{b.top}</p>
          <div className="az-ab-total">
            <b>{b.totalTitle}</b>
            <span>{b.totalSub}</span>
          </div>
          <p className="az-ab-cap">{b.mid}</p>
          <div className="az-ab-chart">
            <div className="az-ab-up">
              {b.bars.map((x, i) => (
                <i key={i} style={{ height: x.h, background: x.c }} />
              ))}
            </div>
            <div className="az-ab-down">
              {b.bars.map((x, i) => (
                <i key={i} style={{ height: x.d || 0 }} />
              ))}
            </div>
          </div>
          <ul className="az-key is-row">
            {b.legend.map((k) => (
              <li key={k.t}>
                <i style={{ background: k.c }} />
                {k.t}
              </li>
            ))}
          </ul>
        </div>
      );
    case 'spendDots':
      return (
        <div className="az-sd">
          <div className="az-sd-left">
            <span className="az-sd-n">{b.big}</span>
            <p className="az-sd-h">{b.helper}</p>
            <p className="az-sd-p">{b.text}</p>
            <div className="az-sd-line" />
            <p className="az-sd-h">{b.cpcTitle}</p>
            {b.cpcs.map((c) => (
              <p key={c.l} className="az-sd-cpc">
                <b>{c.v}</b> {c.l}
              </p>
            ))}
            <p className="az-sd-src">{b.src}</p>
          </div>
          <div className="az-sd-right">
            <ul className="az-key">
              {b.legend.map((k) => (
                <li key={k.t}>
                  <i style={{ background: k.c }} />
                  {k.t}
                </li>
              ))}
            </ul>
            <div className="az-sd-dots">
              {Array.from({ length: 100 }).map((_, i) => (
                <i key={i} className={i < 100 - b.yellow ? '' : 'is-y'} />
              ))}
            </div>
          </div>
        </div>
      );
    case 'abtest':
      return (
        <div className="az-abt">
          {[b.a, b.b].map((x, i) => (
            <React.Fragment key={i}>
              {i === 1 && <span className="az-abt-up">{b.up}</span>}
              <div className={`az-abt-box ${i === 1 ? 'is-b' : 'is-a'}`}>
                <b>{x.title}</b>
                <span className="az-abt-s">{x.shoppers}</span>
                <span className="az-abt-o">
                  {x.orders}
                  <small>orders</small>
                </span>
                <span className="az-abt-n">{x.note}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      );
    default:
      return null;
  }
};

const Strategy = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-strategy">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-rows">
        {data.rows.map((row, i) => (
          <div key={i} className="az-row">
            <div className="az-row-text">
              <h3 className="az-row-title">{row.title}</h3>
              {['bad', 'good'].map((k) => (
                <div key={k} className="az-row-item">
                  <p className={`az-row-label ${k === 'good' ? 'is-green' : ''}`}>
                    {row[k].label}
                  </p>
                  <div className="az-row-body">
                    <img
                      src={k === 'good' ? CHECK_ICON_URL : X_ICON_URL}
                      alt={k === 'good' ? 'Checkmark' : 'X sign'}
                      className="az-row-icon"
                    />
                    <div>
                      <p className="az-row-p1">
                        <Rich value={row[k].lead} />
                      </p>
                      <p className="az-row-p2">
                        <Rich value={row[k].body} />
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="az-row-visual">
              <div className="az-dcard">
                <div className="az-dcard-head">
                  <span className="az-dcard-label">{row.card.label}</span>
                  {row.card.tag && <span className="az-dcard-tag">{row.card.tag}</span>}
                </div>
                {row.card.blocks.map((b, bi) => (
                  <CardBlock key={bi} b={b} />
                ))}
                {row.card.foot && (
                  <div className="az-dcard-foot">
                    <b>{row.card.foot.bold}</b>
                    {row.card.foot.text && (
                      <span>
                        <Rich value={row.card.foot.text} />
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   METRIC BANNER
   ========================================================== */
const Metrics = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-metrics">
    <Zz zz={zz} />
    <div className="az-wrap">
      <div className="az-metrics-box">
        <h2 className="az-metrics-title">
          {data.titleLines.map((l, i) => (
            <React.Fragment key={i}>
              {i > 0 && <br className="az-br" />}
              {l}
            </React.Fragment>
          ))}
        </h2>
        <p className="az-metrics-text">{data.text}</p>
        <div className="az-metrics-grid">
          {data.items.map((m, i) => (
            <div key={i} className="az-metric">
              <b>{m.value}</b>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ==========================================================
   FOUNDERS (video cards)
   ========================================================== */
const Founders = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-founders">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-founders-grid">
        {data.items.map((f) => (
          <SmartLink key={f.to} to={f.to} className="az-founder">
            <span className="az-founder-media">
              <img src={f.img} alt={f.alt} loading="lazy" />
              <span className="az-founder-pill">{f.badge}</span>
            </span>
            <span className="az-founder-bottom">
              <span>
                <span className="az-founder-name">{f.name}</span>
                <span className="az-founder-role">{f.role}</span>
              </span>
              <span className="az-founder-play">
                <img src={PLAY_ICON_URL} alt="" />
              </span>
            </span>
          </SmartLink>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   PROCESS (setup steps + loop around a hub)
   ========================================================== */
const Step = ({ s, area = '' }) => (
  <article className={`az-step ${area}`}>
    <div className="az-step-head">
      <span className="az-step-n">{s.n}</span>
      <h3>{s.title}</h3>
    </div>
    <p className="az-step-text">{s.text}</p>
    {s.bullets && s.bullets.length > 0 && (
      <>
        <p className="az-step-inc">{s.incLabel}</p>
        <ul>
          {s.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </>
    )}
  </article>
);

const Process = ({ data, zz }) => (
  <section className="az-sec az-bg-black az-process">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} light />
      <div className="az-proc-box">
        <p className="az-tag-wrap">
          <span className="az-tag">{data.setupTag}</span>
        </p>
        <div className="az-setup">
          <Step s={data.setup[0]} />
          <span className="az-setup-link" aria-hidden="true" />
          <Step s={data.setup[1]} />
        </div>

        <p className="az-tag-wrap is-mid">
          <span className="az-tag">{data.loopTag}</span>
        </p>
        <div className="az-loop">
          {data.loop.map((s, i) => (
            <Step key={i} s={s} area={`is-c${i + 1}`} />
          ))}
          {data.pills.map((p, i) => (
            <span key={p} className={`az-k is-k${i + 1}`} aria-hidden="true">
              <span className="az-k-pill">{p}</span>
            </span>
          ))}
          <div className="az-hub">
            <span>{data.hub}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ==========================================================
   WHERE WE WORK (3 cards)
   ========================================================== */
const Market = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-market">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head title={data.title} text={data.text} eyebrow={data.eyebrow} />
      <div className="az-market-grid">
        {data.cards.map((c) => (
          <article key={c.title} className="az-market-card">
            <span className="az-badge">{c.badge}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   OLIFANT AI (tech / you are here / talent)
   ========================================================== */
const Tech = ({ data, zz }) => (
  <section className="az-sec az-bg-green az-tech">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />

      <div className="az-ai-stage" aria-hidden="false">
        <div className="az-ai-layer is-top">
          <img src={data.images[0]} alt="Olifant AI block showcase" loading="lazy" />
          <div className="az-ai-label is-left is-tech">
            <span className="az-ai-label-text">
              <b>{data.topLabel}</b>
              <em>{data.topText}</em>
            </span>
            <span className="az-ai-line" />
          </div>
        </div>
        <div className="az-ai-layer is-mid">
          <img src={data.images[1]} alt="Client position in Olifant AI process" loading="lazy" />
          <div className="az-ai-you">
            <span>{data.youText}</span>
            <img src={data.youArrow} alt="" loading="lazy" />
          </div>
        </div>
        <div className="az-ai-layer is-bottom">
          <img src={data.images[2]} alt="Olifant team bridging between client and tech" loading="lazy" />
          <div className="az-ai-label is-left is-talent">
            <span className="az-ai-label-text">
              <b>{data.bottomLabel}</b>
              <em>{data.bottomText}</em>
            </span>
            <span className="az-ai-line" />
          </div>
        </div>
      </div>

      <div className="az-ai-rows">
        {data.mobile.map((r, i) => (
          <div key={i} className={`az-ai-row ${r.you ? 'is-you' : ''}`}>
            <img src={data.images[i]} alt="" loading="lazy" />
            <div>
              <b>{r.title}</b>
              <span>{r.text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   TEAM (PPC management only)
   ========================================================== */
const Team = ({ data, zz }) => (
  <section className="az-sec az-bg-cream az-team">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className={`az-team-grid is-${data.cards.length}`}>
        {data.cards.map((c) => (
          <article key={c.title} className="az-team-card">
            <img src={c.img} alt="" loading="lazy" />
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   WHY US (+ comparison table) / MEASUREMENT cards
   ========================================================== */
const Why = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-why">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className={`az-why-grid ${data.cards.length === 3 ? 'is-three' : ''}`}>
        {data.cards.map((c) => (
          <article key={c.title} className="az-why-card">
            <span className="az-why-icon">
              <img src={c.icon} alt="" loading="lazy" />
            </span>
            <h3>{c.title}</h3>
            <p>
              <Rich value={c.text} />
            </p>
          </article>
        ))}
      </div>

      {data.compare && (
        <div
          className={`az-compare ${data.compare.cols.length >= 5 ? 'is-wide' : ''} ${data.compare.dark ? 'is-dark' : ''}`}
          style={{ '--az-cols': data.compare.cols.length }}
        >
          <h3 className="az-compare-title">{data.compare.title}</h3>
          {data.compare.sub && <p className="az-compare-sub">{data.compare.sub}</p>}
          <div className="az-compare-scroll">
            <table>
              <thead>
                <tr>
                  {data.compare.cols.map((c, i) => (
                    <th key={i} scope="col" className={i === 1 ? 'is-o' : ''}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.compare.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={i === 0 ? 'is-o' : ''}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="az-swipe">Swipe to compare →</p>
        </div>
      )}
    </div>
  </section>
);

/* ==========================================================
   CLIENT STORIES (dark result cards + light quote cards)
   ========================================================== */
const StoryCard = ({ c, featured }) => (
  <SmartLink
    to={c.to}
    className={`az-story ${featured ? 'is-featured' : 'is-small'}`}
  >
    {featured ? (
      <>
        <span className="az-story-metric">{c.metric}</span>
        <span className="az-story-label">{c.label}</span>
      </>
    ) : (
      <>
        <span className="az-story-stars" aria-label="5 out of 5 stars">
          ★★★★★
        </span>
        <span className="az-story-heading">{c.heading}</span>
      </>
    )}
    <span className="az-story-how">
      <b>{c.howLabel}</b> {c.how}
    </span>
    <span className="az-story-quote">
      <Rich value={c.quote} />
    </span>
    <span className="az-story-foot">
      <span className="az-story-who">
        <img src={c.img} alt={c.name} width="44" height="44" loading="lazy" />
        <span>
          <span className="az-story-name">{c.name}</span>
          <span className="az-story-role">{c.role}</span>
        </span>
      </span>
      <UnderText className="az-story-link">Read the case study</UnderText>
    </span>
  </SmartLink>
);

const Stories = ({ data, zz }) => (
  <section className="az-sec az-bg-green az-stories">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head title={data.title} text={data.text} />
      <div className="az-story-row is-featured">
        {data.featured.map((c) => (
          <StoryCard key={c.to} c={c} featured />
        ))}
      </div>
      {data.small.length > 0 && (
        <div className="az-story-row is-small">
          {data.small.map((c) => (
            <StoryCard key={c.to} c={c} />
          ))}
        </div>
      )}
    </div>
  </section>
);

/* DSP page: logos with results */
const Results = ({ data, zz }) => (
  <section className="az-sec az-bg-green az-results">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head title={data.title} text={data.text} />
      <div className="az-results-grid">
        {data.cases.map((c) => (
          <SmartLink key={c.to} to={c.to} className="az-case is-plain">
            <span className="az-case-logo">
              <img src={c.logo} alt={c.alt} loading="lazy" />
            </span>
            <span className="az-case-pill">
              {c.value} <Trend />
            </span>
            <span className="az-case-cap">
              {c.caption.map((l, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {l}
                </React.Fragment>
              ))}
            </span>
          </SmartLink>
        ))}
      </div>
      <div className="az-cases-all">
        <UnderLink to={data.more.to}>{data.more.label}</UnderLink>
      </div>
    </div>
  </section>
);

/* ==========================================================
   "HOW IT STARTS" steps
   ========================================================== */
const Cta = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-cta">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head title={data.title} text={data.text} />
      <div className="az-cta-steps">
        {data.steps.map((s, i) => (
          <article key={s.title} className="az-cta-step">
            <span className="az-cta-n">
              <img src={STEP_BADGES[i]} alt={`step ${i + 1}`} loading="lazy" />
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
      {data.guarantee && (
        <p className="az-guarantee">
          <span>
            <Rich value={data.guarantee} />
          </span>
        </p>
      )}
      {data.extra && (
        <p className="az-cta-extra">
          <Rich value={data.extra} />
        </p>
      )}
    </div>
  </section>
);

/* ==========================================================
   RELATED SERVICES (whole card is the link)
   ========================================================== */
const Related = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-related">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} />
      <div className="az-related-grid">
        {data.cards.map((c) => (
          <SmartLink key={c.to} to={c.to} className="az-related-card">
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <UnderText className="is-yellow">{c.more.replace('→', '').trim()}</UnderText>
          </SmartLink>
        ))}
      </div>
    </div>
  </section>
);

/* ==========================================================
   FAQ
   ========================================================== */
const Faq = ({ data, zz }) => {
  const [open, setOpen] = useState(
    data.openAll ? data.items.map((_, i) => i) : []
  );
  const toggle = (i) =>
    setOpen((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <section className="az-sec az-bg-ivory az-faq">
      <Zz zz={zz} />
      <div className="az-wrap">
        <Head title={data.title} text={data.text} />
        <div className={`az-faq-layout ${data.side ? 'has-side' : ''}`}>
          <div className="az-faq-list">
            {data.items.map((it, i) => {
              const isOpen = open.includes(i);
              return (
                <div key={it.q} className={`az-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="az-faq-trigger"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                  >
                    <span className="az-faq-q">{it.q}</span>
                    <span className="az-faq-icon" aria-hidden="true">
                      {isOpen ? '×' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="az-faq-a">
                      <Rich value={it.a} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {data.side && (
            <aside className="az-faq-side">
              <div className="az-faq-card">
                <span className="az-faq-avatar">
                  <img src={data.side.avatar} alt={`${data.side.name}, ${data.side.role}`} />
                </span>
                <h3 className="az-faq-name">{data.side.name}</h3>
                <p className="az-faq-role">{data.side.role}</p>
                <h4 className="az-faq-card-title">{data.side.title}</h4>
                <p className="az-faq-card-text">{data.side.text}</p>
                <SmartLink to={data.side.button.to} className="az-btn az-btn-yellow az-btn-block">
                  <span className="az-btn-label">{data.side.button.label}</span>
                </SmartLink>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
};

/* ==========================================================
   FINAL YELLOW CTA
   ========================================================== */
const Final = ({ data, zz }) => (
  <section className="az-sec az-bg-yellow az-final">
    <Zz zz={zz} />
    <div className="az-wrap az-final-inner">
      <h2 className="az-final-title">
        {data.titleLines.map((l, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br className="az-br" />}
            {l}
          </React.Fragment>
        ))}
      </h2>
      <p className="az-final-text">{data.text}</p>
      <SmartLink to={data.button.to} className="az-btn az-btn-black">
        <span className="az-btn-label">{data.button.label}</span>
      </SmartLink>
    </div>
  </section>
);

/* ==========================================================
   ACCOUNT HEALTH / REINSTATEMENT extra sections
   ========================================================== */
const Cards8 = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-cards8">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-c8-grid">
        {data.cards.map((c) => (
          <article key={c.n} className="az-c8-card">
            <span className="az-c8-n">{c.n}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
      {data.quote && (
        <div className="az-quote">
          <p>{data.quote.text}</p>
          <div className="az-quote-who">
            <img src={data.quote.img} alt={data.quote.name} />
            <span>
              <b>{data.quote.name}</b>
              <em>{data.quote.role}</em>
            </span>
            <UnderLink to={data.quote.link.to} className="az-quote-link">
              {data.quote.link.label}
            </UnderLink>
          </div>
        </div>
      )}
    </div>
  </section>
);

const Lessons = ({ data, zz }) => (
  <section className="az-sec az-bg-dark az-lessons">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} light />
      <div className="az-less-stats">
        {data.stats.map((s) => (
          <div key={s.text} className="az-less-stat">
            <b>{s.big}</b>
            <span>{s.text}</span>
          </div>
        ))}
      </div>
      <h3 className="az-less-title">{data.lessonsTitle}</h3>
      <div className="az-less-grid">
        {data.lessons.map((l) => (
          <article key={l.title} className="az-less-card">
            <small>{l.tag}</small>
            <h3>{l.title}</h3>
            <p>{l.text}</p>
          </article>
        ))}
      </div>
      <p className="az-less-note">{data.note}</p>
    </div>
  </section>
);

/* ==========================================================
   PAGE
   ========================================================== */

/* ==========================================================
   NEW SECTIONS (account audit, listing, launch, international ...)
   ========================================================== */

/* "What our audits find" stat cards */
const Findings = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-findings">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.titleLines} text={data.text} />
      <div className="az-find-grid">
        {data.cards.map((c) => (
          <article key={c.n + c.who} className="az-find-card">
            <span className="az-find-n">{c.n}</span>
            <p className="az-find-t">{c.text}</p>
            <span className="az-find-w">{c.who}</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* card grids: audit scope, brand services, "where we work", account needs */
const Services = ({ data, zz }) => {
  const hasItems = data.cards.some((c) => c.items);
  return (
    <section className={`az-sec az-services az-bg-${data.bg || 'ivory'}`}>
      <Zz zz={zz} />
      <div className="az-wrap">
        <Head eyebrow={data.eyebrow} title={data.titleLines} text={data.text} />
        <div
          className={`az-svc-grid is-${data.cards.length} ${data.icons ? 'has-icons' : ''} ${hasItems ? 'has-items' : ''}`}
        >
          {data.cards.map((c) => (
            <article key={c.title} className="az-svc-card">
              {c.icon && (
                <span className="az-svc-icon">
                  <img src={c.icon} alt="" loading="lazy" />
                </span>
              )}
              <div className="az-svc-body">
                {c.tag && (
                  <span className={`az-svc-tag ${hasItems ? 'is-text' : 'is-pill'}`}>{c.tag}</span>
                )}
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.items && (
                  <ul className="az-svc-list">
                    {c.items.map((li) => (
                      <li key={li}>
                        <i aria-hidden="true" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* vertical numbered process */
const Timeline = ({ data, zz }) => (
  <section className={`az-sec az-timeline az-bg-${data.bg || 'ivory'}`}>
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <ol className="az-tl">
        {data.steps.map((st, i) => (
          <li key={st.title} className="az-tl-step">
            <span className="az-tl-n">{st.n || i + 1}</span>
            <div className="az-tl-body">
              <h3>{st.title}</h3>
              <p>{st.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/* Before / After product page toggle (SEO) */
const BeforeAfter = ({ data, zz }) => {
  const [tab, setTab] = useState(0);
  return (
    <section className="az-sec az-bg-cream az-ba">
      <Zz zz={zz} />
      <div className="az-wrap">
        <Head title={data.title} text={data.text} />
        <div className="az-ba-tabs" role="tablist">
          {data.tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={`az-ba-tab ${tab === i ? 'is-active' : ''}`}
              onClick={() => setTab(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="az-ba-img">
          <img src={data.tabs[tab].img} alt={`${data.tabs[tab].label} product page`} loading="lazy" />
        </div>
      </div>
    </section>
  );
};

/* live listing examples (listing optimization) */
const Examples = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-examples">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-ex-grid">
        {data.cards.map((c) => (
          <article key={c.brand} className="az-exc">
            <div className="az-exc-top">
              <h3>
                {c.brand} <em>{c.cat}</em>
              </h3>
              <a href={c.live} target="_blank" rel="noopener noreferrer" className="az-exc-live">
                {c.live ? 'Live on Amazon' : ''} <Arrow size={12} />
              </a>
            </div>
            <div className="az-exc-listing">
              <img className="az-exc-img" src={c.img} alt={c.brand} loading="lazy" />
              <div className="az-exc-tx">
                <span className="az-exc-k">{c.titleLabel}</span>
                <p className="az-exc-title">{c.title}</p>
                <span className="az-exc-k">{c.bulletsLabel}</span>
                <ul>
                  {c.bullets.map((b, i) => (
                    <li key={i}>
                      {b.b && <b>{b.b}</b>} {b.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="az-exc-a">
              <span className="az-exc-k">{c.aplusLabel}</span>
              <img src={c.aplus} alt={`${c.brand} A+ Content`} loading="lazy" />
            </div>
            <div className="az-exc-foot">
              <p>
                <b>{c.didLabel}</b> {c.did}
              </p>
              <div className="az-exc-res">
                <span className="az-exc-r">
                  <b>{c.resultBig}</b> {c.resultText}
                </span>
                <SmartLink to={c.caseTo} className="az-ulink">
                  <span className="az-ulink-row">
                    {c.caseLabel} <Arrow />
                  </span>
                  <Swoosh />
                </SmartLink>
              </div>
            </div>
          </article>
        ))}
      </div>
      {data.note && <p className="az-sec-note">{data.note}</p>}
    </div>
  </section>
);

/* "every part of your listing has one job" */
const Parts = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-parts">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-parts-grid">
        {data.cards.map((c) => (
          <article key={c.n + c.title} className="az-part">
            <span className="az-part-n">{c.n}</span>
            <small>{c.tag}</small>
            <h3>{c.title}</h3>
            <p>
              <Rich value={c.text} />
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* launch result tiles */
const Tiles = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-tiles">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-tiles-grid">
        {data.cards.map((c) => (
          <article key={c.name} className="az-tile">
            <div className="az-tile-img">
              <img src={c.img} alt={c.name} loading="lazy" />
            </div>
            <div className="az-tile-body">
              <h3>{c.name}</h3>
              <em>{c.cat}</em>
              <b>{c.big}</b>
              <span>{c.label}</span>
            </div>
          </article>
        ))}
      </div>
      {data.more && (
        <p className="az-sec-note is-more">
          {data.more.pre}{' '}
          <SmartLink to={data.more.to} className="az-inline-link">
            {data.more.label}
          </SmartLink>
        </p>
      )}
    </div>
  </section>
);

/* first 90 days plan */
const Plan = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-plan">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-plan-grid">
        {data.phases.map((ph) => (
          <article key={ph.title} className="az-phase">
            <small>{ph.days}</small>
            <h3>{ph.title}</h3>
            <ul>
              {ph.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="az-plan-notes">
        {data.notes.map((n) => (
          <div key={n.title} className={`az-plan-note ${n.dark ? 'is-dark' : ''}`}>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* what changes in each market */
const Markets = ({ data, zz }) => (
  <section className="az-sec az-bg-ivory az-markets">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-mk-grid">
        {data.cards.map((c) => (
          <article key={c.title} className="az-mk">
            <div className="az-mk-h">
              {c.codes.map((code, i) => (
                <span key={code} className="az-mk-code">
                  {code}
                </span>
              ))}
              <em>{c.domains.join(' · ')}</em>
            </div>
            <h3>{c.title}</h3>
            <ul>
              {c.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
        {data.cta && (
          <SmartLink to={data.cta.to} className="az-mk is-cta">
            <h3>{data.cta.title}</h3>
            <p>{data.cta.text}</p>
            <UnderText>{data.cta.label}</UnderText>
          </SmartLink>
        )}
      </div>
      {data.note && <p className="az-sec-note">{data.note}</p>}
    </div>
  </section>
);

/* marketplace benchmark table + lessons (dark) */
const MarketData = ({ data, zz }) => (
  <section className="az-sec az-bg-dark az-mdata">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} light />
      <div className="az-md-chart">
        <div className="az-md-row is-head">
          {data.cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        {data.rows.map((r) => (
          <div key={r.name} className="az-md-row">
            <span className="az-md-name">{r.name}</span>
            <span className="az-md-bar">
              <span className="az-md-track">
                <i className="is-acos" style={{ width: `${r.acosPct}%` }} />
              </span>
              <b>{r.acos}</b>
            </span>
            <span className="az-md-bar">
              <span className="az-md-track">
                <i className="is-conv" style={{ width: `${r.convPct}%` }} />
              </span>
              <b>{r.conv}</b>
            </span>
          </div>
        ))}
        <p className="az-md-foot">{data.footnote}</p>
      </div>
      <div className="az-less-grid">
        {data.lessons.map((l) => (
          <article key={l.title} className="az-less-card">
            <small>{l.tag}</small>
            <h3>{l.title}</h3>
            <p>{l.text}</p>
          </article>
        ))}
      </div>
      <p className="az-less-note">{data.note}</p>
    </div>
  </section>
);

/* brands we run in more than one market */
const Abroad = ({ data, zz }) => (
  <section className="az-sec az-bg-cream az-abroad">
    <Zz zz={zz} />
    <div className="az-wrap">
      <Head eyebrow={data.eyebrow} title={data.title} text={data.text} />
      <div className="az-ab-grid">
        {data.cards.map((c) => (
          <article key={c.name} className="az-abc">
            <div className="az-abc-imgs">
              {c.imgs.map((src, i) => (
                <span key={i}>
                  <img src={src} alt="" loading="lazy" />
                </span>
              ))}
            </div>
            <h3>{c.name}</h3>
            <em className="az-abc-cat">{c.cat}</em>
            <div className="az-abc-chips">
              {c.chips.map((ch) => (
                <i key={ch}>{ch}</i>
              ))}
            </div>
            {c.big && (
              <div className="az-abc-key">
                <b>{c.big}</b>
                <span>{c.label}</span>
              </div>
            )}
            <p>{c.text}</p>
            {c.to && (
              <SmartLink to={c.to} className="az-ulink">
                <span className="az-ulink-row">
                  {c.link} <Arrow />
                </span>
                <Swoosh />
              </SmartLink>
            )}
          </article>
        ))}
      </div>
      {data.note && <p className="az-sec-note">{data.note}</p>}
    </div>
  </section>
);

const SECTIONS = {
  strategy: Strategy,
  metrics: Metrics,
  founders: Founders,
  process: Process,
  market: Market,
  tech: Tech,
  team: Team,
  why: Why,
  stories: Stories,
  results: Results,
  cta: Cta,
  related: Related,
  faq: Faq,
  final: Final,
  cards8: Cards8,
  lessons: Lessons,
  findings: Findings,
  services: Services,
  timeline: Timeline,
  beforeafter: BeforeAfter,
  examples: Examples,
  parts: Parts,
  tiles: Tiles,
  plan: Plan,
  markets: Markets,
  marketData: MarketData,
  abroad: Abroad,
};

const AmazonPage = ({ data, pageClass = '' }) => {
  let prev = 'cream';

  return (
    <main className={`cs-page az-page ${pageClass}`}>
      <Hero hero={data.hero} />
      {data.sections.map((section, i) => {
        const Section = SECTIONS[section.type];
        if (!Section) return null;
        const bg = section.bg || SECTION_BG[section.type];
        const zz = bg !== prev ? ZZ_CLASS[prev] : null;
        prev = bg;
        return <Section key={`${section.type}-${i}`} data={section} zz={zz} />;
      })}
    </main>
  );
};

export default AmazonPage;