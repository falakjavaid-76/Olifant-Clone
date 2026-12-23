import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./guides.css";

const HERO_JUMP_BUTTONS = [
  { label: "Black Friday and Q4", targetId: "black-friday-q4" },
  { label: "Free tools", targetId: "free-tools" },
  { label: "Templates and checklists", targetId: "templates-and-checklists" },
  { label: "Amazon guides", targetId: "amazon-guides" },
];

const PEAK_SEASON_CARDS = [
  {
    id: "q4-prep-checklist",
    iconKey: "checklist",
    title: "Q4 and Black Friday prep checklist",
    description:
      "Inventory, deals, ads and listings to sort before peak season.",
    to: "#",
  },
  {
    id: "bfcm-amazon-ads",
    iconKey: "megaphone",
    title: "Black Friday and Cyber Monday Amazon ads",
    description:
      "How to set budgets, bids and campaigns for the peak days.",
    to: "#",
  },
  {
    id: "prime-big-deal-vs-bf",
    iconKey: "chart",
    title: "Prime Big Deal Days vs Black Friday",
    description:
      "How to split your Q4 Amazon budget between the two events.",
    to: "#",
  },
  {
    id: "bf-deals-worth-it",
    iconKey: "tag",
    title: "Is 20% off worth it for Black Friday deals?",
    description:
      "Amazon's minimum discount rules and when a deal pays off.",
    to: "#",
  },
];

const CALCULATOR_TOOLS = [
  {
    id: "roas-calc",
    iconKey: "roas",
    badge: "Free · No signup",
    title: "ROAS calculator",
    description:
      "Get your ROAS and ACoS, then the break-even ROAS your margin can afford.",
    to: "/tools/amazon-roas-calculator",
  },
  {
    id: "acos-calc",
    iconKey: "acos",
    badge: "Free · No signup",
    title: "ACoS calculator",
    description:
      "Work out your ACoS from ad spend and ad sales in seconds.",
    to: "/tools/amazon-acos-calculator",
  },
  {
    id: "tacos-calc",
    iconKey: "tacos",
    badge: "Free · No signup",
    title: "TACoS calculator",
    description:
      "Measure ad spend against total sales, ad and organic, not just ad sales.",
    to: "/tools/amazon-tacos-calculator",
  },
  {
    id: "keyword-tool",
    iconKey: "search",
    badge: "Free · No signup",
    title: "Keyword research tool",
    description:
      "Find the Amazon searches worth targeting in your listings and campaigns.",
    to: "/tools/amazon-keyword-research-tool",
  },
];

const TOOL_LIST_LINKS = [
  {
    label: "Amazon seller tools: 69 tools, including the 7 we use",
    to: "#",
  },
  {
    label: "Amazon product launch tools",
    to: "#",
  },
  {
    label: "Amazon AI tools for sellers",
    to: "#",
  },
  {
    label: "Profit and loss software for Amazon sellers",
    to: "#",
  },
];

const TEMPLATE_CHECKLIST_CARDS = [
  {
    id: "product-description-template",
    iconKey: "doc",
    title: "Amazon product description template",
    description:
      "A fill-in structure for descriptions that rank and convert.",
    to: "#",
  },
  {
    id: "seo-audit-template",
    iconKey: "listCheck",
    title: "Amazon SEO audit (+ free template)",
    description:
      "Step-by-step audit with a template to record what you find.",
    to: "#",
  },
  {
    id: "agency-checklist",
    iconKey: "shieldCheck",
    title: "Full-service Amazon agency checklist",
    description:
      "What to ask and check before you hire an agency.",
    to: "#",
  },
  {
    id: "audit-ppc-agency",
    iconKey: "target",
    title: "How to audit your Amazon PPC agency",
    description:
      "What to check in your account, including the weekly change log.",
    to: "#",
  },
  {
    id: "agency-red-flags",
    iconKey: "flag",
    title: "Amazon agency red flags",
    description:
      "9 warning signs you are about to hire the wrong partner.",
    to: "#",
  },
];

const PPC_GUIDES = [
  {
    label: "Amazon PPC guide: how to increase your profit",
    to: "/#",
  },
  {
    label: "Campaign structure: the 1-1-1-1 Scaling Method",
    to: "#",
  },
  {
    label: "How many keywords per ad group and campaign",
    to: "#",
  },
  {
    label: "How long does it take for Amazon PPC to work?",
    to: "#",
  },
  {
    label: "How to lower ACoS without losing sales",
    to: "#",
  },
  {
    label: "What is a good ACoS on Amazon?",
    to: "#",
  },
  {
    label: "How to analyze a search term report",
    to: "#",
  },
  {
    label: "TACoS vs ACoS",
    to: "#",
  },
  {
    label: "Amazon advertising strategy: 22 tips",
    to: "#",
  },
  {
    label: "Amazon negative keywords",
    to: "#",
  },
  {
    label: "Keyword harvesting and negation",
    to: "#",
  },
  {
    label: "Placement modifiers and bid rules",
    to: "#",
  },
  {
    label: "Budget split: branded, non-branded and product targeting",
    to: "#",
  },
  {
    label: "Amazon PPC bidding strategies",
    to: "#",
  },
  {
    label: "What is a default bid?",
    to: "#",
  },
  {
    label: "Sponsored Products vs Sponsored Display",
    to: "#",
  },
  {
    label: "Sponsored Products management today",
    to: "#",
  },
  {
    label: "Sponsored Brands video for new-to-brand sales",
    to: "#",
  },
  {
    label: "New-to-brand strategy without killing margins",
    to: "#",
  },
  {
    label: "PPC incrementality: which ads drive new revenue",
    to: "#",
  },
  {
    label: "The Amazon flywheel: PPC and organic rank",
    to: "#",
  },
  {
    label: "How often should Amazon PPC be optimized?",
    to: "#",
  },
  {
    label: "A/B testing for Amazon PPC",
    to: "#",
  },
  {
    label: "Amazon PPC forecasting",
    to: "#",
  },
  {
    label: "Sponsored Products vs Sponsored Brands vs Sponsored Display",
    to: "#",
  },
  {
    label: "Auto campaign: setup, targeting groups and budget share",
    to: "#",
  },
  {
    label: "Competitor ASIN targeting: when it works",
    to: "#",
  },
  {
    label: "Amazon Marketing Cloud: what brands can learn from the data",
    to: "#",
  },
  {
    label: "How AI is changing Amazon PPC management",
    to: "#",
  },
  {
    label: "Is Amazon PPC worth it? What the data shows",
    to: "#",
  },
  {
    label: "Amazon PPC mistakes we see in accounts that have run ads for years",
    to: "#",
  },
];

const SEO_GUIDES = [
  {
    label: "Amazon listing optimization: step by step",
    to: "#",
  },
  {
    label: "Amazon SEO: the definitive guide",
    to: "#",
  },
  {
    label: "Amazon keyword research in 9 steps",
    to: "#",
  },
  {
    label: "How to find competitor keywords: 10 methods",
    to: "#",
  },
  {
    label: "Amazon backend keywords: 14 tips",
    to: "#",
  },
  {
    label: "Amazon A+ Content guide",
    to: "#",
  },
  {
    label: "How to get reviews on Amazon: 13 compliant ways",
    to: "#",
  },
  {
    label: "The 75-character title limit: what to do now",
    to: "#",
  },
  {
    label: "Optimize titles without keyword stuffing",
    to: "#",
  },
  {
    label: "Amazon organic ranking: how to rank #1",
    to: "#",
  },
  {
    label: "How the Amazon A10 algorithm works",
    to: "#",
  },
  {
    label: "How to calculate Amazon conversion rate",
    to: "#",
  },
  {
    label: "How to design a storefront that converts",
    to: "#",
  },
  {
    label: "A+ Content for DTC brands",
    to: "#",
  },
  {
    label: "Using AI for listing optimization",
    to: "#",
  },
];

const ACCOUNT_HEALTH_GUIDES = [
  {
    label: "Amazon account management: the complete guide",
    to: "#",
  },
  {
    label: "Amazon FBA fees 2026: what changed",
    to: "#",
  },
  {
    label: "How to open a case with Amazon",
    to: "#",
  },
  {
    label: "Account suspended? Steps before you appeal",
    to: "#",
  },
  {
    label: "What to do when your listing gets hijacked",
    to: "#",
  },
  {
    label: "How to fix suppressed and merged listings",
    to: "#",
  },
  {
    label: "FBA reimbursements: claim lost inventory",
    to: "#",
  },
  {
    label: "How to avoid stockouts",
    to: "#",
  },
];

const SALES_PROMO_GUIDES = [
  {
    label: "Raise your price without losing sales",
    to: "#",
  },
  {
    label: "Rank drop after a stockout: how to get it back",
    to: "#",
  },
  {
    label: "How Amazon coupons work",
    to: "#",
  },
  {
    label: "Subscribe and Save for brands",
    to: "#",
  },
  {
    label: "Brand Tailored Promotions for retargeting",
    to: "#",
  },
  {
    label: "Drive external traffic to Amazon",
    to: "#",
  },
  {
    label: "Increase average order value on Amazon",
    to: "#",
  },
  {
    label: "Amazon conversion rate: 23 ways to improve it",
    to: "#",
  },
  {
    label: "Amazon positioning: build a brand that drives profit",
    to: "#",
  },
];

const CATEGORY_GUIDES = [
  {
    label: "How to sell supplements on Amazon",
    to: "#",
  },
  {
    label: "How to sell food and beverage on Amazon",
    to: "#",
  },
  {
    label: "Amazon strategy for beauty and skincare brands",
    to: "#",
  },
  {
    label: "Amazon advertising for pet products",
    to: "#",
  },
  {
    label: "How to scale a fashion brand on Amazon",
    to: "#",
  },
  {
    label: "How to scale a home and kitchen brand on Amazon",
    to: "#",
  },
];

const HIRING_AGENCY_GUIDES = [
  {
    label: "Amazon agency pricing: what management costs",
    to: "#",
  },
  {
    label: "Amazon agency vs freelancer",
    to: "#",
  },
  {
    label: "When to fire your Amazon PPC agency",
    to: "#",
  },
  {
    label: "In-house Amazon team vs agency",
    to: "#",
  },
  {
    label: "Managing Amazon yourself vs hiring an agency",
    to: "#",
  },
  {
    label: "A complete guide to hiring an Amazon PPC agency",
    to: "#",
  },
  {
    label: "Amazon PPC experts: what they do and how to choose one",
    to: "#",
  },
  {
    label: "What PPC reports 7 and 8-figure brands should demand",
    to: "#",
  },
  {
    label: "What is an Amazon PPC agency and why brands need one",
    to: "#",
  },
  {
    label: "What is an Amazon PPC agency? (Complete overview)",
    to: "#",
  },
];

/**
 * Placeholder SVG slot for every card.
 * Replace `renderCustomSvg(iconKey)` or pass `customSvgs` prop with your own SVGs.
 */
const CardSvgIcon = ({ iconKey, customSvgs = {} }) => {
  if (customSvgs[iconKey]) {
    return (
      <span className="gt-svg-slot" aria-hidden="true">
        {customSvgs[iconKey]}
      </span>
    );
  }

  return (
    <span
      className={`gt-svg-slot gt-svg-slot--${iconKey || "default"}`}
      data-svg-key={iconKey}
      aria-hidden="true"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </svg>
    </span>
  );
};

const GuideCategoryCard = ({
  iconKey,
  title,
  subtitle,
  items,
  totalCount,
  defaultExpanded = false,
  customSvgs,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const visibleItems = expanded ? items : items.slice(0, 8);
  const canToggle = items.length > 8;

  return (
    <div className="gt-double-frame">
      <article className="gt-double-frame-inner gt-guide-card">
        <div className="gt-guide-card-head">
          <CardSvgIcon iconKey={iconKey} customSvgs={customSvgs} />
          <div>
            <h3 className="gt-guide-card-title">{title}</h3>
            <p className="gt-guide-card-sub">{subtitle}</p>
          </div>
        </div>

        <ul className="gt-guide-links-list">
          {visibleItems.map((guide) => (
            <li key={guide.to + guide.label} className="gt-guide-link-row">
              <Link to={guide.to} className="gt-guide-link">
                <span>{guide.label}</span>
                <span className="gt-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}

          {canToggle && (
            <li className="gt-guide-link-row">
              <button
                type="button"
                className="gt-toggle-more-btn"
                onClick={() => setExpanded((prev) => !prev)}
              >
                <span>
                  {expanded
                    ? "Show fewer"
                    : `Show all ${totalCount || items.length} guides`}
                </span>
                <span className="gt-toggle-circle" aria-hidden="true">
                  {expanded ? "−" : "+"}
                </span>
              </button>
            </li>
          )}
        </ul>
      </article>
    </div>
  );
};

const Guides = ({ customSvgs = {}, ctaBoxImageUrl = "" }) => {
  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="gt-page">
      {/* Top Gold Hero */}
      <header className="gt-hero">
        <div className="gt-hero-inner">
          <p className="gt-hero-eyebrow">GUIDES AND TEMPLATES</p>
          <h1 className="gt-hero-title">
            Free Amazon seller guides,
            <br />
            templates <span className="gt-highlight-word">and tools</span>
          </h1>
          <p className="gt-hero-subtitle">
            The playbooks, checklists and calculators our specialists use every
            day on the Amazon accounts we manage. Free to use, no signup.
          </p>

          <div className="gt-hero-pills">
            {HERO_JUMP_BUTTONS.map((btn) => (
              <button
                key={btn.targetId}
                type="button"
                className="gt-hero-pill-btn"
                onClick={() => handleScrollToSection(btn.targetId)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="gt-sawtooth gt-sawtooth--gold-to-cream"
          aria-hidden="true"
        />
      </header>

      {/* Section 1: Black Friday and Q4 (Cream) */}
      <section id="black-friday-q4" className="gt-band gt-band--cream">
        <div className="gt-container">
          <p className="gt-eyebrow">BLACK FRIDAY AND Q4</p>
          <h2 className="gt-heading">Get ready for peak season</h2>

          <div className="gt-grid-2">
            {PEAK_SEASON_CARDS.map((card) => (
              <div key={card.id} className="gt-double-frame">
                <Link to={card.to} className="gt-double-frame-inner gt-horiz-card">
                  <CardSvgIcon iconKey={card.iconKey} customSvgs={customSvgs} />
                  <div className="gt-horiz-card-content">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <span className="gt-horiz-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="gt-sawtooth gt-sawtooth--cream-to-light"
        aria-hidden="true"
      />

      {/* Section 2: Free Tools (Light) */}
      <section id="free-tools" className="gt-band gt-band--light">
        <div className="gt-container">
          <p className="gt-eyebrow">FREE TOOLS</p>
          <h2 className="gt-heading">Calculators for your ad numbers</h2>

          <div className="gt-grid-4">
            {CALCULATOR_TOOLS.map((tool) => (
              <div key={tool.id} className="gt-double-frame">
                <article className="gt-double-frame-inner gt-tool-card">
                  <div className="gt-tool-top">
                    <CardSvgIcon iconKey={tool.iconKey} customSvgs={customSvgs} />
                    <span className="gt-free-pill">{tool.badge}</span>
                  </div>

                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>

                  <Link to={tool.to} className="gt-open-tool-link">
                    Open the tool <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </div>
            ))}
          </div>

          {/* Tool Lists Card */}
          <div className="gt-double-frame gt-tool-lists-frame">
            <article className="gt-double-frame-inner gt-tool-lists-box">
              <div className="gt-tool-lists-head">
                <CardSvgIcon iconKey="toolLists" customSvgs={customSvgs} />
                <div>
                  <h3>Tool lists</h3>
                  <p>Roundups of the software Amazon sellers use</p>
                </div>
              </div>

              <div className="gt-tool-lists-grid">
                {TOOL_LIST_LINKS.map((item) => (
                  <Link key={item.to} to={item.to} className="gt-tool-list-item">
                    <span>{item.label}</span>
                    <span className="gt-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <div
        className="gt-sawtooth gt-sawtooth--light-to-cream"
        aria-hidden="true"
      />

      {/* Section 3: Templates and Checklists (Cream) */}
      <section
        id="templates-and-checklists"
        className="gt-band gt-band--cream"
      >
        <div className="gt-container">
          <p className="gt-eyebrow">TEMPLATES AND CHECKLISTS</p>
          <h2 className="gt-heading">Copy what we use with clients</h2>

          <div className="gt-grid-2">
            {TEMPLATE_CHECKLIST_CARDS.map((card) => (
              <div key={card.id} className="gt-double-frame">
                <Link to={card.to} className="gt-double-frame-inner gt-horiz-card">
                  <CardSvgIcon iconKey={card.iconKey} customSvgs={customSvgs} />
                  <div className="gt-horiz-card-content">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <span className="gt-horiz-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        className="gt-sawtooth gt-sawtooth--cream-to-light"
        aria-hidden="true"
      />

      {/* Section 4: Amazon Guides (Light) */}
      <section id="amazon-guides" className="gt-band gt-band--light">
        <div className="gt-container">
          <p className="gt-eyebrow">AMAZON GUIDES</p>
          <h2 className="gt-heading">Step-by-step Amazon guides</h2>
          <p className="gt-lead">
            Written by the people running the accounts. Looking for benchmarks
            and data? See our{" "}
            <Link to="/resources/research" className="gt-inline-link">
              research
            </Link>
            .
          </p>

          <div className="gt-grid-2 gt-guides-grid">
            <GuideCategoryCard
              iconKey="ppc"
              title="Amazon PPC"
              subtitle="Campaigns, bids, keywords and ACoS"
              items={PPC_GUIDES}
              totalCount={31}
              customSvgs={customSvgs}
            />

            <GuideCategoryCard
              iconKey="seo"
              title="Listings and Amazon SEO"
              subtitle="Rank higher and convert more of your traffic"
              items={SEO_GUIDES}
              totalCount={15}
              customSvgs={customSvgs}
            />

            <GuideCategoryCard
              iconKey="accountHealth"
              title="Account health and operations"
              subtitle="Keep the account safe, in stock and profitable"
              items={ACCOUNT_HEALTH_GUIDES}
              totalCount={17}
              customSvgs={customSvgs}
            />

            <GuideCategoryCard
              iconKey="salesPromo"
              title="Sales and promotions"
              subtitle="Grow revenue without giving away margin"
              items={SALES_PROMO_GUIDES}
              totalCount={9}
              customSvgs={customSvgs}
            />

            <GuideCategoryCard
              iconKey="categoryGuides"
              title="Guides by category"
              subtitle="What changes for your type of product"
              items={CATEGORY_GUIDES}
              totalCount={6}
              customSvgs={customSvgs}
            />

            <GuideCategoryCard
              iconKey="hiringAgency"
              title="Hiring an Amazon agency"
              subtitle="Choose, check and manage a partner"
              items={HIRING_AGENCY_GUIDES}
              totalCount={10}
              customSvgs={customSvgs}
            />
          </div>
        </div>
      </section>

      {/* Bottom Dark CTA Section */}
      <div
        className="gt-sawtooth gt-sawtooth--light-to-dark"
        aria-hidden="true"
      />
      <section className="gt-dark-cta">
        <div className="gt-dark-cta-inner">
          {ctaBoxImageUrl && (
            <div className="gt-dark-box-wrap">
              <img
                src={ctaBoxImageUrl}
                alt="Olifant marketing plan box"
                className="gt-dark-box-img"
              />
            </div>
          )}

          <h2 className="gt-dark-title">Rather have us do it for you?</h2>
          <p className="gt-dark-desc">
            Answer 5 quick questions and get your free marketing plan in 24
            hours: what is wrong, what to fix first and the results you can
            expect.
          </p>

          <Link to="/resources/free-marketing-plan" className="gt-dark-btn">
            Get your free marketing plan
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Guides;