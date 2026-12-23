import React from "react";
import { Link } from "react-router-dom";
import "./research.css";

const DEFAULT_CTA_BOX_IMAGE_URL =
  "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp";

const OswUnderline = () => (
  <svg
    className="rs-osw-svg"
    viewBox="0 0 153 4"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M70.96 0C72.83 0 74.68 0 76.5 0C78.32 0 80.17 0 82.04 0C122.4 0 146.16 2.67 153 4C135.26 2.5 114.19 1.5 82.04 1.5C80.18 1.5 78.34 1.51 76.5 1.52C74.66 1.51 72.82 1.5 70.96 1.5C38.81 1.5 17.74 2.5 0 4C6.84 2.67 30.6 0 70.96 0Z" />
  </svg>
);

const HERO_JUMP_LINKS = [
  { label: "Amazon research", targetId: "amazon-research" },
  { label: "Black Friday and Q4", targetId: "black-friday-and-q4" },
  { label: "Methodology", targetId: "methodology" },
];

const HERO_STATS = [
  { value: "$100M+", label: "annual client revenue managed" },
  { value: "66", label: "Amazon ad accounts in the benchmarks" },
  { value: "11", label: "Amazon marketplaces" },
  { value: "Since 2018", label: "growing brands on Amazon" },
];

const PPC_STUDIES = [
  {
    id: "day-of-week",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0365fa3bec822b5513cce2_best-day-to-sell-on-amazon.webp",
    tag: "24 brands",
    title: "Which day of the week sells best on Amazon? Data from 24 brands",
    summary:
      "Share of weekly Amazon sales by day across 24 brands: Sunday 15.4%, Friday 13.4%.",
    to: "#",
  },
  {
    id: "top-of-search-vs-product",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af64c9b6436bdff2b970ad3_6af64c519ca263a5314c9e28_amazon-top-of-search-placement-benchmarks.webp",
    tag: "66 ad accounts",
    title:
      "Amazon Top of Search vs product pages: placement benchmarks from 66 ad accounts",
    summary:
      "Conversion rate, ACoS and CPC by ad placement across 66 ad accounts.",
    to: "#",
  },
  {
    id: "long-tail-keywords",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af80943994d262a71f61acb_6af8092d8f711d0fd86cd754_long-tail-keywords-amazon-data.webp",
    tag: "58 ad accounts",
    title:
      "Do long tail keywords convert better on Amazon? Search term data from 58 ad accounts",
    summary:
      "Conversion rate, ACoS and CPC by search term length across 58 ad accounts.",
    to: "#",
  },
  {
    id: "broad-vs-phrase-exact",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af39485632022e11c1719e5_6af3948389d437810da6e186_amazon-match-types-broad-phrase-exact-data.webp",
    tag: "66 ad accounts",
    title: "Broad vs phrase vs exact match",
    summary:
      "Phrase match ran a 28.6% median ACoS, against 41.7% for exact and 40.0% for broad.",
    to: "#",
  },
  {
    id: "auto-vs-manual",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af3948eae65139e9ef861da_6af3948c59b2476aa50e51ff_amazon-auto-vs-manual-campaigns-data.webp",
    tag: "55 ad accounts",
    title: "Auto vs manual campaigns",
    summary:
      "Product targeting converted 12.9% of clicks and auto 5.5%, yet auto beat manual keywords on ACoS in 59% of accounts.",
    to: "#",
  },
  {
    id: "sp-vs-sb-vs-sd",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aeb9c6f27498684f19e3f85_6aeb9c6e0d82cd2c3d2ec8f2_sponsored-products-vs-sponsored-brands-vs-sponsored-display.webp",
    tag: "66 ad accounts",
    title: "Sponsored Products vs Sponsored Brands vs Sponsored Display",
    summary:
      "Sponsored Products took 80% of ad spend in the median account, and 57% of Sponsored Brands sales were new-to-brand.",
    to: "#",
  },
  {
    id: "keywords-per-ad-group",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1971c01b2b3834ca45_6a7d987df3b7d05ab6dfa006_How%2520Many%2520Keywords%2520Does%2520Amazon%2520Allow%2520In%2520An%2520Ad%2520Campaign.webp",
    tag: "66 ad accounts",
    title: "How many keywords does Amazon allow per ad group?",
    summary:
      "The median keyword ad group ran 2 active keywords, and 84% had 5 or fewer active keywords.",
    to: "#",
  },
  {
    id: "searches-that-sell",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae12187fbb835067c8b951c_amazon-keyword-research-v3.webp",
    tag: "58 ad accounts",
    title: "Which Amazon searches actually sell",
    summary:
      "86% of converting searches in the median account had 20 or more clicks and 2 or more orders.",
    to: "#",
  },
  {
    id: "where-budgets-leak",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae121926d06f07d34d2a97a_reduce-amazon-acos-v3.webp",
    tag: "65 ad accounts",
    title: "Where Amazon ad budgets leak",
    summary:
      "The median account spent 4.8% of its budget on search terms with 30 or more clicks and no sale.",
    to: "#",
  },
  {
    id: "ppc-mistakes-established",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adc831a6e2eedb06b264426_6adc8274871d4c256da69c49_amazon-ppc-mistakes-established-brands.webp",
    tag: "66 ad accounts",
    title: "Amazon PPC Mistakes We See in Established Brands",
    summary:
      "How top-of-search modifiers, campaign overlap and legacy bids show up in established accounts.",
    to: "#",
  },
  {
    id: "campaign-structure-acos",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b19b992399ffcecc812_6a7c567836f98ef75c671fad_Amazon%2520PPC%2520Campaign%2520Architecture_%2520The%25201-1-1-1%2520Method.webp",
    tag: "66 ad accounts",
    title: "How campaign structure changes ACoS",
    summary:
      "In the median account, the best quarter of campaigns ran at 24% ACoS or lower and the worst quarter at 66% or higher.",
    to: "#",
  },
  {
    id: "clicks-before-sale",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1ab992399ffcecc82e_6a7f0f94dcbc13d326d95b0f_The%2520Amazon%2520flywheel_%2520How%2520PPC%2520and%2520organic%2520rank%2520compound.webp",
    tag: "65 ad accounts",
    title: "How many clicks a search term needs before it sells",
    summary:
      "37% of terms with 10 to 19 clicks had no sale yet, against only 9% of terms with 30 to 49 clicks.",
    to: "#",
  },
  {
    id: "when-to-negate",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae121878fb2f6bf536252f7_amazon-negative-keywords-v3.webp",
    tag: "65 ad accounts",
    title: "When to negate a search term",
    summary:
      "The median account needed about 13 clicks per sale, so a term at roughly twice that with no order is a candidate.",
    to: "#",
  },
  {
    id: "long-tail-convert-better",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae1218a10f440fcc499ed84_find-competitor-keywords-amazon-v3.webp",
    tag: "58 ad accounts",
    title: "Do long tail searches convert better?",
    summary:
      "2-word and 5+ word search terms converted at about the same rate, around 8%.",
    to: "#",
  },
  {
    id: "conversion-rate-by-category",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adefdd7c24d785a9d612a16_6adefd23cbe229030ce9f3f0_amazon-conversion-rate-cover.webp",
    tag: "66 ad accounts",
    title: "Amazon conversion rate by category",
    summary:
      "The median account converted 8.05% of ad clicks, with supplements and grocery near 15% and home and furniture near 2%.",
    to: "#",
  },
];

const BLACK_FRIDAY_Q4_CARDS = [
  {
    id: "january-post-holiday-drop",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd1a6ed18ed9686b5e75f_6afdd1a521e29807fbaad7b9_amazon-sales-january-post-holiday-data.webp",
    tag: "Sales data",
    title: "Amazon sales in January: how big is the post holiday drop?",
    summary:
      "The median brand sold 25% less per day in January than in December, and 0.99x a normal early-November day.",
    to: "#",
  },
  {
    id: "seasonality-best-worst-months",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd194f9075c68acb72cea_6afdd1938381adfb3264638b_amazon-seasonality-best-months-to-sell.webp",
    tag: "Sales data",
    title: "Amazon seasonality: the best and worst months to sell",
    summary:
      "The median brand sold 1.19x its average month in December and 0.81x in February, and Q4 made about 31% of the year.",
    to: "#",
  },
  {
    id: "black-friday-sales-what-sold",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aebc44f37759af8ece8ecb0_amazon-black-friday-sales-data-sage-v2.webp",
    tag: "Sales data",
    title: "Amazon Black Friday sales: what our brands sold in 2025",
    summary:
      "Black Friday reached 2.15x normal daily sales for the median account in 2025, and Cyber Monday 2.05x.",
    to: "#",
  },
  {
    id: "prime-big-deal-vs-black-friday",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6acc176bb1d55e5793004e17_6acc1723e26dfa0f337b8781_prime-big-deal-days-vs-black-friday-budget.webp",
    tag: "Q4 playbook",
    title:
      "Prime Big Deal Days vs Black Friday: How We Split Q4 Amazon Budget",
    summary:
      "We fund October at 20 to 25% of our Q4 ad budget and save 75 to 80% when an account is not at risk of stocking out.",
    to: "#",
  },
  {
    id: "is-20-percent-off-worth-it",
    topImageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad5c21758eb5e32a21f5126_6ad5c1f738735ed4f3dfd4a0_amazon-black-friday-20-percent-off.webp",
    tag: "Margin math",
    title: "Is 20% off worth it for Amazon Black Friday deals?",
    summary:
      "Run the per-product margin math first: holiday peak fees add roughly $0.32 per unit on top of Amazon's minimum discount rules.",
    to: "#",
  },
  {
    id: "how-amazon-coupons-work",
    topImageUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae1218a877a29d82ab25d88_how-do-amazon-coupons-work-v3.webp",
    tag: "50+ accounts",
    title: "How Amazon coupons work: fees, rules and budget math",
    summary:
      "The $5 + 2.5% fee, eligibility rules and the budget math we use before turning coupons on.",
    to: "#",
  },
];

const CASE_STUDIES_AND_DATA = [
  {
    id: "0-to-1m-beauty",
    badge: "Case study",
    title: "From $0 to $1M on Amazon: launching a DTC beauty brand",
    summary:
      "The catalog setup, launch sequence and PPC strategy behind the first $1M.",
    to: "#",
  },
  {
    id: "4m-pet-brand",
    badge: "Case study",
    title: "The ad strategy behind a $4M-a-year pet brand",
    summary:
      "Real TACoS, ACoS and search term numbers from a pet account doing $4M+ a year on Amazon.",
    to: "#",
  },
  {
    id: "seller-statistics-2026",
    badge: "Market data",
    title: "Amazon seller statistics 2026",
    summary:
      "60+ data points on marketplace size, active sellers, FBA fees, ad costs and real profit margins.",
    to: "#",
  },
  {
    id: "fba-fees-2026",
    badge: "Market data",
    title: "Amazon FBA fees 2026: what changed",
    summary:
      "Per-unit increases run from about $0.08 to $0.51 depending on size tier and price.",
    to: "#",
  },
];

const METHODOLOGY_ITEMS = [
  {
    svgKey: "realAccounts",
    title: "Real accounts",
    description:
      "From Amazon Ads and Seller Central data from the brands we manage in the US, UK, EU, Canada and Australia.",
  },
  {
    svgKey: "anonymized",
    title: "Anonymized",
    description:
      "We report medians and ranges across accounts. No client names, and nothing that identifies a brand.",
  },
  {
    svgKey: "dated",
    title: "Dated",
    description:
      "Every study shows the period the data covers, so you always know how fresh the numbers are.",
  },
  {
    svgKey: "freeToCite",
    title: "Free to cite",
    description:
      "Quote any number in your own article or deck. All we ask is a link back to the study.",
  },
];

const DATA_QA_CARDS = [
  {
    question: "What is a good ACoS on Amazon in 2026?",
    answer:
      "In September 2026, the median ACoS across the 66 Amazon ad accounts we manage was 34.2%, and 25.0% pooled across all US spend. A good ACoS depends on your margin: it should sit below your break-even ACoS.",
    sourceLabel: "Olifant Digital Amazon Advertising Benchmarks 2026",
    sourceTo: "/blog/amazon-ads-benchmarks",
  },
  {
    question: "What is the average conversion rate for Amazon ads?",
    answer:
      "The median account converted 8.05% of ad clicks in September 2026. Supplements converted at 12.0%, grocery and beverage at 11.8%, home and furniture at 2.0%.",
    sourceLabel: "Olifant Digital Amazon Advertising Benchmarks 2026",
    sourceTo: "/blog/amazon-ads-benchmarks",
  },
  {
    question: "What is the average CPC on Amazon?",
    answer:
      "$1.13 median CPC in the US accounts we manage, with a 0.66% median click-through rate (September 2026).",
    sourceLabel: "Olifant Digital Amazon Advertising Benchmarks 2026",
    sourceTo: "/blog/amazon-ads-benchmarks",
  },
  {
    question: "Does top of search convert better than product pages?",
    answer:
      "Yes. Top of search converted at 13.1% with a 26% ACoS; product pages at 5.5% with a 39% ACoS.",
    sourceLabel: "Top of search vs product pages",
    sourceTo: "/blog/amazon-top-of-search-vs-product-pages",
  },
  {
    question: "How many clicks before you negate an Amazon search term?",
    answer:
      "The median account needed about 13 clicks per sale, so a term at roughly twice that with no order is a candidate to negate.",
    sourceLabel: "When to negate a search term",
    sourceTo: "/blog/amazon-negative-keywords",
  },
  {
    question: "How much do Amazon sales rise on Black Friday?",
    answer:
      "In 2025, Black Friday reached 2.15x normal daily sales for the median account we manage, and Cyber Monday 2.05x.",
    sourceLabel: "Amazon Black Friday sales: what our brands sold in 2025",
    sourceTo: "/blog/amazon-black-friday-sales-what-brands-sold-2025",
  },
];

const CardTopImage = ({ src, alt }) => {
  if (!src) {
    return (
      <div className="rs-card-img-slot" aria-hidden="true">
        <span className="rs-card-img-placeholder">IMAGE SLOT</span>
      </div>
    );
  }

  return (
    <div className="rs-card-img-wrap">
      <img src={src} alt={alt} className="rs-card-img" />
    </div>
  );
};

const MethodologySvg = ({ svgKey, customSvgs = {} }) => {
  if (customSvgs[svgKey]) {
    return (
      <span className="rs-method-svg" aria-hidden="true">
        {customSvgs[svgKey]}
      </span>
    );
  }

  return (
    <span
      className="rs-method-svg"
      data-svg-key={svgKey}
      aria-hidden="true"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    </span>
  );
};

const Research = ({
  ppcStudiesData = PPC_STUDIES,
  blackFridayCardsData = BLACK_FRIDAY_Q4_CARDS,
  customSvgs = {},
  ctaBoxImageUrl = DEFAULT_CTA_BOX_IMAGE_URL,
}) => {
  const handleJump = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="rs-page">
      {/* Top Gold Research Hero (#FFD046) */}
      <header className="rs-hero">
        <div className="rs-hero-inner">
          <p className="rs-hero-eyebrow">OLIFANT DIGITAL RESEARCH</p>
          <h1 className="rs-hero-title">
            Amazon advertising
            <br />
            benchmarks <span className="rs-title-accent">and research</span>
          </h1>
          <p className="rs-hero-subtitle">
            Home of the Olifant Digital Amazon Advertising Benchmarks, plus our
            studies on PPC, sales data and Q4. Built from the accounts we run
            every day, anonymized so no client can be identified.
          </p>
          <p className="rs-hero-meta">
            Last updated November 2026 · Research led by Alex Stoykov, Founder
            and CEO
          </p>

          <div className="rs-hero-stats">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="rs-stat-box">
                <strong className="rs-stat-value">{stat.value}</strong>
                <span className="rs-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="rs-hero-jump-btns">
            {HERO_JUMP_LINKS.map((btn) => (
              <button
                key={btn.targetId}
                type="button"
                className="rs-jump-btn"
                onClick={() => handleJump(btn.targetId)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="rs-sawtooth rs-sawtooth--gold-to-ivory"
          aria-hidden="true"
        />
      </header>

      {/* FLAGSHIP STUDY (#FFFEF9) */}
      <section className="rs-band rs-band--ivory">
        <div className="rs-container">
          <p className="rs-eyebrow">FLAGSHIP STUDY</p>
          <h2 className="rs-heading">Where your Amazon ads stand</h2>
          <p className="rs-lead">
            Compare your ACoS, CPC and conversion rate with the accounts we
            manage.
          </p>

          <div className="rs-flagship-frame">
            <article className="rs-card-surface rs-flagship-card">
              <div className="rs-flagship-badges">
                <span className="rs-tag-pill rs-tag-pill--warm">
                  Benchmarks
                </span>
                <span className="rs-tag-pill">
                  66 ad accounts · 11 marketplaces · Sep 2026
                </span>
              </div>

              <h3 className="rs-flagship-title">
                Amazon advertising benchmarks 2026
              </h3>
              <p className="rs-flagship-desc">
                CTR, conversion rate, CPC and ACoS, broken down by region, match
                type and placement.
              </p>

              <div className="rs-kpi-strip">
                <div className="rs-kpi-cell">
                  <strong>34.2%</strong>
                  <span>median ACoS</span>
                </div>
                <div className="rs-kpi-cell">
                  <strong>8.05%</strong>
                  <span>median conversion rate</span>
                </div>
                <div className="rs-kpi-cell">
                  <strong>2.02X</strong>
                  <span>top of search vs product page conversion</span>
                </div>
              </div>

              <Link to="#" className="rs-cta-link">
                <span className="rs-cta-link-row">
                  Read the benchmarks <span aria-hidden="true">→</span>
                </span>
                <OswUnderline />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <div
        className="rs-sawtooth rs-sawtooth--ivory-to-sand"
        aria-hidden="true"
      />

      {/* AMAZON PPC STUDIES + BLACK FRIDAY AND Q4 (#FEF5DA) */}
      <section className="rs-band rs-band--sand">
        <div className="rs-container">
          <div id="amazon-research">
            <p className="rs-eyebrow">AMAZON PPC STUDIES</p>
            <h2 className="rs-heading">What the Amazon ad data says</h2>
            <p className="rs-lead">
              Each study answers one question every brand owner asks, with the
              numbers from our managed accounts.
            </p>

            <div className="rs-grid-3">
              {ppcStudiesData.map((study) => (
                <article
                  key={study.id}
                  className="rs-card-surface rs-study-card"
                >
                  <CardTopImage src={study.topImageUrl} alt={study.title} />
                  <div className="rs-study-body">
                    <span className="rs-tag-pill rs-tag-pill--warm">
                      {study.tag}
                    </span>
                    <h3>{study.title}</h3>
                    <p>{study.summary}</p>
                    <Link to={study.to} className="rs-cta-link">
                      <span className="rs-cta-link-row">
                        Read the study <span aria-hidden="true">→</span>
                      </span>
                      <OswUnderline />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div id="black-friday-and-q4" className="rs-sub-section">
            <p className="rs-eyebrow">BLACK FRIDAY AND Q4</p>
            <h2 className="rs-heading">Deals, ad costs and peak season</h2>
            <p className="rs-lead">
              What changes on Amazon in Q4 and how we plan for it.
            </p>

            <div className="rs-grid-3">
              {blackFridayCardsData.map((item) => (
                <article
                  key={item.id}
                  className="rs-card-surface rs-study-card"
                >
                  <CardTopImage src={item.topImageUrl} alt={item.title} />
                  <div className="rs-study-body">
                    <span className="rs-tag-pill rs-tag-pill--warm">
                      {item.tag}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <Link to={item.to} className="rs-cta-link">
                      <span className="rs-cta-link-row">
                        Read the study <span aria-hidden="true">→</span>
                      </span>
                      <OswUnderline />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div
        className="rs-sawtooth rs-sawtooth--sand-to-ivory"
        aria-hidden="true"
      />

      {/* REAL ACCOUNTS, REAL NUMBERS (#FFFEF9) */}
      <section className="rs-band rs-band--ivory">
        <div className="rs-container">
          <div className="rs-section-header-row">
            <div>
              <p className="rs-eyebrow">REAL ACCOUNTS, REAL NUMBERS</p>
              <h2 className="rs-heading rs-heading--compact">
                Case studies and market data
              </h2>
            </div>
            <Link to="/case-studies" className="rs-cta-link">
              <span className="rs-cta-link-row">
                See all client results <span aria-hidden="true">→</span>
              </span>
              <OswUnderline />
            </Link>
          </div>

          <div className="rs-grid-2">
            {CASE_STUDIES_AND_DATA.map((item) => (
              <article
                key={item.id}
                className="rs-card-surface rs-case-card"
              >
                <span className="rs-tag-pill rs-tag-pill--warm">
                  {item.badge}
                </span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <Link to={item.to} className="rs-cta-link">
                  <span className="rs-cta-link-row">
                    Read the study <span aria-hidden="true">→</span>
                  </span>
                  <OswUnderline />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div
        className="rs-sawtooth rs-sawtooth--ivory-to-sand-last"
        aria-hidden="true"
      />

      {/* METHODOLOGY + FAQ (#FEF5DA) */}
      <section className="rs-band rs-band--sand">
        <div className="rs-container">
          <div id="methodology">
            <p className="rs-eyebrow">METHODOLOGY</p>
            <h2 className="rs-heading">How we build the numbers</h2>

            <div className="rs-grid-4">
              {METHODOLOGY_ITEMS.map((m) => (
                <article
                  key={m.svgKey}
                  className="rs-card-surface rs-method-card"
                >
                  <MethodologySvg
                    svgKey={m.svgKey}
                    customSvgs={customSvgs}
                  />
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                </article>
              ))}
            </div>

            <div className="rs-citation-frame">
              <div className="rs-card-surface rs-citation-box">
                <span className="rs-citation-badge">22</span>
                <p>
                  Writing about Amazon? Use our numbers with a link to the study
                  page. For a specific data cut, email{" "}
                  <a href="mailto:alex@olifantdigital.com">
                    alex@olifantdigital.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="rs-sub-section">
            <p className="rs-eyebrow">FAQ</p>
            <h2 className="rs-heading">Quick answers from our data</h2>

            <div className="rs-grid-2">
              {DATA_QA_CARDS.map((qa) => (
                <article
                  key={qa.question}
                  className="rs-card-surface rs-qa-card"
                >
                  <h3>{qa.question}</h3>
                  <p>{qa.answer}</p>
                  <div className="rs-qa-source">
                    <span>Source: </span>
                    <Link to={qa.sourceTo}>{qa.sourceLabel}</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA (#0F0B08) */}
      <div
        className="rs-sawtooth rs-sawtooth--sand-to-dark"
        aria-hidden="true"
      />
      <section className="rs-dark-cta">
        <div className="rs-dark-cta-inner">
          {ctaBoxImageUrl && (
            <div className="rs-dark-box-wrap">
              <img
                src={ctaBoxImageUrl}
                alt="Olifant marketing plan box"
                className="rs-dark-box-img"
              />
            </div>
          )}

          <h2 className="rs-dark-title">
            Want these numbers for your own account?
          </h2>
          <p className="rs-dark-desc">
            Answer 5 quick questions and get your free marketing plan in 24
            hours: what is wrong, what to fix first and the results you can
            expect.
          </p>

          <Link to="/resources/free-marketing-plan" className="rs-dark-btn">
            Get your free marketing plan
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Research;