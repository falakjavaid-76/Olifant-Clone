import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './creativestudio.css';

const X_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8d5a07dc0b11b41e625d2d_X.svg';
const CHECK_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8d5e9099426b0fa468d130_Check.svg';

const ArrowBadge = ({ direction = 'right' }) => {
  const rotationMap = {
    right: '0deg',
    down: '90deg',
    left: '180deg',
    up: '-90deg',
  };

  return (
    <span
      className="cs-proc-arrow"
      style={{ transform: `rotate(${rotationMap[direction] || '0deg'})` }}
      aria-hidden="true"
    >
      <svg width="22" height="22" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="#19130D" />
        <path
          d="M7 12h10m-4-4 4 4-4 4"
          fill="none"
          stroke="#FFD046"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

const LinkArrow = () => (
  <svg
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ProcessStepCard = ({ step, extraClass = '' }) => {
  if (!step) return null;

  return (
    <article className={`cs-proc-card ${extraClass}`}>
      <div className="cs-proc-card-head">
        <span className="cs-proc-num">{step.number}</span>
        <h3 className="cs-proc-card-title">{step.title}</h3>
      </div>

      {step.description && (
        <p className="cs-proc-card-desc">{step.description}</p>
      )}

      {step.includedLabel && (
        <p className="cs-proc-inc-label">{step.includedLabel}</p>
      )}

      {step.bullets && step.bullets.length > 0 && (
        <ul className="cs-proc-list">
          {step.bullets.map((bullet, idx) => (
            <li key={idx} className="cs-proc-list-item">
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

const RenderLink = ({ to, href, className, children, onClick, ...rest }) => {
  const target = to || href || '#';
  const isExternal =
    typeof target === 'string' &&
    (target.startsWith('http://') || target.startsWith('https://'));

  if (isExternal) {
    return (
      <a
        href={target}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={target} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
};

/* One "problem + fix" row: text on the left, visual card on the right */
const ProblemFixBlock = ({ item, onNavigate }) => {
  if (!item) return null;

  const handleNav = (e, target) => {
    if (typeof onNavigate === 'function' && target && !target.startsWith('http')) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  const card = item.card || {};

  const renderExample = () =>
    card.footerExample ? (
      <div className="cs-card-bottom">
        <div className="cs-card-divider" />
        <div className="cs-card-bottom-text">
          <strong>{card.footerExample.label}</strong>
          {card.footerExample.text && <p>{card.footerExample.text}</p>}
          {card.footerExample.example && (
            <p className="cs-qa-example">
              {card.footerExample.example}{' '}
              {card.footerExample.linkTo && (
                <RenderLink
                  to={card.footerExample.linkTo}
                  onClick={(e) => handleNav(e, card.footerExample.linkTo)}
                  className="cs-inline-link"
                >
                  {card.footerExample.linkLabel || 'Read the case study'}
                  <LinkArrow />
                </RenderLink>
              )}
            </p>
          )}
        </div>
      </div>
    ) : null;

  const renderFooter = () => (
    <>
      {card.footerText && (
        <div className="cs-card-bottom">
          <div className="cs-card-divider" />
          <div className="cs-card-bottom-text">
            {card.footerText}
            {card.footerLink && (
              <>
                {' '}
                <RenderLink
                  to={card.footerLink.to}
                  onClick={(e) => handleNav(e, card.footerLink.to)}
                  className="cs-inline-link"
                >
                  {card.footerLink.label}
                  <LinkArrow />
                </RenderLink>
              </>
            )}
          </div>
        </div>
      )}
      {card.type !== 'question-table' && renderExample()}
    </>
  );

  return (
    <div className="cs-problem-pair">
      <div className="cs-problem-item">
        {item.title && <h3 className="cs-problem-h3">{item.title}</h3>}

        {item.holdingBack && (
          <div className="cs-problem-content-block">
            <div className="cs-problem-sublabel">
              {item.holdingBackLabel || 'What holds brands back'}
            </div>
            <div className="cs-problem-row">
              <img src={X_ICON_URL} loading="lazy" alt="" className="cs-status-icon" />
              <div className="cs-problem-text-wrap">
                {item.holdingBack.lead && (
                  <p className="cs-problem-p1">{item.holdingBack.lead}</p>
                )}
                {item.holdingBack.body && (
                  <p className="cs-problem-p2">{item.holdingBack.body}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {item.howWeGrow && (
          <div className="cs-problem-content-block">
            <div className="cs-problem-sublabel is-green">
              {item.howWeGrowLabel || 'How we fix it'}
            </div>
            <div className="cs-problem-row">
              <img src={CHECK_ICON_URL} loading="lazy" alt="" className="cs-status-icon" />
              <div className="cs-problem-text-wrap">
                {item.howWeGrow.lead && (
                  <p className="cs-problem-p1">{item.howWeGrow.lead}</p>
                )}
                {item.howWeGrow.body && (
                  <p className="cs-problem-p2">{item.howWeGrow.body}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="cs-problem-item is-img">
        {card.type === 'mobile-comparison' && (
          <div className="cs-card">
            <div className="cs-card-label-wrap">
              <div className="cs-card-label">
                {card.label || 'The same module on a phone'}
              </div>
              {card.badge && <span className="cs-card-tag-pill">{card.badge}</span>}
            </div>

            <div className="cs-mobile-compare-grid">
              <div className="cs-compare-col is-bad">
                <div className="cs-compare-col-title">
                  {card.desktop?.title || 'Built for desktop'}
                </div>
                {card.desktop?.tiles ? (
                  <div className="cs-tile-grid">
                    {card.desktop.tiles.map((t, i) => (
                      <span
                        key={i}
                        className="cs-tile"
                        style={{ background: t.bg, color: t.color }}
                      >
                        {t.label}
                      </span>
                    ))}
                  </div>
                ) : (
                  <ul className="cs-compare-list">
                    {(card.desktop?.points || []).map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
                {card.desktop?.status && (
                  <div className="cs-compare-foot is-bad">{card.desktop.status}</div>
                )}
              </div>

              <div className="cs-compare-col is-good">
                <div className="cs-compare-col-title">
                  {card.mobile?.title || 'Built for mobile'}
                </div>
                {card.mobile?.tiles ? (
                  <div className="cs-tile-grid">
                    {card.mobile.tiles.map((t, i) => (
                      <span
                        key={i}
                        className="cs-tile"
                        style={{ background: t.bg, color: t.color }}
                      >
                        {t.label}
                      </span>
                    ))}
                  </div>
                ) : (
                  <ul className="cs-compare-list">
                    {(card.mobile?.points || []).map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
                {card.mobile?.status && (
                  <div className="cs-compare-foot is-good">{card.mobile.status}</div>
                )}
              </div>
            </div>

            {card.callout && <div className="cs-qa-callout">{card.callout}</div>}

            {renderFooter()}
          </div>
        )}

        {card.type === 'question-table' && (
          <div className="cs-card">
            <div className="cs-card-label-wrap">
              <div className="cs-card-label">
                {card.label || 'From buying question to module'}
              </div>
              {card.badge && <span className="cs-card-tag-pill">{card.badge}</span>}
            </div>

            <div className="cs-qa-table">
              <div className="cs-qa-head">
                <span>{card.leftHeading || 'What shoppers ask'}</span>
                <span>{card.rightHeading || 'The module that answers it'}</span>
              </div>
              {(card.rows || []).map((row, i) => (
                <div key={i} className="cs-qa-row">
                  <span className="cs-qa-q">{row.question}</span>
                  <span className="cs-qa-m">{row.module}</span>
                </div>
              ))}
            </div>

            {card.callout && <div className="cs-qa-callout">{card.callout}</div>}

            {card.footerExample && (
              <div className="cs-card-bottom">
                <div className="cs-card-divider" />
                <div className="cs-card-bottom-text">
                  <strong>{card.footerExample.label}</strong>
                  {card.footerExample.text && <p>{card.footerExample.text}</p>}
                  {card.footerExample.example && (
                    <p className="cs-qa-example">
                      {card.footerExample.example}{' '}
                      {card.footerExample.linkTo && (
                        <RenderLink
                          to={card.footerExample.linkTo}
                          onClick={(e) => handleNav(e, card.footerExample.linkTo)}
                          className="cs-inline-link"
                        >
                          {card.footerExample.linkLabel || 'Read the case study'}
                          <LinkArrow />
                        </RenderLink>
                      )}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {card.type === 'brand-guide' && (
          <div className="cs-card">
            <div className="cs-card-label-wrap">
              <div className="cs-card-label">
                {card.label || 'Your Amazon brand guide'}
              </div>
              {card.badge && <span className="cs-card-tag-pill">{card.badge}</span>}
            </div>

            {(card.swatches || []).length > 0 && (
              <div className="cs-swatches">
                {card.swatches.map((hex, i) => (
                  <span
                    key={i}
                    className="cs-swatch"
                    style={{ backgroundColor: hex }}
                    aria-label={hex}
                  />
                ))}
              </div>
            )}

            <div className="cs-guide-rows">
              {(card.rules || []).map((rule, i) => (
                <div key={i} className="cs-guide-row">
                  <span
                    className="cs-guide-dot"
                    style={{ backgroundColor: rule.dotColor || '#ffd046' }}
                  />
                  <strong className="cs-guide-key">{rule.key}</strong>
                  <span className="cs-guide-val">{rule.value}</span>
                </div>
              ))}
            </div>

            {card.note && <div className="cs-qa-callout">{card.note}</div>}

            {renderFooter()}
          </div>
        )}

        {card.image && !card.type && (
          <div className="cs-card">
            <img
              src={card.image}
              alt={card.imageAlt || item.title || ''}
              className="cs-card-img"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Shared small pieces                                               */
/* ------------------------------------------------------------------ */

const SectionHead = ({ data = {}, headingId }) => (
  <>
    {data.eyebrow && <span className="cs-eyebrow">{data.eyebrow}</span>}
    {data.heading && (
      <h2 id={headingId} className="cs-h2">
        {data.heading}
      </h2>
    )}
    {data.subtext && <p className="cs-lead">{data.subtext}</p>}
  </>
);

const CaseLink = ({ to, label, onNav, external }) => {
  if (!to) return null;
  return (
    <RenderLink
      to={to}
      onClick={(e) => onNav && onNav(e, to)}
      className={external ? 'is-ext' : ''}
    >
      {label || 'Case study'}
      <LinkArrow />
    </RenderLink>
  );
};

const CardFoot = ({ what, children }) => (
  <div className="cs-ex-foot">
    {what && (
      <p>
        <b>What we did:</b> {what}
      </p>
    )}
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/*  HERO (shared top) + the three showcase variants                   */
/* ------------------------------------------------------------------ */

const PhoneBox = ({ hero }) => {
  const phones = hero.phonePreviews || [];
  if (!phones.length) return null;
  return (
    <div className="cs-phone-box">
      <div className="cs-phone-box-head">
        <span>
          {hero.phoneCaption ||
            'Live A+ Content from brands we manage, as shoppers see it on a phone'}
        </span>
        <b>{hero.phoneBadge || 'Live on Amazon'}</b>
      </div>

      <div className="cs-phone-grid">
        {phones.map((phone, idx) => (
          <a
            key={phone.id || idx}
            className="cs-phone"
            href={phone.href || '#'}
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label={`${phone.brandName} on Amazon`}
          >
            <div className="cs-phone-screen">
              <div className="cs-phone-top">
                {phone.screenLabel || 'From the brand'}
              </div>
              <div className="cs-phone-images">
                {(phone.images || []).map((img, i) => (
                  <img
                    key={i}
                    src={img.src || img}
                    alt={img.alt || `${phone.brandName} A+ Content module ${i + 1}`}
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="cs-phone-name">
              <span>{phone.brandName}</span>
              <em>{phone.category}</em>
            </div>
            </div>

          </a>
        ))}
      </div>

      {hero.phoneNote && <p className="cs-phone-box-foot">{hero.phoneNote}</p>}
    </div>
  );
};

/* browser window that scrolls a full-page store screenshot on hover/tap */
const StoreFrame = ({ frame, size = 'card' }) => {
  if (!frame) return null;
  return (
    <div
      className={`cs-bf is-${size}`}
      style={{ '--t': `${frame.scrollSeconds || 10}s` }}
      tabIndex={0}
    >
      <div className="cs-bf-bar">
        <i />
        <i />
        <i />
        <span>{frame.urlLabel}</span>
      </div>
      <div className="cs-bf-view">
        <img src={frame.image} alt={frame.alt || ''} loading="lazy" />
        <b className="cs-bf-hint">
          <span className="is-d">{frame.hoverHint}</span>
          <span className="is-m">{frame.tapHint}</span>
        </b>
      </div>
    </div>
  );
};

const StoreShowcase = ({ showcase }) => (
  <div className="cs-phone-box cs-sfh-box">
    <div className="cs-phone-box-head">
      <span>{showcase.caption}</span>
      <b>{showcase.badge || 'Live on Amazon'}</b>
    </div>
    <div className="cs-sfh-grid">
      <div className="cs-sfh-a">
        <StoreFrame frame={showcase.primaryFrame} size="big" />
      </div>
      <div className="cs-sfh-b">
        {(showcase.secondaryFrames || []).map((f, i) => (
          <StoreFrame key={i} frame={f} size="small" />
        ))}
      </div>
    </div>
    {showcase.note && <p className="cs-phone-box-foot">{showcase.note}</p>}
  </div>
);

/* Amazon-style gallery: thumbnails on the left, main image on the right */
const GalleryCard = ({ g }) => {
  const [active, setActive] = useState(0);
  const thumbs = g.thumbs || [];
  const main = active === 0 ? g.mainImage || thumbs[0] : thumbs[active];

  return (
    <a
      className="cs-gl"
      href={g.href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label={g.ariaLabel}
    >
      <div className="cs-gl-main">
        <div className="cs-gl-thumbs">
          {thumbs.map((t, i) => (
            <span
              key={i}
              className={`cs-gl-thumb ${i === active ? 'is-on' : ''}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <img src={t.src} alt={t.alt} loading="lazy" />
            </span>
          ))}
        </div>
        <span className="cs-gl-big">
          {main && <img src={main.src} alt={main.alt} loading="lazy" />}
        </span>
      </div>
      <div className="cs-gl-name">
        <span>{g.brandName}</span>
        <em>{g.category}</em>
      </div>
    </a>
  );
};

const GalleryShowcase = ({ showcase }) => (
  <div className="cs-phone-box">
    <div className="cs-phone-box-head">
      <span>{showcase.caption}</span>
      <b>{showcase.badge || 'Live on Amazon'}</b>
    </div>
    <div className="cs-gl-grid">
      {(showcase.galleries || []).map((g, i) => (
        <GalleryCard key={g.id || i} g={g} />
      ))}
    </div>
    {showcase.note && <p className="cs-phone-box-foot">{showcase.note}</p>}
  </div>
);

const SwatchRow = ({ colors = [] }) => (
  <span className="cs-swrow">
    {colors.filter(Boolean).map((c, i) => (
      <i key={i} style={{ background: c }} />
    ))}
  </span>
);

const StacksShowcase = ({ showcase }) => (
  <div className="cs-phone-box">
    <div className="cs-phone-box-head">
      <span>{showcase.caption}</span>
      <b>{showcase.badge || 'Live on Amazon'}</b>
    </div>
    <div className="cs-stk">
      {(showcase.rows || []).map((row, i) => (
        <div key={row.id || i} className="cs-stk-row">
          <div className="cs-stk-name">
            <strong>{row.brandName}</strong>
            <SwatchRow colors={row.swatches} />
            <em>{row.category}</em>
          </div>
          {(row.images || []).map((img, j) => (
            <span key={j} className="cs-stk-img">
              <img src={img.src} alt={img.alt} loading="lazy" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

/* CRO hero: a real product page with numbered markers + legend + data card */
const AnnotatedShowcase = ({ showcase }) => {
  const f = showcase.frame || {};
  return (
    <div className="cs-phone-box cs-an-box">
      <div className="cs-phone-box-head">
        <span>{showcase.caption}</span>
        {showcase.badge && <b>{showcase.badge}</b>}
      </div>
      <div className="cs-an-grid">
        <div className="cs-an-pdp">
          <div className="cs-an-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{f.urlLabel}</span>
            {f.demoLabel && <b>{f.demoLabel}</b>}
          </div>
          <div className="cs-an-shot">
            <img src={f.image} alt={f.alt || ''} width={f.width} height={f.height} loading="lazy" />
            {(f.markers || []).map((m, i) => (
              <i key={i} className="cs-an-n" style={{ left: m.left, top: m.top }}>
                {m.n}
              </i>
            ))}
          </div>
        </div>
        <div className="cs-an-side">
          <ol className="cs-an-leg">
            {(showcase.legend || []).map((l) => (
              <li key={l.n}>
                <i className="cs-an-n">{l.n}</i>
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
          {showcase.dataCard && (
            <div className="cs-an-dc">
              <small>{showcase.dataCard.label}</small>
              <b>{showcase.dataCard.value}</b>
              <span>{showcase.dataCard.text}</span>
            </div>
          )}
        </div>
      </div>
      {showcase.note && <p className="cs-phone-box-foot">{showcase.note}</p>}
    </div>
  );
};

const Showcase = ({ hero }) => {
  if (hero.phonePreviews && hero.phonePreviews.length) return <PhoneBox hero={hero} />;
  const sc = hero.showcase;
  if (!sc) return null;
  if (sc.type === 'browser-frames') return <StoreShowcase showcase={sc} />;
  if (sc.type === 'gallery-listings') return <GalleryShowcase showcase={sc} />;
  if (sc.type === 'image-stacks') return <StacksShowcase showcase={sc} />;
  if (sc.type === 'annotated-page') return <AnnotatedShowcase showcase={sc} />;
  return null;
};

const HeroSection = ({ hero, handleNav }) => (
  <section className="cs-hero-section">
    <div className="cs-container">
      <div className="cs-hero-box">
        {(hero.breadcrumbs || []).length > 0 && (
          <nav className="cs-bc" aria-label="Breadcrumb">
            {hero.breadcrumbs.map((crumb, idx) => {
              const isLast = idx === hero.breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label || idx}>
                  {idx > 0 && <span>/</span>}
                  {isLast || !crumb.to ? (
                    <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
                  ) : (
                    <RenderLink to={crumb.to} onClick={(e) => handleNav(e, crumb.to)}>
                      {crumb.label}
                    </RenderLink>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        <h1 className="cs-hero-title">
          {hero.titleLines && hero.titleLines.length > 0 ? (
            hero.titleLines.map((line, i) => <span key={i}>{line}</span>)
          ) : (
            <span>{hero.title}</span>
          )}
        </h1>

        {hero.subtitle && <p className="cs-hero-sub">{hero.subtitle}</p>}

        {hero.ctaLabel && (
          <div className="cs-hero-ctas">
            <RenderLink
              to={hero.ctaTo || '/free-marketing-plan'}
              onClick={(e) => handleNav(e, hero.ctaTo || '/free-marketing-plan')}
              className="cs-primary-btn cs-slide-btn"
            >
              <span className="cs-btn-label">{hero.ctaLabel}</span>
              <span className="cs-btn-arrow" aria-hidden="true">
                &rarr;
              </span>
            </RenderLink>
          </div>
        )}

        {hero.noObligationText && <p className="cs-no-obligation">{hero.noObligationText}</p>}

        {(hero.trustBadges || []).length > 0 && (
          <div className="cs-trust">
            {hero.trustBadges.map((badge, idx) => (
              <React.Fragment key={badge.id || idx}>
                {idx > 0 && <span className="cs-trust-sep" aria-hidden="true" />}
                <RenderLink to={badge.href || badge.to} onClick={(e) => handleNav(e, badge.to)}>
                  <img
                    src={badge.src}
                    alt={badge.alt || 'Partner badge'}
                    width={badge.width || undefined}
                    height={badge.height || 54}
                  />
                </RenderLink>
              </React.Fragment>
            ))}
          </div>
        )}

        <Showcase hero={hero} />
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/*  PAGE 1 (A+ Content): examples + modules                           */
/* ------------------------------------------------------------------ */

const ExamplesAplus = ({ examplesSection, handleNav }) => {
  const exampleItems = examplesSection.items || [];
  if (!(examplesSection.heading || exampleItems.length)) return null;
  return (
    <section className="cs-examples-sec" id="examples" aria-labelledby="cs-examples-heading">
      <div className="cs-zz-top is-cream" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={examplesSection} headingId="cs-examples-heading" />

        <div className="cs-ex-grid">
          {exampleItems.map((ex, idx) => (
            <article key={ex.id || idx} className={`cs-ex-card ${ex.wide ? 'is-wide' : ''}`}>
              <div className="cs-ex-media">
                {ex.heroImage && (
                  <span className="cs-shot">
                    <img src={ex.heroImage} alt={ex.heroAlt || `${ex.brandName} A+ module`} loading="lazy" />
                  </span>
                )}
                {(ex.thumbs || []).length > 0 && (
                  <div className="cs-ex-thumbs">
                    {ex.thumbs.map((thumb, tIdx) => (
                      <span key={tIdx} className="cs-shot">
                        <img src={thumb.src || thumb} alt={thumb.alt || `${ex.brandName} A+ module`} loading="lazy" />
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="cs-ex-body">
                <div className="cs-ex-head">
                  <h3>{ex.brandName}</h3>
                  {ex.statusLabel && <em>{ex.statusLabel}</em>}
                </div>
                {(ex.tags || []).length > 0 && (
                  <div className="cs-ex-tags">
                    {ex.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>
                )}
                {(ex.bullets || []).length > 0 && (
                  <ul className="cs-ex-bullets">
                    {ex.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                <CardFoot what={ex.whatWeDid}>
                  <CaseLink to={ex.caseStudyTo} label={ex.caseStudyLabel} onNav={handleNav} />
                </CardFoot>
              </div>
            </article>
          ))}
        </div>

        {examplesSection.bottomNote && <p className="cs-note">{examplesSection.bottomNote}</p>}
      </div>
    </section>
  );
};

const ModulesAplus = ({ modulesSection }) => {
  const tiers = modulesSection.tiers || [];
  const modules = modulesSection.modules || [];
  if (!(modulesSection.heading || modules.length)) return null;
  return (
    <section className="cs-modules-sec" id="modules" aria-labelledby="cs-modules-heading">
      <div className="cs-zz-top is-ivory" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={modulesSection} headingId="cs-modules-heading" />

        {tiers.length > 0 && (
          <div className="cs-tier-row">
            {tiers.map((tier, idx) => (
              <article key={tier.id || idx} className={`cs-tier ${tier.featured ? 'is-dark' : ''}`}>
                {tier.badge && <b>{tier.badge}</b>}
                <h3>{tier.title}</h3>
                {tier.description && <p>{tier.description}</p>}
              </article>
            ))}
          </div>
        )}

        {modules.length > 0 && (
          <div className="cs-mod-grid">
            {modules.map((mod, idx) => (
              <article key={mod.id || idx} className="cs-mod-card">
                <span className={`cs-shot ${mod.brandStory ? 'cs-bs' : ''}`}>
                  <img src={mod.image} alt={mod.imageAlt || mod.title || ''} loading="lazy" />
                  {(mod.brandStory?.cards || []).map((c, cIdx) => (
                    <span key={cIdx} className="cs-bs-card" style={{ left: c.left }}>
                      <img src={c.image} alt={c.alt || ''} loading="lazy" />
                    </span>
                  ))}
                </span>
                {mod.formatLabel && <small>{mod.formatLabel}</small>}
                <h3>{mod.title}</h3>
                {mod.description && <p>{mod.description}</p>}
                {mod.liveExample && <em>Live example: {mod.liveExample}</em>}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE 2 (Storefront): store cards + building blocks                */
/* ------------------------------------------------------------------ */

const ExamplesStorefront = ({ examplesSection, handleNav }) => {
  const items = examplesSection.items || [];
  if (!(examplesSection.heading || items.length)) return null;
  return (
    <section className="cs-examples-sec" id="examples" aria-labelledby="cs-examples-heading">
      <div className="cs-zz-top is-cream" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={examplesSection} headingId="cs-examples-heading" />

        <div className="cs-sf-grid">
          {items.map((it, idx) => (
            <article
              key={it.id || idx}
              className={`cs-sf-card ${it.wide ? 'is-wide' : ''} ${it.flip ? 'is-flip' : ''}`}
            >
              <div className="cs-sf-l">
                <StoreFrame frame={it.frame} size={it.wide ? 'wide' : 'card'} />
              </div>
              <div className="cs-sf-r">
                <div className="cs-ex-head">
                  <h3>{it.brandName}</h3>
                  {it.category && <em>{it.category}</em>}
                </div>

                {(it.tabs || []).length > 0 && (
                  <div className="cs-sf-map">
                    <small>{it.tabsLabel}</small>
                    <div>
                      {it.tabs.map((tab, i) => (
                        <span
                          key={i}
                          style={
                            it.tabsColor
                              ? { background: it.tabsColor, borderColor: it.tabsColor, color: '#fff' }
                              : undefined
                          }
                        >
                          {tab.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(it.bullets || []).length > 0 && (
                  <ul className="cs-ex-bullets">
                    {it.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                <CardFoot what={it.whatWeDid}>
                  <span className="cs-sf-links">
                    {(it.links || []).map((l, i) => (
                      <CaseLink key={i} to={l.to} label={l.label} external={l.external} onNav={handleNav} />
                    ))}
                  </span>
                </CardFoot>
              </div>
            </article>
          ))}
        </div>

        {examplesSection.bottomNote && <p className="cs-note">{examplesSection.bottomNote}</p>}
      </div>
    </section>
  );
};

const BlocksStorefront = ({ blocksSection }) => {
  const cards = blocksSection.cards || [];
  if (!(blocksSection.heading || cards.length)) return null;
  return (
    <section className="cs-modules-sec" id="what-goes-in" aria-labelledby="cs-modules-heading">
      <div className="cs-zz-top is-ivory" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={blocksSection} headingId="cs-modules-heading" />

        <div className="cs-mod-grid">
          {cards.map((c, idx) => (
            <article key={c.id || idx} className="cs-mod-card">
              <span className="cs-shot is-banner">
                <img src={c.image} alt={c.imageAlt || c.title} loading="lazy" />
                {c.source && <em className="cs-src">{c.source}</em>}
              </span>
              {c.formatLabel && <small>{c.formatLabel}</small>}
              <h3>{c.title}</h3>
              {c.description && <p>{c.description}</p>}
            </article>
          ))}
        </div>

        {blocksSection.bottomNote && <p className="cs-note">{blocksSection.bottomNote}</p>}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE 3 (Photography & Video): galleries + image slots             */
/* ------------------------------------------------------------------ */

const ExamplesPhoto = ({ examplesSection, handleNav }) => {
  const items = examplesSection.items || [];
  if (!(examplesSection.heading || items.length)) return null;
  return (
    <section className="cs-examples-sec" id="examples" aria-labelledby="cs-examples-heading">
      <div className="cs-zz-top is-cream" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={examplesSection} headingId="cs-examples-heading" />

        <div className="cs-pv-grid">
          {items.map((it, idx) => (
            <article key={it.id || idx} className={`cs-pv-card ${it.wide ? 'is-wide' : ''}`}>
              <div className="cs-pv-gal">
                {(it.images || []).map((img, i) => (
                  <span key={i} className="cs-pv-img">
                    <img src={img.src} alt={img.alt} loading="lazy" />
                  </span>
                ))}
                {it.video && (
                  <button type="button" className="cs-pv-video" aria-label={it.video.label}>
                    <img src={it.video.image.src} alt={it.video.image.alt} loading="lazy" />
                    <span className="cs-pv-play" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="cs-pv-body">
                <div className="cs-ex-head">
                  <h3>{it.brandName}</h3>
                  {it.statusLabel && <em>{it.statusLabel}</em>}
                </div>
                {(it.tags || []).length > 0 && (
                  <div className="cs-ex-tags">
                    {it.tags.map((t, i) => (
                      <span key={i}>{t}</span>
                    ))}
                  </div>
                )}
                {(it.bullets || []).length > 0 && (
                  <ul className="cs-ex-bullets">
                    {it.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                <CardFoot what={it.whatWeDid}>
                  <CaseLink to={it.caseStudyTo} label={it.caseStudyLabel} onNav={handleNav} />
                </CardFoot>
              </div>
            </article>
          ))}
        </div>

        {examplesSection.bottomNote && <p className="cs-note">{examplesSection.bottomNote}</p>}
      </div>
    </section>
  );
};

const ModulesPhoto = ({ modulesSection }) => {
  const makers = modulesSection.makers || [];
  const slots = modulesSection.slots || [];
  if (!(modulesSection.heading || slots.length)) return null;
  return (
    <section className="cs-modules-sec" id="what-we-create" aria-labelledby="cs-modules-heading">
      <div className="cs-zz-top is-ivory" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={modulesSection} headingId="cs-modules-heading" />

        {makers.length > 0 && (
          <div className="cs-tier-row">
            {makers.map((m, i) => (
              <article key={i} className={`cs-tier ${m.featured ? 'is-dark' : ''}`}>
                {m.label && <b>{m.label}</b>}
                <h3>{m.title}</h3>
                {m.description && <p>{m.description}</p>}
              </article>
            ))}
          </div>
        )}

        <div className="cs-mod-grid">
          {slots.map((s, i) => (
            <article key={s.id || i} className="cs-mod-card">
              <span className="cs-shot is-square">
                <img src={s.image} alt={s.imageAlt || s.title} loading="lazy" />
              </span>
              {s.slotLabel && <small>{s.slotLabel}</small>}
              <h3>{s.title}</h3>
              {s.description && <p>{s.description}</p>}
              {s.liveExample && <em>Live example: {s.liveExample}</em>}
            </article>
          ))}
        </div>

        {modulesSection.bottomNote && <p className="cs-note">{modulesSection.bottomNote}</p>}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE 4 (Brand Guidelines): brand systems + 8 guide parts          */
/* ------------------------------------------------------------------ */

const ExamplesBrand = ({ examplesSection, handleNav }) => {
  const items = examplesSection.items || [];
  if (!(examplesSection.heading || items.length)) return null;
  return (
    <section className="cs-examples-sec" id="examples" aria-labelledby="cs-examples-heading">
      <div className="cs-zz-top is-cream" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={examplesSection} headingId="cs-examples-heading" />

        <div className="cs-bg-grid">
          {items.map((it, idx) => (
            <article key={it.id || idx} className="cs-bg-card">
              <div className="cs-bg-head">
                <div>
                  <h3>{it.brandName}</h3>
                  {it.statusLabel && <em>{it.statusLabel}</em>}
                </div>
                <SwatchRow colors={it.swatches} />
              </div>

              <div className="cs-bg-strip">
                {(it.images || []).map((img, i) => (
                  <span key={i} className="cs-bg-img">
                    <img src={img.src} alt={img.alt} loading="lazy" />
                  </span>
                ))}
              </div>

              {(it.palette || []).length > 0 && (
                <div className="cs-bg-pal">
                  {it.palette.map((hex, i) => (
                    <span key={i}>
                      <i style={{ background: hex }} />
                      {hex}
                    </span>
                  ))}
                </div>
              )}

              {(it.bullets || []).length > 0 && (
                <ul className="cs-ex-bullets">
                  {it.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              <CardFoot what={it.whatWeDid}>
                <CaseLink to={it.caseStudyTo} label={it.caseStudyLabel} onNav={handleNav} />
              </CardFoot>
            </article>
          ))}
        </div>

        {examplesSection.bottomNote && <p className="cs-note">{examplesSection.bottomNote}</p>}
      </div>
    </section>
  );
};

const GuideVisual = ({ v }) => {
  if (!v) return null;
  switch (v.type) {
    case 'logo':
      return (
        <div className="cs-gv cs-gv-logo">
          <small>{v.caption}</small>
          <div className="cs-gv-logobox">{v.text}</div>
        </div>
      );
    case 'palette':
      return (
        <div className="cs-gv">
          <div className="cs-gv-pal">
            {(v.swatches || []).map((s, i) => (
              <span key={i} style={{ background: s.background, color: s.textColor }}>
                {s.hex}
              </span>
            ))}
          </div>
          {v.note && <small className="cs-gv-note">{v.note}</small>}
        </div>
      );
    case 'type':
      return (
        <div className="cs-gv cs-gv-type">
          <strong className="cs-gv-aa">{v.sample}</strong>
          {(v.rows || []).map((r, i) => (
            <div key={i}>
              <span>{r.label}</span>
              <i style={{ width: r.width }} />
            </div>
          ))}
        </div>
      );
    case 'photos':
      return (
        <div className="cs-gv cs-gv-photos">
          {(v.images || []).map((img, i) => (
            <span key={i}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <small>{img.label}</small>
            </span>
          ))}
        </div>
      );
    case 'icons':
      return (
        <div className="cs-gv cs-gv-icons">
          {(v.labels || []).map((l, i) => (
            <span key={i}>
              <i />
              {l}
            </span>
          ))}
        </div>
      );
    case 'stack':
      return (
        <div className="cs-gv cs-gv-stack">
          {(v.slots || []).map((s, i) => (
            <span key={i} className={s.main ? 'is-main' : ''}>
              <b>{s.number}</b>
              {s.label}
            </span>
          ))}
        </div>
      );
    case 'layouts':
      return (
        <div className="cs-gv cs-gv-layout">
          <div className="is-banner">{v.banner}</div>
          <div className="is-row">
            {(v.benefits || []).map((b, i) => (
              <span key={i}>{b}</span>
            ))}
          </div>
          <div className="is-chart">{v.chart}</div>
        </div>
      );
    case 'voice':
      return (
        <div className="cs-gv cs-gv-voice">
          {(v.rows || []).map((r, i) => (
            <div key={i} className={r.tone === 'no' ? 'is-no' : 'is-yes'}>
              <b>{r.label}</b>
              <span>{r.text}</span>
            </div>
          ))}
        </div>
      );
    default:
      return null;
  }
};

const ModulesBrand = ({ modulesSection }) => {
  const parts = modulesSection.parts || [];
  if (!(modulesSection.heading || parts.length)) return null;
  return (
    <section className="cs-modules-sec" id="whats-inside" aria-labelledby="cs-modules-heading">
      <div className="cs-zz-top is-ivory" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={modulesSection} headingId="cs-modules-heading" />
        <div className="cs-mod-grid">
          {parts.map((p, i) => (
            <article key={p.id || i} className="cs-mod-card">
              <div className="cs-gv-wrap">
                <GuideVisual v={p.visual} />
              </div>
              <small>
                {p.number} {p.label}
              </small>
              <h3>{p.title}</h3>
              {p.description && <p>{p.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/*  PAGE 5 (CRO): levers + dark data + results                        */
/* ------------------------------------------------------------------ */

const LeverVisual = ({ v }) => {
  if (!v) return null;
  switch (v.type) {
    case 'search-terms':
      return (
        <div className="cs-lv">
          <small className="cs-lv-cap">{v.label}</small>
          {(v.rows || []).map((r, i) => (
            <div key={i} className="cs-lv-row">
              <span>{r.term}</span>
              <b className={r.keep ? 'is-ok' : 'is-bad'}>{r.action}</b>
            </div>
          ))}
        </div>
      );
    case 'search-result':
      return (
        <div className="cs-lv">
          <div className="cs-lv-sr">
            <span className="cs-lv-sr-i">
              <img src={v.image.src} alt={v.image.alt} loading="lazy" />
            </span>
            <div>
              <strong>{v.title}</strong>
              <small>{v.subtitle}</small>
            </div>
          </div>
          <em className="cs-lv-cap">{v.caption}</em>
        </div>
      );
    case 'before-after':
    case 'variations':
      return (
        <div className="cs-lv">
          <div className={`cs-lv-imgs is-${v.images.length}`}>
            {v.images.map((img, i) => (
              <img key={i} src={img.src} alt={img.alt} loading="lazy" />
            ))}
          </div>
          <em className="cs-lv-cap">{v.caption}</em>
        </div>
      );
    case 'price-history':
      return (
        <div className="cs-lv">
          <div className="cs-lv-chips">
            {(v.badges || []).map((b, i) => (
              <span key={i} className={i ? 'is-alt' : ''}>
                {b}
              </span>
            ))}
          </div>
          <div className="cs-lv-spark">
            {(v.bars || []).map((h, i) => (
              <i key={i} className={i === v.bars.length - 1 ? 'is-on' : ''} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case 'promotions':
    case 'delivery':
      return (
        <div className="cs-lv">
          <div className="cs-lv-chips is-col">
            {(v.chips || []).map((c, i) => (
              <span key={i} className={i === 1 ? 'is-hot' : i === 2 ? 'is-alt' : ''}>
                {c}
              </span>
            ))}
          </div>
        </div>
      );
    case 'review-bars':
      return (
        <div className="cs-lv">
          {(v.bars || []).map((b, i) => (
            <div key={i} className="cs-lv-rb">
              <span>{b.stars}</span>
              <i className={b.negative ? 'is-bad' : ''} style={{ width: `${b.width * 1.2}%` }} />
            </div>
          ))}
          <em className="cs-lv-cap">{v.caption}</em>
        </div>
      );
    default:
      return null;
  }
};

const LeversCro = ({ leversSection, hasHero }) => {
  const levers = leversSection.levers || [];
  if (!(leversSection.heading || levers.length)) return null;
  return (
    <section className="cs-modules-sec is-ivory-bg" id="levers" aria-labelledby="cs-levers-heading">
      {hasHero && <div className="cs-zz-top is-cream" aria-hidden="true" />}
      <div className="cs-sec-wrap">
        <SectionHead data={leversSection} headingId="cs-levers-heading" />
        <div className="cs-mod-grid">
          {levers.map((l, i) => (
            <article key={l.id || i} className="cs-mod-card">
              <div className="cs-gv-wrap">
                <LeverVisual v={l.visual} />
              </div>
              <small>
                {l.number}. {l.label}
              </small>
              <h3>{l.title}</h3>
              {l.description && <p>{l.description}</p>}
            </article>
          ))}
        </div>
        {leversSection.bottomNote && <p className="cs-note">{leversSection.bottomNote}</p>}
      </div>
    </section>
  );
};

const DataCro = ({ dataSection }) => {
  const charts = dataSection.charts || [];
  if (!(dataSection.heading || charts.length)) return null;
  return (
    <section className="cs-cr-data" id="data" aria-labelledby="cs-data-heading">
      <div className="cs-zz-top is-ivory" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={dataSection} headingId="cs-data-heading" />

        <div className="cs-cr-charts">
          {charts.map((c, i) => (
            <div key={i} className="cs-cr-chart">
              <h3>{c.title}</h3>
              <p>{c.note}</p>
              {(c.bars || []).map((b, j) => (
                <div key={j} className="cs-cr-bar">
                  <span className="cs-cr-bl">{b.label}</span>
                  <span className="cs-cr-bt">
                    <i style={{ width: `${b.width}%` }} />
                  </span>
                  <b>{b.value}</b>
                  {b.acos && <em>ACoS {b.acos}</em>}
                </div>
              ))}
            </div>
          ))}
        </div>

        {dataSection.lessonsHeading && <h3 className="cs-cr-lh">{dataSection.lessonsHeading}</h3>}
        <div className="cs-cr-lessons">
          {(dataSection.lessons || []).map((l, i) => (
            <article key={i} className="cs-cr-lesson">
              <small>{l.tag}</small>
              <h4>{l.title}</h4>
              <p>{l.body}</p>
            </article>
          ))}
        </div>
        {dataSection.verdictNote && <p className="cs-cr-vn">{dataSection.verdictNote}</p>}
      </div>
    </section>
  );
};

const ResultsCro = ({ resultsSection, handleNav }) => {
  const items = resultsSection.items || [];
  if (!(resultsSection.heading || items.length)) return null;
  return (
    <section className="cs-modules-sec" id="results" aria-labelledby="cs-results-heading">
      <div className="cs-zz-top is-dark" aria-hidden="true" />
      <div className="cs-sec-wrap">
        <SectionHead data={resultsSection} headingId="cs-results-heading" />
        <div className="cs-cr-results">
          {items.map((r, i) => (
            <article key={r.id || i} className="cs-cr-res">
              <div className="cs-cr-res-imgs">
                {(r.images || []).map((img, j) => (
                  <img key={j} src={img.src} alt={img.alt} loading="lazy" />
                ))}
              </div>
              <div className="cs-ex-head">
                <h3>{r.brandName}</h3>
                {r.category && <em>{r.category}</em>}
              </div>
              <div className="cs-cr-kpi">
                <strong>{r.kpiValue}</strong>
                <span>{r.kpiLabel}</span>
              </div>
              <p>{r.description}</p>
              <CaseLink to={r.caseStudyTo} label={r.caseStudyLabel} onNav={handleNav} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Brand Guidelines: "With account management, or as a separate project" */
const EngagementBrand = ({ data = {}, handleNav }) => {
  const cards = data.cards || [];
  if (!data.heading && !cards.length) return null;
  return (
    <section className="cs-eng-sec" id="cs-eng" aria-labelledby="cs-eng-heading">
      <div className="cs-sec-wrap">
        <SectionHead data={data} headingId="cs-eng-heading" />
        <div className="cs-eng-grid">
          {cards.map((c, i) => (
            <article key={i} className={`cs-eng-card ${c.featured ? 'is-dark' : ''}`}>
              {c.badge && <b className="cs-eng-badge">{c.badge}</b>}
              <h3>{c.title}</h3>
              <div className="cs-eng-price">
                <strong>{c.price}</strong>
                {c.priceNote && <small>{c.priceNote}</small>}
              </div>
              {c.description && <p className="cs-eng-desc">{c.description}</p>}
              <ul className="cs-eng-list">
                {(c.bullets || []).map((b, k) => (
                  <li key={k}>{b}</li>
                ))}
              </ul>
              <RenderLink
                to={c.to}
                onClick={(e) => handleNav(e, c.to)}
                className="cs-eng-btn"
              >
                {c.buttonLabel}
                <span aria-hidden="true">&rarr;</span>
              </RenderLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Photography & Video: "Hear it from the founders" video cards */
const FoundersPhoto = ({ data = {} }) => {
  const items = data.items || [];
  if (!data.heading && !items.length) return null;
  return (
    <section className="cs-fd-sec" id="cs-founders" aria-labelledby="cs-founders-heading">
      <div className="cs-sec-wrap">
        <SectionHead data={data} headingId="cs-founders-heading" />
        <div className="cs-fd-grid">
          {items.map((f, i) => (
            <article key={f.id || i} className="cs-fd-card">
              <div className="cs-fd-media">
                {f.badge && <span className="cs-fd-badge">{f.badge}</span>}
                {f.image && <img className="cs-fd-photo" src={f.image} alt={f.imageAlt || f.name} loading="lazy" />}
                {f.logo && <img className="cs-fd-logo" src={f.logo} alt={f.logoAlt || ''} loading="lazy" />}
              </div>
              <div className="cs-fd-body">
                <div>
                  <h3>{f.name}</h3>
                  <em>{f.role}</em>
                </div>
                {f.videoUrl ? (
                  <a
                    className="cs-fd-play"
                    href={f.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={f.videoLabel || `Watch ${f.name}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                    </svg>
                  </a>
                ) : (
                  <span className="cs-fd-play" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16">
                      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                    </svg>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export function CreativeStudio({ data, pageData, onNavigate }) {
  const config = data || pageData;
  const [openFaqId, setOpenFaqId] = useState(null);

  if (!config) return null;

  /* layout: 'aplus' (default) | 'storefront' | 'photography' | 'brand-guidelines' | 'cro' */
  const layout = config.layout || 'aplus';

  const {
    hero = {},
    examplesSection = {},
    modulesSection = {},
    blocksSection = {},
    leversSection = {},
    dataSection = {},
    resultsSection = {},
    engagementSection = {},
    founders = {},
    problemsSection = {},
    statsBanner = {},
    processData = {},
    team = {},
    whyUs = {},
    comparison = {},
    cta = {},
    related = {},
    faq = {},
    bottomCta = {},
  } = config;

  const problemItems = problemsSection.items || [];
  const hasHero = Boolean(hero.titleLines || hero.title);

  const handleNav = (e, target) => {
    if (typeof onNavigate === 'function' && target && !target.startsWith('http')) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  const step3 = (processData.loopSteps || [])[0];
  const step4 = (processData.loopSteps || [])[1];
  const step5 = (processData.loopSteps || [])[2];
  const step6 = (processData.loopSteps || [])[3];
  const loopConnectors = processData.loopConnectors || {};

  const sec12Target = bottomCta.to || bottomCta.href || '/free-marketing-plan';
  const sec12Heading = bottomCta.heading;
  const sec12Desc = bottomCta.description;
  const sec12BtnLabel =
    bottomCta.buttonLabel || bottomCta.ctaLabel || 'Get your free marketing plan';

  return (
    <div className={`cs-page cs-layout-${layout}`}>
      {/* SECTION 1: Hero (shared top + a showcase that depends on the page) */}
      {hasHero && <HeroSection hero={hero} handleNav={handleNav} />}

      {/* SECTIONS 2-3: the part that is different on every page */}
      {layout === 'aplus' && (
        <>
          <ExamplesAplus examplesSection={examplesSection} handleNav={handleNav} />
          <ModulesAplus modulesSection={modulesSection} />
        </>
      )}

      {layout === 'storefront' && (
        <>
          <ExamplesStorefront examplesSection={examplesSection} handleNav={handleNav} />
          <BlocksStorefront blocksSection={blocksSection} />
        </>
      )}

      {layout === 'photography' && (
        <>
          <ExamplesPhoto examplesSection={examplesSection} handleNav={handleNav} />
          <ModulesPhoto modulesSection={modulesSection} />
        </>
      )}

      {layout === 'brand-guidelines' && (
        <>
          <ExamplesBrand examplesSection={examplesSection} handleNav={handleNav} />
          <ModulesBrand modulesSection={modulesSection} />
        </>
      )}

      {layout === 'cro' && (
        <>
          <LeversCro leversSection={leversSection} hasHero={hasHero} />
          <DataCro dataSection={dataSection} />
          <ResultsCro resultsSection={resultsSection} handleNav={handleNav} />
        </>
      )}

      {/* SECTIONS 4-13: shared by every page. Each one only renders when its data exists. */}
      {/* SECTION 4: Our Approach — problems & fixes */}
      {(problemsSection.heading || problemItems.length > 0) && (
        <section className="cs-problems-sec" aria-labelledby="cs-problems-heading">
          <div className="cs-zz-top is-cream" aria-hidden="true" />
          <div className="cs-container">
            <header className="cs-sec-head cs-center">
              {problemsSection.eyebrow && (
                <p className="cs-eyebrow">{problemsSection.eyebrow}</p>
              )}
              {problemsSection.heading && (
                <h2 id="cs-problems-heading" className="cs-h2">
                  {problemsSection.heading}
                </h2>
              )}
              {problemsSection.subtext && (
                <p className="cs-subtext">{problemsSection.subtext}</p>
              )}
            </header>

            <div className="cs-problem-grid">
              {problemItems.map((item, idx) => (
                <ProblemFixBlock
                  key={item.id || idx}
                  item={item}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: Dark Stats Banner */}
      {statsBanner.heading && (
        <section className="cs-stats-sec" aria-labelledby="cs-stats-heading">
          <div className="cs-container">
            <div className="cs-stats-box">
              <h2 id="cs-stats-heading" className="cs-stats-heading">
                {statsBanner.heading}
              </h2>
              {statsBanner.subtext && (
                <p className="cs-stats-subtext">{statsBanner.subtext}</p>
              )}

              {(statsBanner.stats || []).length > 0 && (
                <div className="cs-stats-grid">
                  {statsBanner.stats.map((st, idx) => (
                    <div key={idx} className="cs-stat-item">
                      <div className="cs-stat-val">{st.value}</div>
                      <div className="cs-stat-label">{st.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {processData.heading && (
        <>
      {/* SECTION 6: Process loop */}
      {processData.heading && (
        <section className="cs-proc" aria-labelledby="cs-proc-heading">
          <div className="cs-proc-inner">
            <header className="cs-proc-header">
              {processData.eyebrow && (
                <p className="cs-proc-eyebrow">{processData.eyebrow}</p>
              )}
              <h2 id="cs-proc-heading" className="cs-proc-heading">
                {processData.heading}
              </h2>
              {processData.subtext && (
                <p className="cs-proc-subtext">{processData.subtext}</p>
              )}
            </header>

            <div className="cs-proc-panel">
              {processData.setupTag && (
                <div className="cs-proc-tag-row">
                  <span className="cs-proc-phase-tag">
                    {processData.setupTag}
                  </span>
                </div>
              )}

              <div className="cs-proc-setup-grid">
                <ProcessStepCard step={(processData.setupSteps || [])[0]} />

                <div className="cs-proc-setup-mid">
                  <span className="cs-proc-line-h" aria-hidden="true" />
                  <ArrowBadge direction="right" />
                  <span className="cs-proc-line-h" aria-hidden="true" />
                </div>

                <ProcessStepCard step={(processData.setupSteps || [])[1]} />
              </div>

              {processData.loopTag && (
                <div className="cs-proc-tag-row cs-proc-tag-row--loop">
                  <span className="cs-proc-phase-tag">
                    {processData.loopTag}
                  </span>
                </div>
              )}

              <div className="cs-proc-loop-grid">
                <ProcessStepCard step={step3} extraClass="cs-proc-area-c3" />

                <div className="cs-proc-conn cs-proc-conn--top cs-proc-area-k1">
                  <span className="cs-proc-line-h" aria-hidden="true" />
                  <span className="cs-proc-pill">
                    {loopConnectors.top || 'Daily optimization'}
                  </span>
                  <ArrowBadge direction="right" />
                  <span className="cs-proc-line-h" aria-hidden="true" />
                </div>

                <ProcessStepCard step={step4} extraClass="cs-proc-area-c4" />

                <div className="cs-proc-conn cs-proc-conn--left cs-proc-area-k4">
                  <span className="cs-proc-line-v" aria-hidden="true" />
                  <ArrowBadge direction="up" />
                  <span className="cs-proc-pill">
                    {loopConnectors.left || 'Weekly profit review'}
                  </span>
                  <span className="cs-proc-line-v" aria-hidden="true" />
                </div>

                {processData.growthEngine && (
                  <div className="cs-proc-hub cs-proc-area-hub">
                    <div className="cs-proc-core">
                      <span className="cs-proc-core-title">
                        {processData.growthEngine.title}
                      </span>
                      <small className="cs-proc-core-sub">
                        {processData.growthEngine.subtitle}
                      </small>
                    </div>
                  </div>
                )}

                <div className="cs-proc-conn cs-proc-conn--right cs-proc-area-k2">
                  <span className="cs-proc-line-v" aria-hidden="true" />
                  <span className="cs-proc-pill">
                    {loopConnectors.right || 'Scale winners'}
                  </span>
                  <ArrowBadge direction="down" />
                  <span className="cs-proc-line-v" aria-hidden="true" />
                </div>

                <ProcessStepCard step={step6} extraClass="cs-proc-area-c6" />

                <div className="cs-proc-conn cs-proc-conn--bottom cs-proc-area-k3">
                  <span className="cs-proc-line-h" aria-hidden="true" />
                  <ArrowBadge direction="left" />
                  <span className="cs-proc-pill">
                    {loopConnectors.bottom || 'Launch'}
                  </span>
                  <span className="cs-proc-line-h" aria-hidden="true" />
                </div>

                <ProcessStepCard step={step5} extraClass="cs-proc-area-c5" />
              </div>

              {processData.dailyPpc && (
                <div className="cs-proc-ppc-box">
                  {processData.dailyPpc.eyebrow && (
                    <p className="cs-proc-ppc-eyebrow">
                      {processData.dailyPpc.eyebrow}
                    </p>
                  )}
                  {processData.dailyPpc.heading && (
                    <h3 className="cs-proc-ppc-heading">
                      {processData.dailyPpc.heading}
                    </h3>
                  )}

                  <div className="cs-proc-ppc-grid">
                    {(processData.dailyPpc.pillars || []).map((pillar, idx) => (
                      <div key={pillar.number || idx} className="cs-proc-ppc-item">
                        <span className="cs-proc-ppc-num">
                          {pillar.number || idx + 1}
                        </span>
                        <h4 className="cs-proc-ppc-title">{pillar.title}</h4>
                        <p className="cs-proc-ppc-desc">{pillar.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

        </>
      )}
      {(team.members || []).length > 0 && (
        <>
      {/* Page-specific extras that sit between the process loop and the team */}
      {layout === 'brand-guidelines' && (
        <EngagementBrand data={engagementSection} handleNav={handleNav} />
      )}
      {layout === 'photography' && <FoundersPhoto data={founders} />}

      {/* SECTION 7: Team */}
      {team.heading && (
        <section className="cs-team-sec" aria-labelledby="cs-team-heading">
          <div className="cs-team-wrap">
            <header className="cs-team-head">
              {team.eyebrow && (
                <p className="cs-team-eyebrow">{team.eyebrow}</p>
              )}
              <h2 id="cs-team-heading" className="cs-team-title">
                {team.heading}
              </h2>
              {team.subtext && (
                <p className="cs-team-subtext">{team.subtext}</p>
              )}
            </header>

            <div className="cs-team-grid">
              {(team.members || []).map((member, idx) => (
                <article key={member.id || idx} className="cs-team-card">
                  {member.image && (
                    <div className="cs-team-card-media">
                      <img
                        src={member.image}
                        alt={member.imageAlt || member.title}
                        className={`cs-team-card-img ${
                          member.flip ? 'is-flipped' : ''
                        }`}
                      />
                    </div>
                  )}

                  <h3 className="cs-team-card-title">{member.title}</h3>
                  {member.description && (
                    <p className="cs-team-card-desc">{member.description}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

        </>
      )}
      {(whyUs.pillars || []).length > 0 && (
        <>
      {/* SECTION 8: Why us */}
      {whyUs.heading && (
        <section className="cs-why-sec" aria-labelledby="cs-why-heading">
          <div className="cs-why-wrap">
            <header className="cs-why-head">
              {whyUs.eyebrow && (
                <p className="cs-why-eyebrow">{whyUs.eyebrow}</p>
              )}
              <h2 id="cs-why-heading" className="cs-why-title">
                {whyUs.heading}
              </h2>
              {whyUs.subtext && (
                <p className="cs-why-subtext">{whyUs.subtext}</p>
              )}
            </header>

            <div className="cs-why-grid">
              {(whyUs.pillars || []).map((item, idx) => (
                <article key={item.id || idx} className="cs-why-card">
                  {item.icon && (
                    <div className="cs-why-card-icon">
                      <img
                        src={item.icon}
                        alt={item.iconAlt || ''}
                        aria-hidden={item.iconAlt ? undefined : 'true'}
                        className="cs-why-card-img"
                      />
                    </div>
                  )}
                  <h3 className="cs-why-card-title">{item.title}</h3>
                  {item.description && (
                    <p className="cs-why-card-desc">{item.description}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

        </>
      )}
      {/* SECTION 9: Comparison Table */}
      {(comparison.heading || (comparison.rows || []).length > 0) && (
        <section className="cs-comp-sec" aria-labelledby="cs-comp-heading">
          <div className="cs-container">
            {comparison.heading && (
              <h2 id="cs-comp-heading" className="cs-h2 cs-center">
                {comparison.heading}
              </h2>
            )}

            <div className="cs-comp-table-wrap">
              <table className="cs-comp-table">
                <thead>
                  <tr>
                    <th className="cs-comp-th-empty" aria-label="Criteria" />
                    <th className="cs-comp-th is-highlight">
                      {comparison.columns?.primary || 'Olifant Digital'}
                    </th>
                    <th className="cs-comp-th">
                      {comparison.columns?.secondary || 'Design only studio'}
                    </th>
                    <th className="cs-comp-th">
                      {comparison.columns?.tertiary || 'Doing it yourself'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(comparison.rows || []).map((row, idx) => (
                    <tr key={idx}>
                      <td className="cs-comp-label">{row.label}</td>
                      <td className="cs-comp-cell is-highlight">{row.primary}</td>
                      <td className="cs-comp-cell">{row.secondary}</td>
                      <td className="cs-comp-cell">{row.tertiary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {(cta.steps || []).length > 0 && (
        <>
      {/* SECTION 10: How your project starts */}
      {cta.heading && (
        <section className="cs-cta-sec" aria-labelledby="cs-cta-heading">
          <div className="cs-cta-wrap">
            <header className="cs-cta-head">
              <h2 id="cs-cta-heading" className="cs-cta-title">
                {cta.heading}
              </h2>
              {cta.subtext && <p className="cs-cta-subtext">{cta.subtext}</p>}
            </header>

            <div className="cs-cta-steps">
              {(cta.steps || []).map((step, idx) => (
                <article key={step.id || idx} className="cs-cta-step-card">
                  <div className="cs-cta-step-top">
                    {step.badgeImage ? (
                      <img
                        src={step.badgeImage}
                        alt={step.badgeAlt || `Step ${step.number || idx + 1}`}
                        className="cs-cta-step-img"
                      />
                    ) : (
                      <span className="cs-cta-step-num">
                        {step.number || idx + 1}
                      </span>
                    )}
                  </div>

                  <h3 className="cs-cta-step-title">{step.title}</h3>
                  {step.description && (
                    <p className="cs-cta-step-desc">{step.description}</p>
                  )}
                </article>
              ))}
            </div>

            {cta.guarantee && (
              <div className="cs-cta-banner">
                <p className="cs-cta-banner-text">{cta.guarantee}</p>
              </div>
            )}
          </div>
        </section>
      )}

        </>
      )}
      {(related.services || []).length > 0 && (
        <>
      {/* SECTION 11: Related services */}
      {(related.servicesHeading ||
        (related.services || []).length > 0 ||
        (related.guides || []).length > 0 ||
        (related.otherIndustries?.items || []).length > 0) && (
        <section
          className="cs-rel-sec"
          aria-labelledby="cs-rel-services-heading"
        >
          <div className="cs-rel-wrap">
            {related.eyebrow && (
              <p className="cs-rel-eyebrow">{related.eyebrow}</p>
            )}

            {related.servicesHeading && (
              <h2 id="cs-rel-services-heading" className="cs-rel-title">
                {related.servicesHeading}
              </h2>
            )}

            {(related.services || []).length > 0 && (
              <div className="cs-rel-grid">
                {related.services.map((item, idx) => (
                  <RenderLink
                    key={item.id || idx}
                    to={item.to}
                    onClick={(e) => handleNav(e, item.to)}
                    className="cs-rel-card"
                  >
                    {item.badge && (
                      <span className="cs-rel-badge">{item.badge}</span>
                    )}
                    <h3 className="cs-rel-card-title">{item.title}</h3>
                    {item.description && (
                      <p className="cs-rel-card-desc">{item.description}</p>
                    )}
                    <span className="cs-rel-cta">
                      <span>{item.ctaLabel || 'Learn more'}</span>
                      <span className="cs-rel-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </span>
                  </RenderLink>
                ))}
              </div>
            )}

          </div>
        </section>
      )}

        </>
      )}
      {(faq.items || []).length > 0 && (
        <>
      {/* SECTION 12: FAQ + founder card */}
      {faq.heading && (
        <section className="cs-faq-sec" aria-labelledby="cs-faq-heading">
          <div className="cs-faq-wrap">
            <header className="cs-faq-head">
              <h2 id="cs-faq-heading" className="cs-faq-title">
                {faq.heading}
              </h2>
              {faq.subtext && (
                <p className="cs-faq-subtext">{faq.subtext}</p>
              )}
            </header>

            <div className="cs-faq-layout">
              <div className="cs-faq-list">
                {(faq.items || []).map((item, idx) => {
                  const id = item.id ?? idx;
                  const isOpen = openFaqId === id;

                  return (
                    <div
                      key={id}
                      className={`cs-faq-item ${isOpen ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="cs-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) => (prev === id ? null : id))
                        }
                      >
                        <span className="cs-faq-question">
                          {item.question}
                        </span>
                        <span className="cs-faq-icon" aria-hidden="true">
                          +
                        </span>
                      </button>

                      {isOpen && (
                        <div className="cs-faq-panel">
                          <p className="cs-faq-answer">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {faq.sideCard && (
                <aside className="cs-faq-card" aria-label="Founder call to action">
                  {faq.sideCard.avatar && (
                    <img
                      src={faq.sideCard.avatar}
                      alt={faq.sideCard.name || 'Alex Stoykov'}
                      className="cs-faq-avatar"
                    />
                  )}

                  {(faq.sideCard.name || faq.sideCard.role) && (
                    <div className="cs-faq-author">
                      {faq.sideCard.name && (
                        <span className="cs-faq-author-name">
                          {faq.sideCard.name}
                        </span>
                      )}
                      {faq.sideCard.role && (
                        <span className="cs-faq-author-role">
                          {faq.sideCard.role}
                        </span>
                      )}
                    </div>
                  )}

                  {faq.sideCard.heading && (
                    <h3 className="cs-faq-card-title">
                      {faq.sideCard.heading}
                    </h3>
                  )}

                  {faq.sideCard.description && (
                    <p className="cs-faq-card-desc">
                      {faq.sideCard.description}
                    </p>
                  )}

                  {faq.sideCard.buttonLabel && faq.sideCard.to && (
                    <RenderLink
                      to={faq.sideCard.to}
                      onClick={(e) => handleNav(e, faq.sideCard.to)}
                      className="cs-faq-btn cs-slide-btn"
                    >
                      <span className="cs-btn-label">
                        {faq.sideCard.buttonLabel}
                      </span>
                      <span className="cs-btn-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </RenderLink>
                  )}
                </aside>
              )}
            </div>
          </div>
        </section>
      )}

        </>
      )}
      {bottomCta.heading && (
        <>
      {/* SECTION 13: Bottom zig-zag CTA banner */}
      {bottomCta.hidden !== true && (
        <section
          className={`cs-wf-cta ${bottomCta.className || ''}`.trim()}
          style={bottomCta.style}
          aria-labelledby="cs-wf-cta-heading"
        >
          <div className="cs-zz" aria-hidden="true" />
          <div className="cs-wf-in">
            <h2 id="cs-wf-cta-heading">{sec12Heading}</h2>
            {sec12Desc && <p>{sec12Desc}</p>}
            {sec12BtnLabel && (
              <RenderLink
                to={sec12Target}
                onClick={(e) => handleNav(e, sec12Target)}
                className="cs-wf-btn cs-slide-btn"
                target={bottomCta.target}
              >
                <span className="cs-wf-btn-label cs-btn-label">
                  {sec12BtnLabel}
                </span>
                <span className="cs-wf-btn-arrow cs-btn-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </RenderLink>
            )}
          </div>
        </section>
      )}
        </>
      )}
    </div>
  );
}

export default CreativeStudio;