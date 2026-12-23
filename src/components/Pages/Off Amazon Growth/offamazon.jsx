import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './offamazon.css';

const X_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8d5a07dc0b11b41e625d2d_X.svg';
const CHECK_ICON_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8d5e9099426b0fa468d130_Check.svg';
const GRAPH_CHECK_URL =
  'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9aab4b8ab22dc339ed5a7c_%E2%9C%93.svg';

const TOP_DOTS = Array.from({ length: 90 }, (_, i) => i);
const YELLOW_DOTS = Array.from({ length: 10 }, (_, i) => i);
const FRAGMENTED_BLOCKS = Array.from({ length: 20 }, (_, i) => i + 1);

const ArrowBadge = ({ direction = 'right' }) => {
  const rotationMap = {
    right: '0deg',
    down: '90deg',
    left: '180deg',
    up: '-90deg',
  };

  return (
    <span
      className="oaz-proc-arrow"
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

const ProcessStepCard = ({ step, extraClass = '' }) => {
  if (!step) return null;

  return (
    <article className={`oaz-proc-card ${extraClass}`}>
      <div className="oaz-proc-card-head">
        <span className="oaz-proc-num">{step.number}</span>
        <h3 className="oaz-proc-card-title">{step.title}</h3>
      </div>

      {step.description && (
        <p className="oaz-proc-card-desc">{step.description}</p>
      )}

      {step.includedLabel && (
        <p className="oaz-proc-inc-label">{step.includedLabel}</p>
      )}

      {step.bullets && step.bullets.length > 0 && (
        <ul className="oaz-proc-list">
          {step.bullets.map((bullet, idx) => (
            <li key={idx} className="oaz-proc-list-item">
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

export function OffAmazon({ data, pageData, onNavigate }) {
  const config = data || pageData;

  const [activeAdTab, setActiveAdTab] = useState('videos');
  const [visibleVideoCount, setVisibleVideoCount] = useState(8);
  const [visibleImageCount, setVisibleImageCount] = useState(8);
  const [caseOffsetIndex, setCaseOffsetIndex] = useState(0);
  const [isCasesPaused, setIsCasesPaused] = useState(false);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [videoModalItem, setVideoModalItem] = useState(null);
  const [openFaqId, setOpenFaqId] = useState(null);

  const casesTrackRef = useRef(null);
  const [caseStepPx, setCaseStepPx] = useState(334);

  if (!config) return null;

  const {
    hero = {},
    marqueeLogos = [],
    strategy = {},
    processData = {},
    adsShowcase = {},
    team = {},
    caseStudies = {},
    testimonials = {},
    whyUs = {},
    cta = {},
    related = {},
    faq = {},
    bottomCta = {},
  } = config;

  const caseCards = caseStudies.cards || [];
  const testimonialSlides = testimonials.slides || [];
  const videoAds = adsShowcase.videos || [];
  const imageAds = adsShowcase.images || [];

  const handleNav = (e, target) => {
    if (typeof onNavigate === 'function' && target && !target.startsWith('http')) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  useEffect(() => {
    const measureStep = () => {
      const track = casesTrackRef.current;
      if (!track || track.children.length < 2) return;
      const firstRect = track.children[0].getBoundingClientRect();
      const secondRect = track.children[1].getBoundingClientRect();
      const delta = secondRect.left - firstRect.left;
      if (delta > 0) setCaseStepPx(delta);
    };

    measureStep();
    window.addEventListener('resize', measureStep);
    return () => window.removeEventListener('resize', measureStep);
  }, [caseCards.length]);

  useEffect(() => {
    if (caseCards.length < 2 || isCasesPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setCaseOffsetIndex((prev) => (prev + 1) % caseCards.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [caseCards.length, isCasesPaused]);

  const orderedCaseCards =
    caseCards.length > 0
      ? caseCards.map((_, idx) => caseCards[(idx + caseOffsetIndex) % caseCards.length])
      : [];

  const handlePrevCase = (e) => {
    e.preventDefault();
    if (!caseCards.length) return;
    setCaseOffsetIndex((prev) => (prev - 1 + caseCards.length) % caseCards.length);
  };

  const handleNextCase = (e) => {
    e.preventDefault();
    if (!caseCards.length) return;
    setCaseOffsetIndex((prev) => (prev + 1) % caseCards.length);
  };

  const handlePrevTestimonial = () => {
    if (!testimonialSlides.length) return;
    setActiveTestimonialIdx(
      (prev) => (prev - 1 + testimonialSlides.length) % testimonialSlides.length
    );
  };

  const handleNextTestimonial = () => {
    if (!testimonialSlides.length) return;
    setActiveTestimonialIdx((prev) => (prev + 1) % testimonialSlides.length);
  };

  const step3 = (processData.loopSteps || [])[0];
  const step4 = (processData.loopSteps || [])[1];
  const step5 = (processData.loopSteps || [])[2];
  const step6 = (processData.loopSteps || [])[3];
  const loopConnectors = processData.loopConnectors || {};

  const hasStrategy =
    Boolean(strategy.heading) ||
    Boolean(strategy.problem1) ||
    Boolean(strategy.problem2) ||
    Boolean(strategy.problem3);

  const sec12Target = bottomCta.to || bottomCta.href || '/free-marketing-plan';
  const sec12Heading =
    bottomCta.heading || 'See what Facebook Ads could add to your profit';
  const sec12Desc =
    bottomCta.description ||
    'Answer 5 quick questions and get your free marketing plan in 24 hours.';
  const sec12BtnLabel =
    bottomCta.buttonLabel || bottomCta.ctaLabel || 'Get your free marketing plan';

  return (
    <div className="oaz-page">
      {/* SECTION 1: Hero + Trust Badges + Results Strip + Marquee */}
      <section className="oaz-hero-section">
        <div className="oaz-container">
          <div className="oaz-hero-box">
            {(hero.breadcrumbs || []).length > 0 && (
              <nav className="oaz-bc" aria-label="Breadcrumb">
                {hero.breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === hero.breadcrumbs.length - 1;
                  return (
                    <React.Fragment key={crumb.label || idx}>
                      {idx > 0 && <span>/</span>}
                      {isLast || !crumb.to ? (
                        <span aria-current={isLast ? 'page' : undefined}>
                          {crumb.label}
                        </span>
                      ) : (
                        <RenderLink
                          to={crumb.to}
                          onClick={(e) => handleNav(e, crumb.to)}
                        >
                          {crumb.label}
                        </RenderLink>
                      )}
                    </React.Fragment>
                  );
                })}
              </nav>
            )}

            <h1 className="oaz-hero-title">
              {hero.titleLines && hero.titleLines.length > 0 ? (
                hero.titleLines.map((line, i) => <span key={i}>{line}</span>)
              ) : (
                <span>{hero.title}</span>
              )}
            </h1>

            {hero.subtitle && <p className="oaz-hero-sub">{hero.subtitle}</p>}

            {hero.ctaLabel && (
              <div className="oaz-hero-ctas">
                <RenderLink
                  to={hero.ctaTo || '/free-marketing-plan'}
                  onClick={(e) =>
                    handleNav(e, hero.ctaTo || '/free-marketing-plan')
                  }
                  className="oaz-primary-btn oaz-slide-btn"
                >
                  <span className="oaz-btn-label">{hero.ctaLabel}</span>
                  <span className="oaz-btn-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </RenderLink>
              </div>
            )}

            {hero.noObligationText && (
              <p className="oaz-no-obligation">{hero.noObligationText}</p>
            )}

            {(hero.trustBadges || []).length > 0 && (
              <div className="oaz-trust">
                {hero.trustBadges.map((badge, idx) => (
                  <React.Fragment key={badge.id || idx}>
                    {idx > 0 && <span className="oaz-trust-sep" aria-hidden="true" />}
                    <RenderLink
                      to={badge.href || badge.to}
                      onClick={(e) => handleNav(e, badge.to)}
                    >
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

            {(hero.resultCards || []).length > 0 && (
              <div
                className={`oaz-results-grid ${
                  hero.resultCards.length <= 5 ? 'oaz-results-grid--1row' : ''
                }`}
              >
                {hero.resultCards.map((card, idx) => (
                  <RenderLink
                    key={card.id || card.to || idx}
                    to={card.to || card.href || '/case-studies'}
                    onClick={(e) => handleNav(e, card.to)}
                    className={`oaz-result-card ${card.extraClass || ''}`}
                  >
                    {card.logo && (
                      <span className="oaz-result-logo">
                        <img
                          src={card.logo}
                          alt={card.alt || card.logoAlt || ''}
                          loading="lazy"
                        />
                      </span>
                    )}
                    {card.metric && (
                      <span className="oaz-result-pill">
                        {card.metric}
                        <svg
                          aria-hidden="true"
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M4 17l6-6 4 4 6-7M14 8h6v6"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    )}
                    {card.description && (
                      <span className="oaz-result-text">{card.description}</span>
                    )}
                  </RenderLink>
                ))}
              </div>
            )}

            {hero.allCasesLabel && (
              <div className="oaz-all-cases">
                <RenderLink
                  to={hero.allCasesTo || '/case-studies'}
                  onClick={(e) => handleNav(e, hero.allCasesTo || '/case-studies')}
                  className="oaz-all-cases-link"
                >
                  <span>{hero.allCasesLabel}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </RenderLink>
              </div>
            )}
          </div>
        </div>

        {marqueeLogos.length > 0 && (
          <div className="oaz-marquee" aria-label="Featured client brands">
            <div className="oaz-marquee-track">
              <div className="oaz-marquee-set">
                {marqueeLogos.map((item, idx) => (
                  <img
                    key={`m1-${idx}`}
                    src={item.src}
                    alt={item.alt || ''}
                    loading="lazy"
                    className="oaz-marquee-logo"
                  />
                ))}
              </div>
              <div className="oaz-marquee-set" aria-hidden="true">
                {marqueeLogos.map((item, idx) => (
                  <img
                    key={`m2-${idx}`}
                    src={item.src}
                    alt=""
                    loading="lazy"
                    className="oaz-marquee-logo"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: Strategy / Problems & Visual Cards */}
      {hasStrategy && (
        <section className="oaz-problem-section">
          <div className="oaz-zz-top" aria-hidden="true" />
          <div className="oaz-arc-divider" aria-hidden="true">
            <div className="oaz-arc-divider-shape" />
          </div>

          <div className="oaz-problem-pad">
            <div className="oaz-container">
              <div className="oaz-problem-wrap">
                {strategy.label && (
                  <div className="oaz-label-wrap">
                    <div className="oaz-label-text">{strategy.label}</div>
                  </div>
                )}

                {strategy.heading && (
                  <h2 className="oaz-problem-h2">{strategy.heading}</h2>
                )}

                {strategy.description && (
                  <p className="oaz-problem-p">{strategy.description}</p>
                )}

                <div className="oaz-problem-grid">
                  {strategy.problem1 && (
                    <div className="oaz-problem-item">
                      <h3 className="oaz-problem-h3">
                        {strategy.problem1.title}
                      </h3>

                      {strategy.problem1.holdingBack && (
                        <div className="oaz-problem-content-block">
                          <div className="oaz-problem-sublabel">
                            {strategy.problem1.holdingBackLabel ||
                              "What's Holding Brands Back:"}
                          </div>
                          <div className="oaz-problem-row">
                            <img
                              src={X_ICON_URL}
                              loading="lazy"
                              alt=""
                              className="oaz-status-icon"
                            />
                            <div className="oaz-problem-text-wrap">
                              {strategy.problem1.holdingBack.lead && (
                                <p className="oaz-problem-p1">
                                  {strategy.problem1.holdingBack.lead}
                                </p>
                              )}
                              {strategy.problem1.holdingBack.body && (
                                <p className="oaz-problem-p2">
                                  {strategy.problem1.holdingBack.body}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {strategy.problem1.howWeGrow && (
                        <div className="oaz-problem-content-block">
                          <div className="oaz-problem-sublabel is-green">
                            {strategy.problem1.howWeGrowLabel ||
                              'How We Drive Growth:'}
                          </div>
                          <div className="oaz-problem-row">
                            <img
                              src={CHECK_ICON_URL}
                              loading="lazy"
                              alt=""
                              className="oaz-status-icon"
                            />
                            <div className="oaz-problem-text-wrap">
                              {strategy.problem1.howWeGrow.lead && (
                                <p className="oaz-problem-p1">
                                  {strategy.problem1.howWeGrow.lead}
                                </p>
                              )}
                              {strategy.problem1.howWeGrow.body && (
                                <p className="oaz-problem-p2">
                                  {strategy.problem1.howWeGrow.body}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {strategy.problem1 && (
                    <div className="oaz-problem-item is-img">
                      <div className="oaz-card">
                        <div className="oaz-card-label-wrap">
                          <div className="oaz-card-label">
                            {strategy.problem1.card?.label || 'CPA · Account'}
                          </div>
                          <div className="oaz-live-wrap">
                            <div className="oaz-big-circle">
                              <div className="oaz-small-circle" />
                            </div>
                            <div className="oaz-live-text">live</div>
                          </div>
                        </div>

                        <div className="oaz-metric-wrap">
                          {strategy.problem1.card?.metricValue && (
                            <div className="oaz-metric-value">
                              {strategy.problem1.card.metricValue}
                            </div>
                          )}
                          {strategy.problem1.card?.metricBadge && (
                            <div className="oaz-metric-badge">
                              <span>{strategy.problem1.card.metricBadge}</span>
                            </div>
                          )}
                        </div>

                        {strategy.problem1.card?.chartImage && (
                          <div className="oaz-card-middle">
                            <img
                              src={strategy.problem1.card.chartImage}
                              loading="lazy"
                              alt={strategy.problem1.card.chartAlt || ''}
                              className="oaz-card-middle-img"
                            />
                            {strategy.problem1.card?.dotImage && (
                              <img
                                src={strategy.problem1.card.dotImage}
                                loading="lazy"
                                alt=""
                                className="oaz-card-dot"
                              />
                            )}
                          </div>
                        )}

                        {strategy.problem1.card?.footerText && (
                          <div className="oaz-card-bottom">
                            <div className="oaz-card-divider" />
                            <div className="oaz-card-bottom-text">
                              {strategy.problem1.card.footerText}
                            </div>
                          </div>
                        )}
                      </div>

                      {strategy.problem1.mobileChartImage && (
                        <img
                          src={strategy.problem1.mobileChartImage}
                          loading="lazy"
                          alt={strategy.problem1.mobileChartAlt || ''}
                          className="oaz-card-mobile-img"
                        />
                      )}
                    </div>
                  )}

                  {strategy.problem2 && (
                    <div className="oaz-problem-item">
                      <h3 className="oaz-problem-h3">
                        {strategy.problem2.title}
                      </h3>

                      {strategy.problem2.holdingBack && (
                        <div className="oaz-problem-content-block">
                          <div className="oaz-problem-sublabel">
                            {strategy.problem2.holdingBackLabel ||
                              "What's Holding Brands Back:"}
                          </div>
                          <div className="oaz-problem-row">
                            <img
                              src={X_ICON_URL}
                              loading="lazy"
                              alt=""
                              className="oaz-status-icon"
                            />
                            <div className="oaz-problem-text-wrap">
                              {strategy.problem2.holdingBack.lead && (
                                <p className="oaz-problem-p1">
                                  {strategy.problem2.holdingBack.lead}
                                </p>
                              )}
                              {strategy.problem2.holdingBack.body && (
                                <p className="oaz-problem-p2">
                                  {strategy.problem2.holdingBack.body}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {strategy.problem2.howWeGrow && (
                        <div className="oaz-problem-content-block">
                          <div className="oaz-problem-sublabel is-green">
                            {strategy.problem2.howWeGrowLabel ||
                              'How We Drive Growth:'}
                          </div>
                          <div className="oaz-problem-row">
                            <img
                              src={CHECK_ICON_URL}
                              loading="lazy"
                              alt=""
                              className="oaz-status-icon"
                            />
                            <div className="oaz-problem-text-wrap">
                              {strategy.problem2.howWeGrow.lead && (
                                <p className="oaz-problem-p1">
                                  {strategy.problem2.howWeGrow.lead}
                                </p>
                              )}
                              {strategy.problem2.howWeGrow.body && (
                                <p className="oaz-problem-p2">
                                  {strategy.problem2.howWeGrow.body}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {strategy.problem2 && (
                    <div className="oaz-problem-item is-img">
                      {strategy.problem2.mobileChartImage && (
                        <img
                          src={strategy.problem2.mobileChartImage}
                          loading="lazy"
                          alt={strategy.problem2.mobileChartAlt || ''}
                          className="oaz-card-mobile-img"
                        />
                      )}

                      <div className="oaz-card">
                        <div className="oaz-cards-flex">
                          <div className="oaz-card-left">
                            <div className="oaz-card2-title">
                              {strategy.problem2.card?.title ||
                                'Where your prospecting budget goes'}
                            </div>
                            <div className="oaz-metric-multi-wrap">
                              <div className="oaz-card-metric-row">
                                <div className="oaz-circle-brown" />
                                <div className="oaz-card-metric-label">
                                  {strategy.problem2.card?.primaryLabel ||
                                    'New customers'}
                                </div>
                              </div>
                              <div className="oaz-card-metric-row">
                                <div className="oaz-circle-brown is-yellow" />
                                <div className="oaz-card-metric-label">
                                  {strategy.problem2.card?.secondaryLabel ||
                                    'Existing customers'}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="oaz-card-right">
                            <div className="oaz-card-right-top">
                              <div className="oaz-card-top-num">
                                {strategy.problem2.card?.primaryPercent || '90%'}
                              </div>
                              <div className="oaz-top-circles">
                                {TOP_DOTS.map((dot) => (
                                  <div key={dot} className="oaz-circle-dot" />
                                ))}
                              </div>
                            </div>

                            <div className="oaz-card-right-top is-yellow">
                              <div className="oaz-card-top-num is-yellow">
                                {strategy.problem2.card?.secondaryPercent ||
                                  '10%'}
                              </div>
                              <div className="oaz-top-circles is-yellow">
                                {YELLOW_DOTS.map((dot) => (
                                  <div
                                    key={dot}
                                    className="oaz-circle-dot is-yellow"
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {strategy.problem2.card?.footerText && (
                          <div className="oaz-card-bottom is-card-2">
                            <div className="oaz-card-divider" />
                            <div className="oaz-card-bottom-text is-card-2">
                              {strategy.problem2.card.footerText}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {strategy.problem3 && (
                    <div className="oaz-problem-item">
                      <h3 className="oaz-problem-h3">
                        {strategy.problem3.title}
                      </h3>

                      {strategy.problem3.holdingBack && (
                        <div className="oaz-problem-content-block">
                          <div className="oaz-problem-sublabel">
                            {strategy.problem3.holdingBackLabel ||
                              "What's Holding Brands Back:"}
                          </div>
                          <div className="oaz-problem-row">
                            <img
                              src={X_ICON_URL}
                              loading="lazy"
                              alt=""
                              className="oaz-status-icon"
                            />
                            <div className="oaz-problem-text-wrap">
                              {strategy.problem3.holdingBack.lead && (
                                <p className="oaz-problem-p1">
                                  {strategy.problem3.holdingBack.lead}
                                </p>
                              )}
                              {strategy.problem3.holdingBack.body && (
                                <p className="oaz-problem-p2">
                                  {strategy.problem3.holdingBack.body}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {strategy.problem3.howWeGrow && (
                        <div className="oaz-problem-content-block">
                          <div className="oaz-problem-sublabel is-green">
                            {strategy.problem3.howWeGrowLabel ||
                              'How We Drive Growth:'}
                          </div>
                          <div className="oaz-problem-row">
                            <img
                              src={CHECK_ICON_URL}
                              loading="lazy"
                              alt=""
                              className="oaz-status-icon"
                            />
                            <div className="oaz-problem-text-wrap">
                              {strategy.problem3.howWeGrow.lead && (
                                <p className="oaz-problem-p1">
                                  {strategy.problem3.howWeGrow.lead}
                                </p>
                              )}
                              {strategy.problem3.howWeGrow.body && (
                                <p className="oaz-problem-p2">
                                  {strategy.problem3.howWeGrow.body}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {strategy.problem3 && (
                    <div className="oaz-problem-item is-img">
                      {strategy.problem3.mobileChartImage && (
                        <img
                          src={strategy.problem3.mobileChartImage}
                          loading="lazy"
                          alt={strategy.problem3.mobileChartAlt || ''}
                          className="oaz-card-mobile-img"
                        />
                      )}

                      <div className="oaz-card">
                        <div className="oaz-card-label">
                          {strategy.problem3.card?.label ||
                            'Same budget, two shapes'}
                        </div>
                        <div className="oaz-card3-subtitle">
                          {strategy.problem3.card?.subtitle ||
                            'Learning phase threshold: ~50 conversions/week'}
                        </div>

                        <div className="oaz-card3-middle">
                          <div className="oaz-graph-col">
                            <div className="oaz-graph-1">
                              {FRAGMENTED_BLOCKS.map((num) => (
                                <div
                                  key={num}
                                  className={`oaz-graph-block b-${num}`}
                                />
                              ))}
                            </div>
                            <div className="oaz-graph-caption">
                              {strategy.problem3.card?.leftCaption ||
                                'Fragmented ad sets, none reach threshold'}
                            </div>
                          </div>

                          <div className="oaz-graph-col">
                            <div className="oaz-graph-2">
                              {[1, 2, 3].map((idx) => (
                                <div key={idx} className="oaz-graph2-slot">
                                  <img
                                    src={GRAPH_CHECK_URL}
                                    loading="lazy"
                                    alt=""
                                    className="oaz-graph-check"
                                  />
                                  <div className={`oaz-graph2-block is-${idx}`} />
                                </div>
                              ))}
                            </div>
                            <div className="oaz-graph-caption is-yellow">
                              {strategy.problem3.card?.rightCaption ||
                                'Consolidated campaigns, all exit learning'}
                            </div>
                          </div>
                        </div>

                        {strategy.problem3.card?.footerText && (
                          <div className="oaz-card-bottom">
                            <div className="oaz-card-divider" />
                            <div className="oaz-card-bottom-text is-card-3">
                              {strategy.problem3.card.footerText}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3: PlaybookProcess */}
      {processData.heading && (
        <section className="oaz-proc" aria-labelledby="oaz-proc-heading">
          <div className="oaz-proc-inner">
            <header className="oaz-proc-header">
              {processData.eyebrow && (
                <p className="oaz-proc-eyebrow">{processData.eyebrow}</p>
              )}
              <h2 id="oaz-proc-heading" className="oaz-proc-heading">
                {processData.heading}
              </h2>
              {processData.subtext && (
                <p className="oaz-proc-subtext">{processData.subtext}</p>
              )}
            </header>

            <div className="oaz-proc-panel">
              {processData.setupTag && (
                <div className="oaz-proc-tag-row">
                  <span className="oaz-proc-phase-tag">
                    {processData.setupTag}
                  </span>
                </div>
              )}

              <div className="oaz-proc-setup-grid">
                <ProcessStepCard step={(processData.setupSteps || [])[0]} />

                <div className="oaz-proc-setup-mid">
                  <span className="oaz-proc-line-h" aria-hidden="true" />
                  <ArrowBadge direction="right" />
                  <span className="oaz-proc-line-h" aria-hidden="true" />
                </div>

                <ProcessStepCard step={(processData.setupSteps || [])[1]} />
              </div>

              {processData.loopTag && (
                <div className="oaz-proc-tag-row oaz-proc-tag-row--loop">
                  <span className="oaz-proc-phase-tag">
                    {processData.loopTag}
                  </span>
                </div>
              )}

              <div className="oaz-proc-loop-grid">
                <ProcessStepCard step={step3} extraClass="oaz-proc-area-c3" />

                <div className="oaz-proc-conn oaz-proc-conn--top oaz-proc-area-k1">
                  <span className="oaz-proc-line-h" aria-hidden="true" />
                  <span className="oaz-proc-pill">
                    {loopConnectors.top || 'Daily optimization'}
                  </span>
                  <ArrowBadge direction="right" />
                  <span className="oaz-proc-line-h" aria-hidden="true" />
                </div>

                <ProcessStepCard step={step4} extraClass="oaz-proc-area-c4" />

                <div className="oaz-proc-conn oaz-proc-conn--left oaz-proc-area-k4">
                  <span className="oaz-proc-line-v" aria-hidden="true" />
                  <ArrowBadge direction="up" />
                  <span className="oaz-proc-pill">
                    {loopConnectors.left || 'Weekly profit review'}
                  </span>
                  <span className="oaz-proc-line-v" aria-hidden="true" />
                </div>

                {processData.growthEngine && (
                  <div className="oaz-proc-hub oaz-proc-area-hub">
                    <div className="oaz-proc-core">
                      <span className="oaz-proc-core-title">
                        {processData.growthEngine.title}
                      </span>
                      <small className="oaz-proc-core-sub">
                        {processData.growthEngine.subtitle}
                      </small>
                    </div>
                  </div>
                )}

                <div className="oaz-proc-conn oaz-proc-conn--right oaz-proc-area-k2">
                  <span className="oaz-proc-line-v" aria-hidden="true" />
                  <span className="oaz-proc-pill">
                    {loopConnectors.right || 'Scale winners'}
                  </span>
                  <ArrowBadge direction="down" />
                  <span className="oaz-proc-line-v" aria-hidden="true" />
                </div>

                <ProcessStepCard step={step6} extraClass="oaz-proc-area-c6" />

                <div className="oaz-proc-conn oaz-proc-conn--bottom oaz-proc-area-k3">
                  <span className="oaz-proc-line-h" aria-hidden="true" />
                  <ArrowBadge direction="left" />
                  <span className="oaz-proc-pill">
                    {loopConnectors.bottom || 'Launch'}
                  </span>
                  <span className="oaz-proc-line-h" aria-hidden="true" />
                </div>

                <ProcessStepCard step={step5} extraClass="oaz-proc-area-c5" />
              </div>

              {processData.dailyPpc && (
                <div className="oaz-proc-ppc-box">
                  {processData.dailyPpc.eyebrow && (
                    <p className="oaz-proc-ppc-eyebrow">
                      {processData.dailyPpc.eyebrow}
                    </p>
                  )}
                  {processData.dailyPpc.heading && (
                    <h3 className="oaz-proc-ppc-heading">
                      {processData.dailyPpc.heading}
                    </h3>
                  )}

                  <div className="oaz-proc-ppc-grid">
                    {(processData.dailyPpc.pillars || []).map((pillar, idx) => (
                      <div key={pillar.number || idx} className="oaz-proc-ppc-item">
                        <span className="oaz-proc-ppc-num">
                          {pillar.number || idx + 1}
                        </span>
                        <h4 className="oaz-proc-ppc-title">{pillar.title}</h4>
                        <p className="oaz-proc-ppc-desc">{pillar.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: Creative Ads Showcase */}
      {(adsShowcase.heading || videoAds.length > 0 || imageAds.length > 0) && (
        <section className="oaz-ads-section" aria-labelledby="oaz-ads-heading">
          <div className="oaz-ads-wrap">
            {adsShowcase.label && (
              <div className="oaz-ads-label-wrap">
                <div className="oaz-ads-label-text">{adsShowcase.label}</div>
              </div>
            )}

            {adsShowcase.heading && (
              <h2 id="oaz-ads-heading" className="oaz-ads-h2">
                {adsShowcase.heading}
              </h2>
            )}

            {adsShowcase.description && (
              <p className="oaz-ads-p">{adsShowcase.description}</p>
            )}

            <div className="oaz-ads-tabs-menu" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeAdTab === 'videos'}
                className={`oaz-ads-tab-btn ${
                  activeAdTab === 'videos' ? 'is-active' : ''
                }`}
                onClick={() => setActiveAdTab('videos')}
              >
                {adsShowcase.videoTabLabel || 'Video Ads'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeAdTab === 'images'}
                className={`oaz-ads-tab-btn ${
                  activeAdTab === 'images' ? 'is-active' : ''
                }`}
                onClick={() => setActiveAdTab('images')}
              >
                {adsShowcase.imageTabLabel || 'Image Ads'}
              </button>
            </div>

            {activeAdTab === 'videos' && (
              <div>
                <div className="oaz-ads-grid">
                  {videoAds.slice(0, visibleVideoCount).map((vid, idx) => (
                    <div key={vid.id || idx} className="oaz-video-item">
                      <div className="oaz-vimeo-short">
                        <iframe
                          src={vid.embedUrl || vid.src}
                          title={vid.title || `Video ad ${idx + 1}`}
                          scrolling="no"
                          frameBorder="0"
                          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {visibleVideoCount < videoAds.length && (
                  <div className="oaz-ads-btn-wrap">
                    <button
                      type="button"
                      className="oaz-load-more-btn oaz-slide-btn"
                      onClick={() => setVisibleVideoCount((c) => c + 12)}
                    >
                      <span className="oaz-btn-label">Load More</span>
                      <span className="oaz-btn-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeAdTab === 'images' && (
              <div>
                <div className="oaz-ads-grid">
                  {imageAds.slice(0, visibleImageCount).map((img, idx) => (
                    <div key={img.id || idx} className="oaz-image-item">
                      <img
                        src={img.src}
                        srcSet={img.srcSet || undefined}
                        sizes={img.sizes || '(max-width: 767px) 50vw, 25vw'}
                        alt={img.alt || `Ad creative ${idx + 1}`}
                        loading="lazy"
                        className="oaz-image-cover"
                      />
                    </div>
                  ))}
                </div>

                {visibleImageCount < imageAds.length && (
                  <div className="oaz-ads-btn-wrap">
                    <button
                      type="button"
                      className="oaz-load-more-btn oaz-slide-btn"
                      onClick={() => setVisibleImageCount((c) => c + 12)}
                    >
                      <span className="oaz-btn-label">Load More</span>
                      <span className="oaz-btn-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {adsShowcase.bottomLinkLabel && (
              <div className="oaz-ads-bottom-link">
                <RenderLink
                  to={adsShowcase.bottomLinkTo || '/services/ad-creative'}
                  onClick={(e) =>
                    handleNav(e, adsShowcase.bottomLinkTo || '/services/ad-creative')
                  }
                  className="oaz-underline-link"
                >
                  <span>{adsShowcase.bottomLinkLabel}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </RenderLink>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 5: PlaybookTeam */}
      {team.heading && (
        <section className="oaz-team-sec" aria-labelledby="oaz-team-heading">
          <div className="oaz-team-wrap">
            <header className="oaz-team-head">
              {team.eyebrow && (
                <p className="oaz-team-eyebrow">{team.eyebrow}</p>
              )}
              <h2 id="oaz-team-heading" className="oaz-team-title">
                {team.heading}
              </h2>
              {team.subtext && (
                <p className="oaz-team-subtext">{team.subtext}</p>
              )}
            </header>

            <div className="oaz-team-grid">
              {(team.members || []).map((member, idx) => (
                <article key={member.id || idx} className="oaz-team-card">
                  {member.image && (
                    <div className="oaz-team-card-media">
                      <img
                        src={member.image}
                        alt={member.imageAlt || member.title}
                        className={`oaz-team-card-img ${
                          member.flip ? 'is-flipped' : ''
                        }`}
                      />
                    </div>
                  )}

                  <h3 className="oaz-team-card-title">{member.title}</h3>
                  {member.description && (
                    <p className="oaz-team-card-desc">{member.description}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6: Case Studies Slider */}
      {(caseStudies.heading || caseCards.length > 0) && (
        <section
          className="oaz-cases-sec"
          aria-labelledby="oaz-cases-heading"
          onMouseEnter={() => setIsCasesPaused(true)}
          onMouseLeave={() => setIsCasesPaused(false)}
        >
          <div className="oaz-cases-wrap">
            {caseStudies.label && (
              <div className="oaz-cases-label-wrap">
                <div className="oaz-cases-label-text">{caseStudies.label}</div>
              </div>
            )}

            {caseStudies.heading && (
              <h2 id="oaz-cases-heading" className="oaz-cases-h2">
                {caseStudies.heading}
              </h2>
            )}

            {caseStudies.description && (
              <p className="oaz-cases-p">{caseStudies.description}</p>
            )}

            <div className="oaz-cases-slider">
              <div className="oaz-cases-cta-box">
                <h3 className="oaz-cases-cta-h3">
                  {caseStudies.ctaHeading || 'Your success story starts here'}
                </h3>
                <RenderLink
                  to={caseStudies.ctaTo || '/free-marketing-plan'}
                  onClick={(e) =>
                    handleNav(e, caseStudies.ctaTo || '/free-marketing-plan')
                  }
                  className="oaz-cases-cta-link oaz-slide-btn"
                >
                  <span className="oaz-btn-label">
                    {caseStudies.ctaLabel || 'Get your free marketing plan'}
                  </span>
                  <span className="oaz-btn-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </RenderLink>
                {caseStudies.grassImage && (
                  <img
                    src={caseStudies.grassImage}
                    loading="lazy"
                    alt=""
                    className="oaz-cases-grass"
                  />
                )}
                {caseStudies.mascotImage && (
                  <img
                    src={caseStudies.mascotImage}
                    loading="lazy"
                    alt=""
                    className="oaz-cases-elephant"
                  />
                )}
              </div>

              <div className="oaz-cases-viewport">
                <div
                  ref={casesTrackRef}
                  className="oaz-cases-track"
                  style={{ transform: 'translateX(0px)' }}
                >
                  {orderedCaseCards.map((card, idx) => (
                    <article
                      key={card.id || card.to || idx}
                      className="oaz-case-card"
                    >
                      <div className="oaz-case-card-top">
                        {card.image && (
                          <img
                            src={card.image}
                            loading="lazy"
                            alt={card.imageAlt || card.brandAlt || ''}
                            className="oaz-case-card-img"
                          />
                        )}
                        {card.logo && (
                          <div className="oaz-case-brand-wrap">
                            <img
                              src={card.logo}
                              loading="lazy"
                              alt={card.brandAlt || ''}
                              className="oaz-case-brand-img"
                            />
                          </div>
                        )}
                      </div>

                      <div className="oaz-case-card-bottom">
                        {card.revenue && (
                          <div className="oaz-case-revenue">{card.revenue}</div>
                        )}
                        {card.description && (
                          <p className="oaz-case-revenue-desc">
                            {card.description}
                          </p>
                        )}
                        <RenderLink
                          to={card.to || card.href || '/case-studies'}
                          onClick={(e) => handleNav(e, card.to)}
                          className="oaz-case-read-link"
                        >
                          <span>{card.linkLabel || 'Read Case Study'}</span>
                        </RenderLink>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {caseCards.length > 1 && (
              <div className="oaz-cases-nav">
                <button
                  type="button"
                  onClick={handlePrevCase}
                  aria-label="Previous case study"
                  className="oaz-cases-nav-btn"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={handleNextCase}
                  aria-label="Next case study"
                  className="oaz-cases-nav-btn"
                >
                  &rarr;
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 7: Green Testimonials Carousel (#D0E0C9) */}
      {testimonialSlides.length > 0 && (
        <section
          className="oaz-testimonials-green"
          aria-label="Client testimonials"
        >
          <div className="oaz-testi-wrap">
            <div className="oaz-testi-slider">
              <div
                className="oaz-testi-track"
                style={{
                  transform: `translateX(-${activeTestimonialIdx * 100}%)`,
                }}
              >
                {testimonialSlides.map((slide, idx) => (
                  <div key={slide.id || idx} className="oaz-testi-slide">
                    <div className="oaz-testi-card">
                      {slide.logo && (
                        <div className="oaz-testi-logo-wrap">
                          <img
                            src={slide.logo}
                            loading="lazy"
                            alt={slide.logoAlt || ''}
                            className="oaz-testi-logo-img"
                          />
                        </div>
                      )}

                      <blockquote className="oaz-testi-quote">
                        {slide.quote}
                      </blockquote>

                      <div className="oaz-testi-client-wrap">
                        {slide.avatar && (
                          <img
                            src={slide.avatar}
                            loading="lazy"
                            alt={slide.avatarAlt || slide.name || ''}
                            className="oaz-testi-client-img"
                          />
                        )}

                        <div className="oaz-testi-client-content">
                          {slide.name && (
                            <div className="oaz-testi-client-name">
                              {slide.name}
                            </div>
                          )}
                          {slide.role && (
                            <div className="oaz-testi-client-role">
                              {slide.role}
                            </div>
                          )}
                          {slide.linkedinUrl && (
                            <a
                              href={slide.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="oaz-testi-linkedin"
                              aria-label={`${slide.name || 'Client'} on LinkedIn`}
                            >
                              {slide.linkedinIcon ? (
                                <img
                                  src={slide.linkedinIcon}
                                  loading="lazy"
                                  alt="LinkedIn"
                                />
                              ) : (
                                'LinkedIn'
                              )}
                            </a>
                          )}
                        </div>
                      </div>

                      {slide.videoUrl && (
                        <button
                          type="button"
                          className="oaz-testi-video-btn oaz-slide-btn"
                          onClick={() =>
                            setVideoModalItem({
                              url: slide.videoUrl,
                              label:
                                slide.videoLabel ||
                                `Watch ${slide.name || 'full'} testimonial`,
                            })
                          }
                        >
                          <span className="oaz-testi-play-circle" aria-hidden="true">
                            &#9654;
                          </span>
                          <span className="oaz-btn-label">
                            {slide.videoLabel ||
                              `Watch ${slide.name || 'full'} testimonial`}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {testimonialSlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    className="oaz-testi-arrow is-left"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    className="oaz-testi-arrow is-right"
                  >
                    &rarr;
                  </button>

                  <div className="oaz-testi-dots">
                    {testimonialSlides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Show testimonial ${idx + 1}`}
                        aria-pressed={activeTestimonialIdx === idx}
                        onClick={() => setActiveTestimonialIdx(idx)}
                        className={`oaz-testi-dot ${
                          activeTestimonialIdx === idx ? 'is-active' : ''
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {videoModalItem && (
            <div
              className="oaz-video-modal-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={videoModalItem.label}
              onClick={() => setVideoModalItem(null)}
            >
              <div
                className="oaz-video-modal-box"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="oaz-video-modal-close"
                  onClick={() => setVideoModalItem(null)}
                  aria-label="Close video"
                >
                  &times;
                </button>
                <p className="oaz-video-modal-title">{videoModalItem.label}</p>
                <div className="oaz-video-modal-frame">
                  <iframe
                    src={videoModalItem.url}
                    title={videoModalItem.label}
                    frameBorder="0"
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* SECTION 8: PlaybookWhyUs */}
      {whyUs.heading && (
        <section className="oaz-why-sec" aria-labelledby="oaz-why-heading">
          <div className="oaz-why-wrap">
            <header className="oaz-why-head">
              {whyUs.eyebrow && (
                <p className="oaz-why-eyebrow">{whyUs.eyebrow}</p>
              )}
              <h2 id="oaz-why-heading" className="oaz-why-title">
                {whyUs.heading}
              </h2>
              {whyUs.subtext && (
                <p className="oaz-why-subtext">{whyUs.subtext}</p>
              )}
            </header>

            <div className="oaz-why-grid">
              {(whyUs.pillars || []).map((item, idx) => (
                <article key={item.id || idx} className="oaz-why-card">
                  {item.icon && (
                    <div className="oaz-why-card-icon">
                      <img
                        src={item.icon}
                        alt={item.iconAlt || ''}
                        aria-hidden={item.iconAlt ? undefined : 'true'}
                        className="oaz-why-card-img"
                      />
                    </div>
                  )}
                  <h3 className="oaz-why-card-title">{item.title}</h3>
                  {item.description && (
                    <p className="oaz-why-card-desc">{item.description}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 9: PlaybookCta */}
      {cta.heading && (
        <section className="oaz-cta-sec" aria-labelledby="oaz-cta-heading">
          <div className="oaz-cta-wrap">
            <header className="oaz-cta-head">
              <h2 id="oaz-cta-heading" className="oaz-cta-title">
                {cta.heading}
              </h2>
              {cta.subtext && <p className="oaz-cta-subtext">{cta.subtext}</p>}
            </header>

            <div className="oaz-cta-steps">
              {(cta.steps || []).map((step, idx) => (
                <article key={step.id || idx} className="oaz-cta-step-card">
                  <div className="oaz-cta-step-top">
                    {step.badgeImage ? (
                      <img
                        src={step.badgeImage}
                        alt={step.badgeAlt || `Step ${step.number || idx + 1}`}
                        className="oaz-cta-step-img"
                      />
                    ) : (
                      <span className="oaz-cta-step-num">
                        {step.number || idx + 1}
                      </span>
                    )}
                  </div>

                  <h3 className="oaz-cta-step-title">{step.title}</h3>
                  {step.description && (
                    <p className="oaz-cta-step-desc">{step.description}</p>
                  )}
                </article>
              ))}
            </div>

            {cta.guarantee && (
              <div className="oaz-cta-banner">
                <p className="oaz-cta-banner-text">{cta.guarantee}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 10: PlaybookRelated */}
      {(related.servicesHeading ||
        (related.services || []).length > 0 ||
        (related.guides || []).length > 0 ||
        (related.otherIndustries?.items || []).length > 0) && (
        <section
          className="oaz-rel-sec"
          aria-labelledby="oaz-rel-services-heading"
        >
          <div className="oaz-rel-wrap">
            {related.eyebrow && (
              <p className="oaz-rel-eyebrow">{related.eyebrow}</p>
            )}

            {related.servicesHeading && (
              <h2 id="oaz-rel-services-heading" className="oaz-rel-title">
                {related.servicesHeading}
              </h2>
            )}

            {(related.services || []).length > 0 && (
              <div className="oaz-rel-grid">
                {related.services.map((item, idx) => (
                  <RenderLink
                    key={item.id || idx}
                    to={item.to}
                    onClick={(e) => handleNav(e, item.to)}
                    className="oaz-rel-card"
                  >
                    {item.badge && (
                      <span className="oaz-rel-badge">{item.badge}</span>
                    )}
                    <h3 className="oaz-rel-card-title">{item.title}</h3>
                    {item.description && (
                      <p className="oaz-rel-card-desc">{item.description}</p>
                    )}
                    <span className="oaz-rel-cta">
                      <span>{item.ctaLabel || 'Learn more'}</span>
                      <span className="oaz-rel-arrow" aria-hidden="true">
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

      {/* SECTION 11: PlaybookFaq */}
      {faq.heading && (
        <section className="oaz-faq-sec" aria-labelledby="oaz-faq-heading">
          <div className="oaz-faq-wrap">
            <header className="oaz-faq-head">
              <h2 id="oaz-faq-heading" className="oaz-faq-title">
                {faq.heading}
              </h2>
              {faq.subtext && (
                <p className="oaz-faq-subtext">{faq.subtext}</p>
              )}
            </header>

            <div className="oaz-faq-layout">
              <div className="oaz-faq-list">
                {(faq.items || []).map((item, idx) => {
                  const id = item.id ?? idx;
                  const isOpen = openFaqId === id;

                  return (
                    <div
                      key={id}
                      className={`oaz-faq-item ${isOpen ? 'is-open' : ''}`}
                    >
                      <button
                        type="button"
                        className="oaz-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) => (prev === id ? null : id))
                        }
                      >
                        <span className="oaz-faq-question">
                          {item.question}
                        </span>
                        <span className="oaz-faq-icon" aria-hidden="true">
                          +
                        </span>
                      </button>

                      {isOpen && (
                        <div className="oaz-faq-panel">
                          <p className="oaz-faq-answer">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {faq.sideCard && (
                <aside className="oaz-faq-card" aria-label="Founder call to action">
                  {faq.sideCard.avatar && (
                    <img
                      src={faq.sideCard.avatar}
                      alt={faq.sideCard.name || 'Alex Stoykov'}
                      className="oaz-faq-avatar"
                    />
                  )}

                  {(faq.sideCard.name || faq.sideCard.role) && (
                    <div className="oaz-faq-author">
                      {faq.sideCard.name && (
                        <span className="oaz-faq-author-name">
                          {faq.sideCard.name}
                        </span>
                      )}
                      {faq.sideCard.role && (
                        <span className="oaz-faq-author-role">
                          {faq.sideCard.role}
                        </span>
                      )}
                    </div>
                  )}

                  {faq.sideCard.heading && (
                    <h3 className="oaz-faq-card-title">
                      {faq.sideCard.heading}
                    </h3>
                  )}

                  {faq.sideCard.description && (
                    <p className="oaz-faq-card-desc">
                      {faq.sideCard.description}
                    </p>
                  )}

                  {faq.sideCard.buttonLabel && faq.sideCard.to && (
                    <RenderLink
                      to={faq.sideCard.to}
                      onClick={(e) => handleNav(e, faq.sideCard.to)}
                      className="oaz-faq-btn oaz-slide-btn"
                    >
                      <span className="oaz-btn-label">
                        {faq.sideCard.buttonLabel}
                      </span>
                      <span className="oaz-btn-arrow" aria-hidden="true">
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

      {/* SECTION 12: Reusable Bottom Zig-Zag CTA Banner */}
      {bottomCta.hidden !== true && (
        <section
          className={`olt-wf-cta ${bottomCta.className || ''}`.trim()}
          style={bottomCta.style}
          aria-labelledby="olt-wf-cta-heading"
        >
          <div className="olt-zz" aria-hidden="true" />
          <div className="olt-wf-in">
            <h2 id="olt-wf-cta-heading">{sec12Heading}</h2>
            {sec12Desc && <p>{sec12Desc}</p>}
            {sec12BtnLabel && (
              <RenderLink
                to={sec12Target}
                onClick={(e) => handleNav(e, sec12Target)}
                className="olt-wf-btn oaz-slide-btn"
                target={bottomCta.target}
              >
                <span className="olt-wf-btn-label oaz-btn-label">
                  {sec12BtnLabel}
                </span>
                <span className="olt-wf-btn-arrow oaz-btn-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </RenderLink>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default OffAmazon;