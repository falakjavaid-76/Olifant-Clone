import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./compare.css";

const DEFAULT_OLIFANT_LOGO_URL =
  "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a13220a2557c56b75e8774_Full-Logo.svg";

const HERO_STATS = [
  {
    value: "$100M",
    label: "annual Amazon client revenue managed",
  },
  {
    value: "50",
    label: "Amazon accounts",
  },
  {
    value: "98%",
    label: "client retention",
  },
  {
    value: "$2,000",
    label: "starting fee per month, on a month-to-month contract",
  },
];

const AGENCY_COMPARISONS = [
  {
    id: "acadia",
    partnerName: "Acadia",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbe8d991cb8906af498_cmp-logo-acadia.png",
    description: "Amazon specialists or a multi retailer media agency?",
    to: "#",
  },
  {
    id: "adbadger",
    partnerName: "Ad Badger",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbeaab2041522d24d77_cmp-logo-amz-pathfinder.png",
    description: "Amazon PPC specialist or full account management?",
    to: "#",
  },
  {
    id: "bellavix",
    partnerName: "BellaVix",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbef3e1062310aac900_cmp-logo-bellavix.png",
    description: "Amazon services, team and pricing compared",
    to: "#",
  },
  {
    id: "canopy",
    partnerName: "Canopy",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbf5431c4714af09668_cmp-logo-canopy-management.png",
    description: "A Canopy Management alternative compared",
    to: "#",
  },
  {
    id: "channelkey",
    partnerName: "ChannelKey",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbfa4306aa11d3c60ad_cmp-logo-channel-key.png",
    description: "Amazon first agency or omnichannel partner?",
    to: "#",
  },
  {
    id: "ideoclick",
    partnerName: "IdeoClick",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbf496f5019a407cd15_cmp-logo-incrementum-digital.png",
    description: "Services, team and terms side by side",
    to: "#",
  },
  {
    id: "kaspien-uk",
    partnerName: "LAB 916",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc0748039b1c6872705_cmp-logo-lezzat.png",
    description: "Which UK Amazon agency fits a brand ready to scale?",
    to: "#",
  },
  {
    id: "my-amazon-guy",
    partnerName: "My Amazon Guy",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc0cbbb7620729c15d6_cmp-logo-my-amazon-guy.png",
    description: "Which fits your Amazon brand?",
    to: "#",
  },
  {
    id: "nuanced",
    partnerName: "Nuanced",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc27f378424346f1907_cmp-logo-nuanced-media.png",
    description: "Which agency fits your Amazon growth stage?",
    to: "#",
  },
  {
    id: "quartile",
    partnerName: "Quartile",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc29a9f37af5532b984_cmp-logo-quartile.png",
    description: "Which Amazon advertising partner fits your brand's size?",
    to: "#",
  },
  {
    id: "seller-labs",
    partnerName: "Seller Labs",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc3de6b8ba402c83488_cmp-logo-salesduo.png",
    description: "Seller Central growth or Vendor Central support?",
    to: "#",
  },
  {
    id: "sitruna",
    partnerName: "Sitruna",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc342a9c8115fa74a5c_cmp-logo-sitruna.png",
    description: "Choosing a London Amazon agency for UK growth",
    to: "#",
  },
  {
    id: "tinuiti",
    partnerName: "Tinuiti",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc3de6b8ba402c8360d_cmp-logo-tinuiti.png",
    description: "Amazon specialist or enterprise media agency?",
    to: "#",
  },
  {
    id: "trivium",
    partnerName: "Trivium",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc437728afcfbe790d6_cmp-logo-trivium-group.png",
    description: "Which is better for CPG and supplement brands on Amazon?",
    to: "#",
  },
];

const ALTERNATIVE_LISTS = [
  {
    id: "canopy-alt",
    partnerName: "Canopy",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecbf5431c4714af09668_cmp-logo-canopy-management.png",
    description: "7 Amazon agencies compared on fees, contracts and client results",
    to: "#",
  },
  {
    id: "mag-alt",
    partnerName: "My Amazon Guy",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc0cbbb7620729c15d6_cmp-logo-my-amazon-guy.png",
    description: "7 Amazon agencies compared on pricing, terms and case studies",
    to: "#",
  },
  {
    id: "seller-labs-alt",
    partnerName: "Seller Labs",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc3de6b8ba402c83488_cmp-logo-salesduo.png",
    description: "7 Amazon agencies compared on fee model, terms and case studies",
    to: "#",
  },
  {
    id: "tinuiti-alt",
    partnerName: "Tinuiti",
    partnerLogoUrl:
      "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6afaecc3de6b8ba402c8360d_cmp-logo-tinuiti.png",
    description: "7 Amazon agencies compared on fees, terms and Amazon results",
    to: "#",
  },
];

const METHOD_CARDS = [
  {
    title: "Facts from the agency's own site",
    description:
      "Details about other agencies come from their public websites and review profiles. Each page shows the month it was checked.",
  },
  {
    title: "Their numbers stay their claims",
    description:
      "Figures an agency publishes about itself are shown as its own claim, with the source named.",
  },
  {
    title: "Corrections welcome",
    description:
      "Spot something out of date? Email alex@olifantdigital.com and the team corrects it.",
  },
];

const FAQ_ITEMS = [
  {
    question: "What is Olifant Digital?",
    answer:
      "Olifant Digital is a full-service Amazon agency, in business since 2018 and headquartered in New York. It is an Amazon Ads Partner that provides Amazon PPC management, Amazon DSP management and full Amazon account management.",
  },
  {
    question: "How much does Olifant Digital cost?",
    answer:
      "Amazon PPC management and full-service management start from $2,000 per month. The exact scope and fee are agreed before signing, and contracts are month to month.",
  },
  {
    question: "Does Olifant Digital offer a guarantee?",
    answer:
      "Yes. If performance does not improve in 60 days, Olifant Digital refunds its management fee.",
  },
  {
    question: "Where do the facts about other agencies come from?",
    answer:
      "From each agency's public website and review profiles. Every comparison shows the month it was checked, and numbers an agency publishes about itself are shown as its own claim.",
  },
];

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

const ArrowIcon = () => (
  <svg
    className="cmp-card-arrow"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3.333 8h9.334M8.667 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CompanyLogo = ({ src, alt, className = "" }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span className={`cmp-logo-placeholder ${className}`} title={alt}>
        {alt}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`cmp-logo-img ${className}`}
      onError={() => setFailed(true)}
    />
  );
};

const Compare = ({
  olifantLogoUrl = DEFAULT_OLIFANT_LOGO_URL,
  comparisonsData = AGENCY_COMPARISONS,
  alternativesData = ALTERNATIVE_LISTS,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="cmp-page cs-page">
      {/* Hero Section (#FFD046) */}
      <header className="cmp-hero">
        <div className="cmp-hero-inner">
          <h1 className="cmp-hero-title">
            Compare Olifant Digital With
            <br />
            other Amazon Agencies
          </h1>
          <p className="cmp-hero-subtitle">
            Olifant Digital is a full-service Amazon agency. Each comparison puts
            its services, pricing, contract terms and published results next to
            one other agency, using facts from that agency&apos;s own website.
          </p>

          <div className="cmp-stats-grid">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="cmp-double-frame cmp-stat-frame">
                <div className="cmp-double-frame-inner cmp-stat-box">
                  <strong className="cmp-stat-value">{stat.value}</strong>
                  <span className="cmp-stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 14 Comparisons Grid (#FFFEF9) */}
      <section className="cmp-band cmp-band--ivory">
        <div className="cmp-zz-top is-gold" aria-hidden="true" />
        <div className="cmp-container">
          <p className="cmp-eyebrow">14 COMPARISONS</p>
          <h2 className="cmp-heading">
            Olifant Digital vs other Amazon agencies
          </h2>
          <p className="cmp-lead">
            Pick the agency you are weighing up. Every page covers which brands
            each agency fits, what it costs, how the team is set up and what
            clients say.
          </p>

          <div className="cmp-grid-3">
            {comparisonsData.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="cmp-card-anchor"
              >
                <div className="cmp-double-frame">
                  <article className="cmp-double-frame-inner cmp-split-card">
                    <div className="cmp-card-top">
                      <div className="cmp-vs-header">
                        <div className="cmp-logo-slot cmp-logo-slot--left">
                          <CompanyLogo
                            src={olifantLogoUrl}
                            alt="Olifant Digital"
                            className="cmp-logo-img--vs"
                          />
                        </div>

                        <span className="cmp-vs-pill">VS</span>

                        <div className="cmp-logo-slot cmp-logo-slot--right">
                          <CompanyLogo
                            src={item.partnerLogoUrl}
                            alt={item.partnerName}
                            className="cmp-logo-img--vs"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="cmp-card-bottom">
                      <p className="cmp-vs-desc">{item.description}</p>

                      <span className="cmp-card-link">
                        <span className="cmp-card-link-row">
                          <span>Read the comparison</span>
                          <ArrowIcon />
                        </span>
                        <OswUnderline />
                      </span>
                    </div>
                  </article>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Alternatives Section (#FFFEF9 with split #FEF5DA / #FFFFFF cards) */}
      <section className="cmp-band cmp-band--ivory">
        <div className="cmp-zz-top is-ivory" aria-hidden="true" />
        <div className="cmp-container">
          <p className="cmp-eyebrow">ALTERNATIVES</p>
          <h2 className="cmp-heading">
            Alternatives to other Amazon agencies
          </h2>
          <p className="cmp-lead">
            Each list puts one agency next to the alternatives to it, Olifant
            Digital included, with facts from every agency&apos;s own website.
          </p>

          <div className="cmp-grid-3">
            {alternativesData.map((alt) => (
              <Link
                key={alt.id}
                to={alt.to}
                className="cmp-card-anchor"
              >
                <div className="cmp-double-frame">
                  <article className="cmp-double-frame-inner cmp-split-card">
                    <div className="cmp-card-top">
                      <div className="cmp-alt-top">
                        <div className="cmp-logo-slot cmp-logo-slot--alt">
                          <CompanyLogo
                            src={alt.partnerLogoUrl}
                            alt={alt.partnerName}
                            className="cmp-logo-img--alt"
                          />
                        </div>
                        <span className="cmp-alt-badge">ALTERNATIVES</span>
                      </div>
                    </div>

                    <div className="cmp-card-bottom">
                      <p className="cmp-alt-desc">{alt.description}</p>

                      <span className="cmp-card-link">
                        <span className="cmp-card-link-row">
                          <span>See the alternatives</span>
                          <ArrowIcon />
                        </span>
                        <OswUnderline />
                      </span>
                    </div>
                  </article>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Method Section (#FEF5DA with #FFFFFF cards) */}
      <section className="cmp-band cmp-band--cream">
        <div className="cmp-zz-top is-ivory" aria-hidden="true" />
        <div className="cmp-container">
          <p className="cmp-eyebrow">METHOD</p>
          <h2 className="cmp-heading">How the comparisons are made</h2>

          <div className="cmp-grid-3">
            {METHOD_CARDS.map((card) => (
              <div key={card.title} className="cmp-double-frame">
                <article className="cmp-double-frame-inner cmp-method-card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (#FFFEF9) */}
      <section className="cmp-band cmp-band--ivory">
        <div className="cmp-zz-top" aria-hidden="true" />
        <div className="cmp-container">
          <p className="cmp-eyebrow">FAQ</p>
          <h2 className="cmp-heading">Questions about Olifant Digital</h2>

          <div className="cmp-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question} className="cmp-faq-item">
                  <button
                    type="button"
                    className="cmp-faq-trigger"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="cmp-faq-q">{item.question}</span>
                    <span className="cmp-faq-circle" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <p className="cmp-faq-answer">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Dark CTA Section (#0F0B08) */}
      <section className="cmp-dark-cta">
        <div className="cmp-zz-top is-ivory" aria-hidden="true" />
        <div className="cmp-dark-cta-inner">
          <h2 className="cmp-dark-title">
            See what Olifant Digital would
            <br />
            do with your Amazon account
          </h2>
          <p className="cmp-dark-desc">
            Answer 5 quick questions and get a free marketing plan in 24 hours:
            what the team would do and what it costs.
          </p>
          <Link to="/resources/free-marketing-plan" className="cmp-dark-btn">
            <span>Get a free marketing plan</span>
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Compare;