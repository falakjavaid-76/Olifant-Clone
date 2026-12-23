import React from "react";
import { Link } from "react-router-dom";
import "./services.css";

/* small reusable arrow icon used in every "Learn more" link */
const Arrow = () => (
  <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
  </svg>
);

/* ---------------- DATA (rendered with .map below) ---------------- */
const CARDS = [
  {"href": "/amazon-services/account-management", "title": "Amazon Account Management", "text": "PPC, listings and A+ Content, promotions, inventory planning and Seller Central cases, coordinated around your revenue and profit goals.", "mod": "is-top is-wide", "pill": "Most chosen"},
  {"href": "/amazon-services/account-management", "title": "Amazon Account Audit", "text": "A free review of your ads, listings, catalog and product economics, with a prioritized action plan.", "mod": "is-audit", "pill": "Free"},
  {"href": "/amazon-advertising/ppc", "title": "Amazon PPC", "text": "Sponsored Products, Sponsored Brands and Sponsored Display managed by a dedicated PPC specialist around your product economics and agreed goals."},
  {"href": "/amazon-advertising/dsp", "title": "Amazon DSP", "text": "Display and video campaigns using Amazon audiences for prospecting and retargeting, selected and reviewed by your specialist around your agreed goals."},
  {"href": "/amazon-services/listing-optimization", "title": "Amazon Listing Optimization", "text": "Keyword research, copy, images and A+ Content to help shoppers understand your products and improve listing performance."},
  {"href": "/amazon-services/seo", "title": "Amazon SEO", "text": "Keyword research, listing optimization and coordinated PPC, guided by organic visibility, conversion and product-level performance."},
  {"href": "/amazon-services/brand-management", "title": "Amazon Brand Management", "text": "Brand Store, A+ Content, catalog consistency and support for documented catalog, authenticity and intellectual-property issues."},
  {"href": "/amazon-services/product-launch", "title": "Amazon Product Launch", "text": "Product readiness, listings, creative, inventory planning and launch PPC, with priorities set around your goals and available stock."},
];

const RESULTS = [
  {"href": "#", "tag": "Amazon", "value": "+$688,406", "text": "Yearly Amazon profit added for an 8-figure accessories brand", "cta": "Ekster case study"},
  {"href": "#", "tag": "Amazon", "value": "+$305,771", "text": "Monthly Amazon revenue added for a golf brand that reached #1 in its category", "cta": "Wedge Guys case study"},
  {"href": "#", "tag": "Amazon", "value": "$192,814", "text": "Monthly Amazon revenue for a chamoy dip brand, from a $20K start", "cta": "CHILEMOY case study"},
];

const LOGOS = [
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg", "alt": "Wedge Guys", "href": "/case-studies/wedge-guys", "label": "Wedge Guys case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20481a54c01df097280d_coatdefence.svg", "alt": "Coat Defense", "href": "/case-studies/coat-defense-amazon", "label": "Coat Defense case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204730d1aae32ea2fd86_elite-jumps.svg", "alt": "Elite Jumps", "href": "/case-studies/elite-jumps", "label": "Elite Jumps case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204ca9d1ead9c0cd79f7_matchabar.svg", "alt": "Matchabar", "href": "/case-studies/matchabar", "label": "Matchabar case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef2049a0bea80de3ac87ce_hakalife-nutrition.svg", "alt": "HakaLife", "href": "/case-studies/hakalife", "label": "HakaLife case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4ca6b42e12c7a90b33e1_chilemoy.svg", "alt": "Chilemoy", "href": "/case-studies/chilemoy", "label": "Chilemoy case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20497c73e9b6f499b402_image%2010007%20(Traced).svg", "alt": "Wildride"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20485429b3a2df1eab96_cocsolis-organic.svg", "alt": "Cocosolis"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20499691c5a2fb1d5f12_freshtrends.svg", "alt": "FreshTrends"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfcefd48cb36486d1_the-magic-scent.svg", "alt": "The Magic Scent"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4cabaa97a9f303d8f709_lyfefuel.svg", "alt": "LyfeFuel"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfddc2a87ecb362ae_Precise%20Logo.svg", "alt": "Precise"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce52021e4c41acb3d7_fmp-logo-car-guys.png", "alt": "Car Guys"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ced9e7d5954cfd36c5_fmp-logo-alpine-hearing-protection.svg", "alt": "Alpine Hearing Protection"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb4b_fmp-logo-beauty-by-earth.svg", "alt": "Beauty by Earth"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce47995bc4e749280c_fmp-logo-dreamfarm.svg", "alt": "Dreamfarm"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb6c_fmp-logo-bullstrap.svg", "alt": "Bullstrap", "href": "/case-studies/bullstrap", "label": "Bullstrap case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb81_fmp-logo-ekster.svg", "alt": "Ekster", "href": "/case-studies/ekster", "label": "Ekster case study"},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add2e7307eeb71686b8c8e7_Logo.png", "alt": "Eleva Nutrition", "href": "/case-studies/eleva-nutrition-amazon", "label": "Eleva Nutrition case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e67_fmp-logo-parker-baby.svg", "alt": "Parker Baby", "href": "/case-studies/parker-baby", "label": "Parker Baby case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e7e_fmp-logo-onsen-secret.svg", "alt": "Onsen Secret", "href": "/case-studies/onsen-secret", "label": "Onsen Secret case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb9055c5_fmp-logo-balanced-tiger.svg", "alt": "Balanced Tiger", "href": "/case-studies/balanced-tiger", "label": "Balanced Tiger case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf988ad2640841142d_fmp-logo-rainbow-chalk.svg", "alt": "Rainbow Chalk", "href": "/case-studies/rainbow-chalk", "label": "Rainbow Chalk case study"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb905618_fmp-logo-benchfoods.svg", "alt": "BenchFoods"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d052021e4c41acb4b7_fmp-logo-bare-botanics.svg", "alt": "Bare Botanics"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d02793aa7a509ba937_fmp-logo-cyclingdeal.svg", "alt": "Cyclingdeal"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d1b591d03330b98c35_fmp-logo-ultrahuman.svg", "alt": "Ultrahuman"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d148f2f4531abbe788_fmp-logo-inito.svg", "alt": "Inito"},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg", "alt": "AYO", "href": "/case-studies/ayo", "label": "AYO case study"},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a46616a1fe931955050fa4f_better%20%26%20better.svg", "alt": "Better & Better", "href": "/case-studies/better-better", "label": "Better & Better case study"},
];

const FAQ = [
  {"q": "Which service should we start with?", "a": "If you need your whole Amazon channel managed, full service brings PPC, listings, catalog and account priorities into your plan. If you only need ads, start with Amazon PPC management. Smaller or pre-launch brands start with consulting. Your free marketing plan recommends the scope around your products, resources and goals."},
  {"q": "How much do your services cost?", "a": "You can work with us in three ways: consulting, Amazon PPC management or full service. Amazon PPC management and full service start from $2,000/month, depending on your account and its complexity. You get your options and prices together with your free marketing plan."},
  {"q": "What is the difference between Amazon PPC management and full service?", "a": "Amazon PPC management covers Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP, run by a dedicated PPC specialist against your goal: revenue, ACoS or profit. Full service adds a dedicated team of Amazon experts for strategy, listings and A+ Content, promotions, inventory planning and Seller Central cases. Both start from $2,000/month, depending on your account and its complexity."},
  {"q": "Do you lock us into a long contract?", "a": "No. Contracts are month to month. For management engagements, if performance does not improve in 60 days, we refund our management fees. Performance is measured against the goal we agree in your plan, revenue or profit."},
  {"q": "How fast will we see results?", "a": "Timing depends on your starting point, competition, stock and the work agreed in your plan. We set priorities and review progress against your revenue or profit goal. Ongoing management includes weekly reporting or updates; there is no fixed date promised for sales, ranking or conversion improvements."},
  {"q": "Who will manage our account?", "a": "Specialists with 7+ years of experience lead the work. PPC management gives you a dedicated PPC specialist; full service adds an account manager and specialists for the work in your plan. Consulting gives your team expert guidance. Your specialists own strategy, decisions and execution."},
  {"q": "Do you work with new brands?", "a": "Yes. Pre-launch and smaller brands start with consulting, where our specialists help with account strategy, listings, launch PPC and inventory planning. We assess product readiness, demand, stock and your resources before recommending PPC management, full service or a launch plan."},
  {"q": "Do you work with brands outside the US?", "a": "Yes. We manage Amazon accounts in the US, Canada, the UK, Germany and Australia. Most of our clients focus on the US, and we build your plan around the market you choose."},
  {"q": "What is Olifant AI?", "a": "Olifant AI supports your specialists’ analysis of Seller Central advertising and sales data, including Sponsored Products, Sponsored Brands, Sponsored Display, search terms, placements, budgets, TACoS and organic versus ad sales. Specialists review the findings and own strategy, decisions and execution. Olifant AI does not analyze DSP or Vendor Central. Daily review applies to ongoing management; consulting scope is agreed separately."},
];

function Services() {
  return (
    /* ROOT WRAPPER: .cs = theme tokens · .olt-sv = services scope */
    <div className="cs olt-sv cs-services">
      {/* ===== HERO — title, intro, buttons (#FFFEF9) ===== */}
      <section className="olt-sv-hero">
        <div className="olt-sv-in">
          <p className="olt-sv-eb">Services</p>
          <h1>Full-service Amazon agency services, from PPC to account management</h1>
          <p className="olt-sv-sub">
            Olifant Digital is a full-service Amazon agency with a
            {" "}
            <Link to="/resources/research" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>research-driven</Link>
            {" "}
            approach to growing revenue and profit. Experienced specialists plan and manage your Amazon PPC, listings, catalog and account priorities around each product’s margins, organic rankings and stock.
          </p>
          <div className="olt-sv-ctas">
            <Link className="olt-sv-btn" to="/resources/free-marketing-plan">Get your free marketing plan</Link>
            <Link className="olt-sv-btn2" to="/pricing">See pricing</Link>
          </div>
          <p className="olt-sv-note">
            Consulting, Amazon PPC management or full service. PPC and full service from $2,000/month. Month to month, no lock-in.
          </p>
        </div>
      </section>
      {/* ===== AMAZON SERVICES — service cards (#FEF5DA) ===== */}
      <section className="olt-sv-grp is-cream" id="amazon">
        <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
        <div className="olt-sv-in">
          <div className="olt-sv-gh">
            <div>
              <span className="olt-sv-tag">Amazon</span>
              <h2>Amazon services</h2>
              <p>
                Everything your Amazon channel needs, run by dedicated Amazon specialists and measured on profit.
              </p>
            </div>
          </div>
          <div className="olt-sv-grid is-odd">
            {CARDS.map((c) => (
              <Link className={"olt-sv-card" + (c.mod ? " " + c.mod : "")} to={c.href} key={c.href}>
                {c.pill && <span className="olt-sv-pill">{c.pill}</span>}
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="olt-sv-more">
                  Learn more{" "}
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* ===== RESULTS — proof cards, client logos, quote ===== */}
      <section className="olt-sv-proof">
        <div className="olt-zz zz-FEF5DA" aria-hidden="true"></div>
        <div className="olt-sv-in">
          <h2 className="olt-sv-ph">Results from brands we work with</h2>
          <div className="olt-sv-res">
            {RESULTS.map((r) => (
              <Link className="olt-sv-r" to={r.href} key={r.href}>
                <span className="olt-sv-rt">{r.tag}</span>
                <b>{r.value}</b>
                <p>{r.text}</p>
                <span className="olt-sv-more">
                  {r.cta}{" "}
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
          <div className="olw">
            <div className="olw-h">Brands that grow with us</div>
            <div className="olw-g">
              {LOGOS.map((l) =>
                l.href ? (
                  <Link className="olw-i" to={l.href} aria-label={l.label} key={l.alt}>
                    <img src={l.src} alt={l.alt} loading="lazy" />
                  </Link>
                ) : (
                  <span className="olw-i" key={l.alt}>
                    <img src={l.src} alt={l.alt} loading="lazy" />
                  </span>
                )
              )}
            </div>
          </div>
          <figure className="olt-sv-q">
            <blockquote>
              “They have a full team, and everyone knows their role and responsibility. They&apos;re active in the latest technology and look to streamline their operations as well as our own.”
            </blockquote>
            <figcaption>
              <img className="olt-sv-qa" alt="Brian Dalton, Founder at Wedge Guys" height={56} loading="lazy" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp" width={56} />
              <span className="olt-sv-qt">
                <span>
                  <b>Brian Dalton</b>
                  , Founder at Wedge Guys
                </span>
                <Link to="/case-studies/wedge-guys">Read the case study</Link>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      {/* ===== HOW WE WORK — four steps + guarantee ===== */}
      <section className="olt-sv-how">
        <div className="olt-zz zz-FEF5DA" aria-hidden="true"></div>
        <div className="olt-sv-in">
          <h2>How we work with you</h2>
          <p>From the first form to daily optimization, in four steps.</p>
          <div className="olt-sv-steps">
            <div className="olt-sv-step">
              <h3>Free marketing plan</h3>
              <p>Get your free marketing plan in 24 hours, with the priorities, scope and cost.</p>
            </div>
            <div className="olt-sv-step">
              <h3>3 pricing options</h3>
              <p>
                Consulting, Amazon PPC management or full service, sized to your account. Month to month, no lock-in.
              </p>
            </div>
            <div className="olt-sv-step">
              <h3>Fix the foundation</h3>
              <p>
                We prioritize the tracking, catalog, listing and account issues that affect your plan, while keeping what already works.
              </p>
            </div>
            <div className="olt-sv-step">
              <h3>Run and reallocate</h3>
              <p>
                For ongoing management, your specialists review Seller Central advertising and sales data daily with Olifant AI supporting analysis. Specialists own every decision and change.
              </p>
            </div>
          </div>
          <p className="olt-sv-guar">
            For management engagements, if performance does not improve in 60 days, we refund our management fees. Performance is measured against the goal we agree in your plan, revenue or profit.
          </p>
        </div>
      </section>
      {/* ===== WHO WE WORK WITH — fit / consulting-first ===== */}
      <section className="olt-sv-fit">
        <div className="olt-sv-in">
          <h2>Who we work with</h2>
          <p className="olt-sv-fitsub">
            We assess your products, resources and goals before recommending consulting, PPC management or full service.
          </p>
          <div className="olt-sv-fitg">
            <div className="olt-sv-fitc is-yes">
              <h3>Ready for ongoing management</h3>
              <ul>
                <li>Brands already selling on Amazon</li>
                <li>Products with proven demand and good reviews</li>
                <li>Teams that want growth measured on revenue and profit</li>
                <li>Brands that want to dominate the US or the market they choose</li>
              </ul>
            </div>
            <div className="olt-sv-fitc is-no">
              <h3>Consulting first</h3>
              <ul>
                <li>Brands validating demand or preparing their first Amazon launch</li>
                <li>Brands working through product, review or listing issues before scaling</li>
              </ul>
            </div>
          </div>
          <p className="olt-sv-fitnote">Smaller or pre-launch brands start with consulting.</p>
        </div>
      </section>
      {/* ===== FAQ — frequently asked questions ===== */}
      <section className="olt-sv-faq">
        <div className="olt-sv-in">
          <h2>Frequently asked questions</h2>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      {/* ===== CTA — final call to action ===== */}
      <section className="olt-sv-cta">
        <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
        <div className="olt-sv-in">
          <h2>Find the right plan for your Amazon goals</h2>
          <p>Get your free marketing plan in 24 hours, with the priorities, scope and cost.</p>
          <Link className="olt-sv-btn" to="/resources/free-marketing-plan">Get your free marketing plan</Link>
          <p className="olt-sv-note">PPC and full service from $2,000/month. Month to month, no lock-in.</p>
        </div>
      </section>
    </div>
  );
}

export default Services;