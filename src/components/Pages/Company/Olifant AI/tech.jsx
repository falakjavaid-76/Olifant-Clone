/* ==========================================================
   tech.jsx  —  Olifant AI / Tech page
   Styles : ./tech.css
   ========================================================== */
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./tech.css";

const LogoBox = ({ logo }) => {
  const img = (
    <img
      src={logo.src}
      alt={logo.alt}
      loading="lazy"
      className="tech_hero_logo-img"
    />
  );

  if (logo.href) {
    return (
      <Link
        to={logo.href}
        className="tech_hero_logo-box is-link"
        aria-label={`${logo.alt} case study`}
      >
        {img}
      </Link>
    );
  }

  return <div className="tech_hero_logo-box">{img}</div>;
};

const LOGOS_ROW_1 = [
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg", alt: "Wedgeguys logo", href: "/case-studies/wedge-guys" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20481a54c01df097280d_coatdefence.svg", alt: "Coat defense logo", href: "/case-studies/coat-defense-amazon" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a687a15037bfcaef47d9f79_elite-jumps.svg", alt: "Elite jumps logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a687a17c77b1fc087baba7f_Union.svg", alt: "Matchabar logo", href: "/case-studies/matchabar" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef2049a0bea80de3ac87ce_hakalife-nutrition.svg", alt: "HakaLife logo", href: "/case-studies/hakalife" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4ca6b42e12c7a90b33e1_chilemoy.svg", alt: "Chilemoy logo", href: "/case-studies/chilemoy" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfddc2a87ecb362ae_Precise%20Logo.svg", alt: "Precise logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce52021e4c41acb3d7_fmp-logo-car-guys.png", alt: "Car Guys Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ced9e7d5954cfd36c5_fmp-logo-alpine-hearing-protection.svg", alt: "Alpine logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb4b_fmp-logo-beauty-by-earth.svg", alt: "Beauty Logo", href: "/case-studies" },
];

const LOGOS_ROW_2 = [
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce47995bc4e749280c_fmp-logo-dreamfarm.svg", alt: "Dreamform Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb6c_fmp-logo-bullstrap.svg", alt: "Bullstrap Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb81_fmp-logo-ekster.svg", alt: "Ekster Logo", href: "/case-studies/ekster" },
  { src: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add2e7307eeb71686b8c8e7_Logo.png", alt: "Eleva Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e67_fmp-logo-parker-baby.svg", alt: "Parker Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e7e_fmp-logo-onsen-secret.svg", alt: "Onsen secret Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb9055c5_fmp-logo-balanced-tiger.svg", alt: "Tiger Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf988ad2640841142d_fmp-logo-rainbow-chalk.svg", alt: "Rainbow Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb905618_fmp-logo-benchfoods.svg", alt: "Benchfoods logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d052021e4c41acb4b7_fmp-logo-bare-botanics.svg", alt: "Bare Logo", href: "/case-studies" },
];

const LOGOS_ROW_3 = [
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d02793aa7a509ba937_fmp-logo-cyclingdeal.svg", alt: "Cyclingdeal Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d1b591d03330b98c35_fmp-logo-ultrahuman.svg", alt: "Ultrahuman Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d148f2f4531abbe788_fmp-logo-inito.svg", alt: "Inito Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg", alt: "Ayo Logo", href: "/case-studies" },
  { src: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a46616a1fe931955050fa4f_better%20%26%20better.svg", alt: "Better & Better Logo", href: "/case-studies" },
];

const OLIFANT_AI = {
  heading: "AI finds the opportunity. Your specialists act on it.",
  subtext: "Every flag gets a decision from a real person the same day.",
  topLayer: {
    label: "Tech",
    description: "Daily account analysis",
    imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
    imageAlt: "Olifant AI block showcase",
  },
  middleLayer: {
    calloutText: "You are here!",
    imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
    imageAlt: "Client position in Olifant AI process",
    arrowSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
  },
  bottomLayer: {
    label: "Talent",
    description: "Performance-driven execution",
    imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
    imageAlt: "Olifant team bridging between client and tech",
  },
  mobileRows: [
    { id: "tech", title: "Tech", subtitle: "Daily account analysis", imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp", highlighted: false },
    { id: "you", title: "You are here", subtitle: "Your brand, your goals and your data", imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp", highlighted: true },
    { id: "talent", title: "Talent", subtitle: "Performance-driven execution", imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp", highlighted: false },
  ],
};

const CASES = [
  { href: "#", image: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb45_6a5a0243d4d2131a7a44839f_ekster.webp", imageAlt: "Ekster Amazon case study", logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a2aa69c175122bd59dbb96b_Vector%20(2).svg", logoAlt: "Ekster Logo", metric: "$688,406", text: "Increase in yearly Amazon profit for 8-figure accessories brand" },
  { href: "#", image: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9370cd2c1e78769d8_6a5a02c0dfe83f9cb372dc85_matcha.webp", imageAlt: "Matchabar Amazon case study", logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68107816559c6b2219d213f5_Client-Logo-1.svg", logoAlt: "MatchaBar Logo", metric: "$114,305", text: "Increase in monthly Amazon revenue for premium matcha brand" },
  { href: "#", image: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769fe_6a5a0359526530197373ea15_wedgeguys.webp", imageAlt: "Wedge Guys Amazon case study", logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5e61dff3969bd4886a99_Group%20339380.svg", logoAlt: "Wedge Guys Logo", metric: "$305,771", text: "Increase in monthly Amazon revenue for golf equipment brand" },
  { href: "#", image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba2cdf08aef5bb5ade52_IMG_4508-Photoroom-854w.webp", imageAlt: "Coat Defense Amazon case study results", logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5def93a9558e96f9d2be_coat-logo%201.svg", logoAlt: "Coat Defense logo", metric: "11.9%", text: "Amazon TACoS for a pet coat care brand, down from 16.4% with 35% less ad spend" },
  { href: "#", image: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb2b_6a5a01ea2baa4f585989add6_chilemoy.webp", imageAlt: "Chilemoy Amazon case study", logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/681078f4fe72bca7aa24e11d_Client-Logo.jpg", logoAlt: "CHILEMOY Logo", metric: "$192,814", text: "Monthly Amazon revenue reached from a $20K start for a chamoy rim dip brand" },
  { href: "#", image: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb96eae70281218eb55_6a5a0255b20d6b01afc46a29_hakallife.webp", imageAlt: "HakaLife Amazon case study", logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f77449746a2fdd7450d870_hakalife.svg", logoAlt: "HakaLife Logo", metric: "$75,216", text: "Increase in monthly Amazon revenue for natural joint health supplement brand" },
];

const FAQ = [
  { q: "Does Olifant AI replace your specialists?", a: "No. Olifant AI surfaces the data and flags wasted spend, budget and scaling decisions. Your specialists review every decision and act on it the same day, and they stay accountable for your revenue and profit." },
  { q: "Do I get access to the dashboard?", a: "Yes. Every brand on Olifant AI gets a live view into their own account, so you and your specialists look at the same numbers." },
  { q: "What does Olifant AI check in my Amazon account?", a: "Your Sponsored Products, Sponsored Brands and Sponsored Display campaigns, search terms, placements and budgets, plus inventory, products and sales on Seller Central. It also tracks TACoS and organic vs ad sales, and checks every decision against your contribution margin target." },
  { q: "Is Olifant AI a bid automation tool?", a: "No. Olifant AI flags wasted spend, budget and scaling decisions against your profit target. A specialist reviews each one and decides the change the same day." },
  { q: "Can I buy Olifant AI on its own?", a: "No. It is part of our Amazon PPC management and full-service management, so a specialist is behind every decision it flags." },
  { q: "Does Olifant AI cover Vendor Central or Amazon DSP?", a: "No. Olifant AI covers Seller Central: PPC for Sponsored Products, Sponsored Brands and Sponsored Display, inventory and sales analytics. Our specialists manage Vendor Central and Amazon DSP accounts directly." },
  { q: "How do I get Olifant AI for my brand?", a: "Olifant AI comes with Amazon PPC management and full-service management. Start with a free marketing plan: we review your Amazon account and show you the scope of work, the team, and the monthly fee before you sign anything. Starting prices are on our ", linkText: "pricing page", linkHref: "/pricing", after: "." },
];

const ReadCaseStudyCurve = () => (
  <svg className="rs-osw-svg" viewBox="0 0 153 4" preserveAspectRatio="none" aria-hidden="true">
    <path d="M70.96 0C72.83 0 74.68 0 76.5 0C78.32 0 80.17 0 82.04 0C122.4 0 146.16 2.67 153 4C135.26 2.5 114.19 1.5 82.04 1.5C80.18 1.5 78.34 1.51 76.5 1.52C74.66 1.51 72.82 1.5 70.96 1.5C38.81 1.5 17.74 2.5 0 4C6.84 2.67 30.6 0 70.96 0Z" />
  </svg>
);

function Tech() {
  const [openIndex, setOpenIndex] = useState(0);
  const { heading, subtext, topLayer, middleLayer, bottomLayer, mobileRows } = OLIFANT_AI;

  const toggleFaq = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="cs cs-tech">
      <main className="main-wrapper">
        {/* ===== HERO ===== */}
        <section className="tech_hero-section">
          <div className="padding-global">
            <div className="container-xl">
              <div className="tech_hero-wrap">
                <h1 className="tech_hero-h1">
                  AI that checks your Amazon account every day. Specialists who turn it into profit.
                </h1>
                <p className="tech_hero-p">
                  Olifant AI checks your Amazon campaigns, inventory and sales daily against your profit target. Your specialists act on it the same day.
                </p>
                <div className="tech_hero_btn-wrap">
                  <Link className="button" to="/resources/free-marketing-plan">
                    <div className="button_cover"></div>
                    <div className="button_text">
                      <div>Get your free marketing plan</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="tech_hero_logos-slider">
            <div className="tech_hero_logos-text">Brands that grow with us</div>
            <div className="tech_hero_logos-wrap is-row-10">
              {LOGOS_ROW_1.map((l) => <LogoBox logo={l} key={l.alt} />)}
            </div>
            <div className="tech_hero_logos-wrap is-row-10 second">
              {LOGOS_ROW_2.map((l) => <LogoBox logo={l} key={l.alt} />)}
            </div>
            <div className="tech_hero_logos-wrap is-row-5 third">
              {LOGOS_ROW_3.map((l) => <LogoBox logo={l} key={l.alt} />)}
            </div>
          </div>
        </section>

        {/* ===== STATS ===== */}
        <section className="tech_stats-section">
          <div className="olt-zz zz-FEF5DA" aria-hidden="true"></div>
          <div className="tech_stats_section-bg pt-arc">
            <div className="padding-global">
              <div className="container-xl">
                <div className="padding-section">
                  <div className="tech_stats-wrap">
                    <h2 className="tech_stats-h2">The Amazon data behind Olifant AI</h2>
                  </div>
                  <div className="tech_stats-grid">
                    <div className="tech_stats_grid-item">
                      <div className="tech_stats-subheading">$100M+</div>
                      <div className="tech_stats-text">ANNUAL CLIENT REVENUE MANAGED</div>
                    </div>
                    <div className="tech_stats_grid-item second">
                      <div className="tech_stats-subheading">21.0%</div>
                      <div className="tech_stats-text">ACoS on $671,757 of US Amazon ad spend, Sep 2026</div>
                    </div>
                    <div className="tech_stats_grid-item">
                      <div className="tech_stats-subheading">50+</div>
                      <div className="tech_stats-text">Amazon accounts checked every day</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== OVERVIEW ===== */}
        <section className="tech_overview-section">
          <div className="olt-zz zz-0F0B08" aria-hidden="true"></div>
          <div className="padding-global pt-arc">
            <div className="container-xl">
              <div className="padding-section is-medium">
                <div className="tech_overview-wrap">
                  <div className="tech_overview-sticky">
                    <div className="tech_overview-left">
                      <h2 className="tech_overview_left-h2">How Olifant AI grows your revenue and profit</h2>
                      <div className="tech_overview_left-text">
                        What it is, how it works, and how it grows revenue and profit for brands selling on Amazon.
                      </div>
                    </div>
                  </div>
                  <div className="tech_overview-right">
                    <div className="tech_overview_right-box">
                      <h3 className="tech_overview_right-h3">What is Olifant AI?</h3>
                      <p className="tech_overview_right-p">
                        Olifant AI is Olifant Digital&apos;s in-house platform for Amazon PPC, inventory and analytics. Our team built it on 7+ years of managing 50+ Amazon accounts.
                      </p>
                    </div>
                    <div className="tech_overview_right-box">
                      <h3 className="tech_overview_right-h3">How does Olifant AI work?</h3>
                      <p className="tech_overview_right-p">
                        Every day, Olifant AI pulls the data from your Amazon account: campaigns, search terms, placements, budgets, inventory, products and sales. It shows what is working, what is wasting budget, which products need restocking and where there is room to scale, all measured against your profit target. Your specialists review every finding and act on it the same day.
                      </p>
                    </div>
                    <div className="tech_overview_right-box no-border">
                      <h3 className="tech_overview_right-h3">Why does Olifant AI matter to your brand?</h3>
                      <p className="tech_overview_right-p">
                        It lets us grow your revenue and profit faster. Budget moves from what is not working to what is, the same day, and every decision is checked against your contribution margin. You also get a live view into your account, so you and your specialists always look at the same numbers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== DAILY CHECKS ===== */}
        <section className="olt olt-checks" aria-labelledby="olt-checks-h">
          <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
          <div className="olt-in">
            <h2 id="olt-checks-h">What Olifant AI checks every day</h2>
            <p className="olt-sub">Every Amazon account, every day.</p>
            <div className="olt-grid">
              <div className="olt-card">
                <div className="olt-num">01</div>
                <h3>Wasted spend</h3>
                <p>Search terms and targets that spend without selling, cut before they add up.</p>
              </div>
              <div className="olt-card">
                <div className="olt-num">02</div>
                <h3>Budgets</h3>
                <p>Campaigns on proven search terms that run out of budget, and campaigns that should get less.</p>
              </div>
              <div className="olt-card">
                <div className="olt-num">03</div>
                <h3>Scaling</h3>
                <p>Products and search terms ready to scale, plus converting search terms you are not targeting yet.</p>
              </div>
              <div className="olt-card">
                <div className="olt-num">04</div>
                <h3>Profit</h3>
                <p>Every decision is measured against your contribution margin target, not ACoS alone.</p>
              </div>
              <div className="olt-card">
                <div className="olt-num">05</div>
                <h3>Analytics</h3>
                <p>ACoS, TACoS, profit and organic vs ad sales for every product in one view, so ads are judged on your whole Amazon business.</p>
              </div>
              <div className="olt-card">
                <div className="olt-num">06</div>
                <h3>Inventory</h3>
                <p>Stock levels for every product, so restocks are planned and ad spend slows before a product runs out.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TECH + TALENT (PlaybookOlifantAi diagram) ===== */}
        <section className="pb-oai" aria-labelledby="pb-oai-heading">
          <div className="pb-oai-inner">
            <header className="pb-oai-header">
              <h2 id="pb-oai-heading" className="pb-oai-heading">{heading}</h2>
              {subtext && <p className="pb-oai-subtext">{subtext}</p>}
            </header>

            <div className="pb-oai-diagram">
              {topLayer && (
                <div className="pb-oai-callout pb-oai-callout--top-left">
                  <div className="pb-oai-callout-head">
                    <span className="pb-oai-callout-title">{topLayer.label}</span>
                    <span className="pb-oai-pointer" aria-hidden="true">
                      <span className="pb-oai-pointer-dot" />
                      <span className="pb-oai-pointer-line" />
                    </span>
                  </div>
                  <p className="pb-oai-callout-desc">{topLayer.description}</p>
                </div>
              )}

              <div className="pb-oai-stack">
                {topLayer && (
                  <div className="pb-oai-layer pb-oai-layer--top">
                    <img src={topLayer.imageSrc} alt={topLayer.imageAlt || topLayer.label} className="pb-oai-layer-img" loading="lazy" />
                  </div>
                )}
                <div className="pb-oai-dotted-span pb-oai-dotted-span--upper" aria-hidden="true">
                  <span className="pb-oai-dotted-col" />
                  <span className="pb-oai-dotted-col" />
                </div>
                {middleLayer && (
                  <div className="pb-oai-layer pb-oai-layer--middle">
                    <img src={middleLayer.imageSrc} alt={middleLayer.imageAlt || middleLayer.calloutText} className="pb-oai-layer-img" loading="lazy" />
                  </div>
                )}
                <div className="pb-oai-dotted-span pb-oai-dotted-span--lower" aria-hidden="true">
                  <span className="pb-oai-dotted-col" />
                  <span className="pb-oai-dotted-col" />
                </div>
                {bottomLayer && (
                  <div className="pb-oai-layer pb-oai-layer--bottom">
                    <img src={bottomLayer.imageSrc} alt={bottomLayer.imageAlt || bottomLayer.label} className="pb-oai-layer-img" loading="lazy" />
                  </div>
                )}
              </div>

              {middleLayer && (
                <div className="pb-oai-you-here">
                  <span className="pb-oai-you-text">{middleLayer.calloutText || "You are here!"}</span>
                  {middleLayer.arrowSrc ? (
                    <img src={middleLayer.arrowSrc} alt="" aria-hidden="true" className="pb-oai-you-arrow-img" loading="lazy" />
                  ) : (
                    <svg className="pb-oai-you-arrow-svg" viewBox="0 0 64 36" fill="none" aria-hidden="true">
                      <path d="M58 6C42 6 24 12 10 25" stroke="#2f8544" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M19 27L9 26L11 16" stroke="#2f8544" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              )}

              {bottomLayer && (
                <div className="pb-oai-callout pb-oai-callout--bottom-left">
                  <div className="pb-oai-callout-head">
                    <span className="pb-oai-callout-title">{bottomLayer.label}</span>
                    <span className="pb-oai-pointer" aria-hidden="true">
                      <span className="pb-oai-pointer-dot" />
                      <span className="pb-oai-pointer-line" />
                    </span>
                  </div>
                  <p className="pb-oai-callout-desc">{bottomLayer.description}</p>
                </div>
              )}
            </div>

            {mobileRows.length > 0 && (
              <div className="pb-oai-mobile">
                {mobileRows.map((row) => (
                  <div key={row.id} className={`pb-oai-mobile-row ${row.highlighted ? "is-highlighted" : ""}`}>
                    <img src={row.imageSrc} alt={row.title} className="pb-oai-mobile-img" loading="lazy" />
                    <div className="pb-oai-mobile-copy">
                      <strong className="pb-oai-mobile-title">{row.title}</strong>
                      <span className="pb-oai-mobile-sub">{row.subtitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ===== CERTIFICATIONS ===== */}
        <section className="section-certification">
          <div className="olt-zz zz-D0E0C9" aria-hidden="true"></div>
          <div className="padding-global pt-arc">
            <div className="container-xl">
              <div className="padding-section">
                <div className="section-heading-new">
                  <h2 className="certification-h2">#1 on Clutch&apos;s Top Amazon Agencies list. Amazon Ads Partner.</h2>
                  <p className="certification-p">
                    Olifant Digital is rated 5.0 on Clutch and ranked #1 on Clutch&apos;s Top Amazon Marketing &amp; Advertising Agencies list, and #1 on Influencer Marketing Hub&apos;s list of the best Amazon marketing agencies.
                  </p>
                  <div className="section_certifications_badges-wrap">
                    <Link className="certification__img-wrapper" to="/about">
                      <img className="badge-img" loading="lazy" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54cfa4d6acf999f460903a_5.webp" alt="Clutch top agency 5.0 rating badge" />
                      <div className="certification_img-content">
                        <div className="certification_img-heading">Clutch</div>
                        <div className="certification_img-desc">#1 Amazon agency</div>
                      </div>
                    </Link>
                    <Link className="certification__img-wrapper" to="/services/amazon-ppc-management">
                      <img className="badge-img" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a7c51f948da17982252542a_amz%20badge_updated%201.webp" loading="lazy" alt="Amazon Ads Partner" />
                      <div className="certification_img-content">
                        <div className="certification_img-heading">Amazon Ads</div>
                        <div className="certification_img-desc">Partner</div>
                      </div>
                    </Link>
                    <Link className="certification__img-wrapper" to="/case-studies">
                      <img className="badge-img" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54cfa55b903a2fa5027155_4.webp" loading="lazy" alt="Influencer Marketing Hub top agency badge" />
                      <div className="certification_img-content">
                        <div className="certification_img-heading">Influencer MH</div>
                        <div className="certification_img-desc">#1 Amazon agency</div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== RESULTS ===== */}
        <section className="section_cases is-yellow olt-amz-cases">
          <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
          <div className="padding-global pt-arc">
            <div className="padding-section case-studies">
              <div className="container-xl results-container">
                <div className="cases">
                  <div className="section-heading">
                    <h2 className="heading-size-lg is-case-study">Results brands get with Olifant AI and our specialists</h2>
                    <p className="text-size-lg text-color-secondary is-cs">
                      We are accountable for revenue and profit on Amazon. Here is what that looks like.
                    </p>
                  </div>
                  <div className="cases_list">
                    {CASES.map((c) => (
                      <div className="cases_item" key={c.href}>
                        <div className="cases-wrap">
                          <div className="cases_image-wrapper">
                            <img className="cases_image" src={c.image} alt={c.imageAlt} loading="lazy" />
                            <Link className="cases_logo-wrapper" to={c.href}>
                              <img className="cases_logo" src={c.logo} alt={c.logoAlt} loading="lazy" />
                            </Link>
                          </div>
                          <div className="cases__content">
                            <div className="cases_content-wrapper">
                              <div className="cases_procent"><div>{c.metric}</div></div>
                              <div className="cases_procent-description"><div className="case_study-p">{c.text}</div></div>
                            </div>
                            <Link className="link rs-osw-link" data-curve-link="true" to={c.href}>
                            <span className="case_link-text">Read case study</span>
                            <ReadCaseStudyCurve />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cases_button-wrapper">
                    <Link className="button_secondary-style" to="/case-studies">
                      <div className="button_secondary_style-text">See all case studies</div>
                      <div className="navigation-overlay-hover-in"></div>
                      <svg className="button_secondary_style-img" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none">
                        <path d="M18.7504 6V15.75C18.7504 15.9489 18.6714 16.1397 18.5307 16.2803C18.3901 16.421 18.1993 16.5 18.0004 16.5C17.8015 16.5 17.6107 16.421 17.4701 16.2803C17.3294 16.1397 17.2504 15.9489 17.2504 15.75V7.81031L6.53104 18.5306C6.39031 18.6714 6.19944 18.7504 6.00042 18.7504C5.80139 18.7504 5.61052 18.6714 5.46979 18.5306C5.32906 18.3899 5.25 18.199 5.25 18C5.25 17.801 5.32906 17.6101 5.46979 17.4694L16.1901 6.75H8.25042C8.0515 6.75 7.86074 6.67098 7.72009 6.53033C7.57943 6.38968 7.50042 6.19891 7.50042 6C7.50042 5.80109 7.57943 5.61032 7.72009 5.46967C7.86074 5.32902 8.0515 5.25 8.25042 5.25H18.0004C18.1993 5.25 18.3901 5.32902 18.5307 5.46967C18.6714 5.61032 18.7504 5.80109 18.7504 6Z" fill="currentColor" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="olt olt-faq" aria-labelledby="olt-faq-h">
          <div className="olt-zz zz-FEF5DA" aria-hidden="true"></div>
          <div className="olt-in">
            <h2 id="olt-faq-h">Frequently asked questions about Olifant AI</h2>
            {FAQ.map((f, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div className={`olt-q ${isOpen ? "is-open" : ""}`} key={f.q}>
                  <button
                    type="button"
                    className="olt-q-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                  >
                    <h3>{f.q}</h3>
                    <span className="olt-pm" aria-hidden="true"></span>
                  </button>
                  {isOpen && (
                    <div className="olt-q-panel">
                      <p>
                        {f.a}
                        {f.linkHref && (<><Link to={f.linkHref}>{f.linkText}</Link>{f.after}</>)}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== CTA STEPS + FULL-BLEED DARK BOTTOM BANNER ===== */}
        <section className="section_cta is-new">
          <div className="olt-zz zz-FEF5DA" aria-hidden="true"></div>
          <div className="padding-global pt-arc">
            <div className="container-xl">
              <div className="cta_wrapper is-new">
                <h2 className="cta_new-h2">How we start working together</h2>
                <p className="cta_new-p">
                  Before you pay us anything, you&apos;ll know what we&apos;d do, which team would run your account, and what it costs.
                </p>
                <div className="cta_new_steps-grid">
                  <div className="cta_new_steps_grid-item">
                    <div className="cta_new_steps-circle">
                      <img className="cta_new_steps_circle-img" loading="lazy" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg" alt="step one" />
                    </div>
                    <h3 className="cta_new_steps-h3">Apply for a marketing plan</h3>
                    <p className="cta_new_steps-p">
                      Fill out a short application: your brand, your goals, and where you&apos;re stuck. We review it and tell you whether we can help.
                    </p>
                  </div>
                  <div className="cta_new_steps_grid-item">
                    <div className="cta_new_steps-circle">
                      <img className="cta_new_steps_circle-img" loading="lazy" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg" alt="step two" />
                    </div>
                    <h3 className="cta_new_steps-h3">Receive your marketing plan</h3>
                    <p className="cta_new_steps-p">
                      We build a plan for your brand: the exact scope of work, the team who&apos;ll run it, and the monthly fee.
                    </p>
                  </div>
                  <div className="cta_new_steps_grid-item">
                    <div className="cta_new_steps-circle">
                      <img className="cta_new_steps_circle-img" loading="lazy" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg" alt="step three" />
                    </div>
                    <h3 className="cta_new_steps-h3">Meet your team and execute</h3>
                    <p className="cta_new_steps-p">
                      Meet the people who&apos;ll run your account day to day before you sign anything. Once aligned, we start with the highest-impact work first.
                    </p>
                  </div>
                </div>

                <div className="cta_inner is-new">
                  <div className="cta_inner-wrapper">
                    <div className="cta_heading">
                      <div className="cta_heading-first-line is-new">
                        <div className="text-align-center is-left">Find out what it takes to scale your brand.</div>
                      </div>
                    </div>
                    <div className="cta_button desktop">
                      <Link className="button" to="/resources/free-marketing-plan">
                        <div className="button_cover"></div>
                        <div className="button_text">
                          <div>Get your free marketing plan</div>
                        </div>
                      </Link>
                    </div>
                    <div className="cta_button mobile">
                      <Link className="button" to="/resources/free-marketing-plan">
                        <div className="button_cover"></div>
                        <div className="button_text">
                          <div>Get Free Marketing Plan</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Tech;