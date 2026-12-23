import React from "react";
import { Link } from "react-router-dom";
import "./pricing.css";

/* ---------------- DATA (rendered with .map below) ---------------- */
const LOGOS = [
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg", "alt": "Wedge Guys"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20481a54c01df097280d_coatdefence.svg", "alt": "Coat Defense"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204730d1aae32ea2fd86_elite-jumps.svg", "alt": "Elite Jumps"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204ca9d1ead9c0cd79f7_matchabar.svg", "alt": "Matchabar"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef2049a0bea80de3ac87ce_hakalife-nutrition.svg", "alt": "HakaLife"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4ca6b42e12c7a90b33e1_chilemoy.svg", "alt": "Chilemoy"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20497c73e9b6f499b402_image%2010007%20(Traced).svg", "alt": "Wildride"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20485429b3a2df1eab96_cocsolis-organic.svg", "alt": "Cocosolis"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20499691c5a2fb1d5f12_freshtrends.svg", "alt": "FreshTrends"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfcefd48cb36486d1_the-magic-scent.svg", "alt": "The Magic Scent"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4cabaa97a9f303d8f709_lyfefuel.svg", "alt": "LyfeFuel"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfddc2a87ecb362ae_Precise%20Logo.svg", "alt": "Precise"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce52021e4c41acb3d7_fmp-logo-car-guys.png", "alt": "Car Guys", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ced9e7d5954cfd36c5_fmp-logo-alpine-hearing-protection.svg", "alt": "Alpine Hearing Protection", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb4b_fmp-logo-beauty-by-earth.svg", "alt": "Beauty by Earth", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce47995bc4e749280c_fmp-logo-dreamfarm.svg", "alt": "Dreamfarm", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb6c_fmp-logo-bullstrap.svg", "alt": "Bullstrap", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb81_fmp-logo-ekster.svg", "alt": "Ekster", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add2e7307eeb71686b8c8e7_Logo.png", "alt": "Eleva Nutrition", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e67_fmp-logo-parker-baby.svg", "alt": "Parker Baby", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e7e_fmp-logo-onsen-secret.svg", "alt": "Onsen Secret", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb9055c5_fmp-logo-balanced-tiger.svg", "alt": "Balanced Tiger", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf988ad2640841142d_fmp-logo-rainbow-chalk.svg", "alt": "Rainbow Chalk", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb905618_fmp-logo-benchfoods.svg", "alt": "BenchFoods", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d052021e4c41acb4b7_fmp-logo-bare-botanics.svg", "alt": "Bare Botanics", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d02793aa7a509ba937_fmp-logo-cyclingdeal.svg", "alt": "Cyclingdeal", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d1b591d03330b98c35_fmp-logo-ultrahuman.svg", "alt": "Ultrahuman", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d148f2f4531abbe788_fmp-logo-inito.svg", "alt": "Inito", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg", "alt": "AYO", "lazy": true},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a46616a1fe931955050fa4f_better%20%26%20better.svg", "alt": "Better & Better", "lazy": true},
];

const FACTORS = [
  {"img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc524c0aee2ff3b922f_pricing-services.webp", "alt": "Illustration of a folder of reports, for the services you choose", "label": "Services", "text": "Ads only, or your whole Amazon account."},
  {"img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc5aba4d489af949972_pricing-speed.webp", "alt": "Illustration of a stopwatch, for how fast you want to grow", "label": "Speed to goal", "text": "Steady growth, or a fast push before your busiest season."},
  {"img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc455d4432af383d546_pricing-catalog.webp", "alt": "Illustration of stacked boxes, for catalog size and marketplaces", "label": "Catalog & markets", "text": "Ten products in the US, or 300 across the US and Europe."},
  {"img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc455d4432af383d531_pricing-budget.webp", "alt": "Illustration of coins, for your monthly ad budget", "label": "Ad budget", "text": "How much you spend sets the workload each week."},
];

const WAYS = [
  {"featured": false, "eyebrow": "01 · Expert guidance", "title": "Consulting", "oc": "Expert answers and a clear plan for your team", "from": "from", "amount": "$250", "unit": "/hour", "desc": "Our Amazon specialists work with your team on whatever you need, with as many sessions as your brand needs.", "items": ["PPC and account strategy", "Product launches", "Inventory and pricing planning", "Listings, A+ Content and conversion"], "bestLabel": "Best for", "best": "pre-launch brands, and brands with their own team that want expert help"},
  {"featured": false, "eyebrow": "02 · Ads only", "title": "Amazon PPC management", "oc": "More revenue and profit from every ad dollar", "from": "from", "amount": "$2,000", "unit": "/month", "desc": "A dedicated PPC specialist runs your Amazon ads across every format, built around your goal: more revenue, a lower ACoS or higher profit.", "items": ["Sponsored Products, Brands, Display and DSP", "A target ACoS for every product, set from its margin", "Daily optimization with Olifant AI", "A weekly report against your goals"], "bestLabel": "Best for", "best": "brands that run the rest in house and want specialists on their ads"},
  {"featured": true, "eyebrow": "03 · Done for you", "title": "Full-service management", "oc": "Our Amazon team growing your whole account", "from": "from", "amount": "$2,000", "unit": "/month", "desc": "A dedicated team of Amazon experts runs your account end to end and works toward your revenue and profit goals.", "items": ["Strategy and PPC across every format", "Listings and A+ Content", "Promotions, inventory and Seller Central cases", "Weekly updates on Slack or email"], "bestLabel": "Best for", "best": "brands that want our Amazon team running growth end to end"},
];

const PILLS = [
  "Month to month",
  "60-day refund on our fees",
  "Weekly reports",
];

const TABLE = {
  "caption": "Compare the 3 options",
  "head": [
    "Consulting",
    "Amazon PPC management",
    "Full-service management"
  ],
  "rows": [
    {
      "label": "What you get",
      "cells": [
        "Expert answers and a clear plan your team can run",
        "More revenue and profit from every ad dollar",
        "Growth across your whole Amazon account, run by our Amazon team"
      ],
      "bold": true
    },
    {
      "label": "Starting price",
      "cells": [
        "from $250/hour",
        "from $2,000/month",
        "from $2,000/month"
      ],
      "bold": false
    },
    {
      "label": "Best for",
      "cells": [
        "Pre-launch brands, and brands with their own team that want expert help",
        "Brands that run the rest in house and want specialists on their ads",
        "Brands that want our Amazon team running growth end to end"
      ],
      "bold": false
    },
    {
      "label": "What we cover",
      "cells": [
        "PPC, account strategy, launches, inventory planning, listings: anything on Amazon",
        "Sponsored Products, Sponsored Brands, Sponsored Display and DSP",
        "Strategy, PPC, listings and A+ Content, promotions, inventory and Seller Central cases"
      ],
      "bold": false
    },
    {
      "label": "Goals we work toward",
      "cells": [
        "The goals you set with our specialists",
        "Your revenue, ACoS or profit goal, with a target ACoS for every product",
        "Your revenue and profit goals for the whole account"
      ],
      "bold": false
    },
    {
      "label": "Who does the work",
      "cells": [
        "Your team, guided by our Amazon specialists",
        "A dedicated PPC specialist, with daily optimization in Olifant AI",
        "A dedicated team of Amazon experts"
      ],
      "bold": false
    },
    {
      "label": "Updates",
      "cells": [
        "In every session",
        "A weekly report against your goals",
        "Weekly updates on Slack or email"
      ],
      "bold": false
    },
    {
      "label": "How you pay",
      "cells": [
        "By the hour, no contract",
        "Monthly fee, no % of ad spend, month to month",
        "Monthly fee, no % of ad spend, month to month"
      ],
      "bold": false
    },
    {
      "label": "Guarantee",
      "cells": [
        "You pay only for the sessions you book",
        "60-day refund on our fees",
        "60-day refund on our fees"
      ],
      "bold": false
    }
  ]
};

const PLAN = [
  {"cls": "l", "title": "Account audit", "text": "Everything you run today, reviewed, with the biggest profit leaks first.", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade7a99786b40539fdcc71e_pricing-audit-v3.webp", "alt": "Illustration of a magnifying glass finding coins leaking from a bucket, for the account audit"},
  {"cls": "r", "title": "Roadmap & goal timeline", "text": "The first 90 days in order of impact, with the targets we commit to.", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc524c0aee2ff3b91ff_pricing-roadmap.webp", "alt": "Illustration of a map with a route to a flag, for the 90-day roadmap"},
  {"cls": "", "title": "Competitor intelligence", "text": "What your top competitors do better, where they fall short and the openings you can win first.", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc4fb68436873ba9e35_pricing-competitors.webp", "alt": "Illustration of binoculars, for competitor intelligence"},
  {"cls": "", "title": "Growth opportunities", "text": "Amazon products, keywords and ad formats to test next, so revenue and profit keep growing.", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc4ff5e818861b9ac1b_pricing-growth.webp", "alt": "Illustration of a watering can growing a plant, for growth opportunities", "imgH": "height:175px"},
  {"cls": "hl", "title": "3 pricing options", "text": "Consulting, PPC management and full service, each priced for your account, so you pick what fits.", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc467bf622c089215f7_pricing-options.webp", "alt": "Illustration of three bills, for the 3 pricing options"},
];

const QUOTES = [
  {"quote": ["\"Working with Olifant Digital has been a game-changer for WedgeGuys. They helped us achieve ", {"hl": "a 391% increase in Amazon sales and a 17% reduction in ACOS"}, ". Their strategic approach to restructuring our ad campaigns and enhancing our product listings allowed us to ", {"hl": "reclaim our organic placements and drive profitability"}, ".\""], "name": "Brian Dalton", "role": "Owner, Wedge Guys", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68ac2a5d8e7f54640cf923aa_image.avif"},
  {"quote": ["\"Olifant Digital ", {"hl": "rebuilt our Amazon channel and turned it into a real revenue and profit driver"}, ". Their team is always one step ahead, proactively monitoring performance and making smart optimizations ", {"hl": "without us having to ask or micromanage"}, ".\""], "name": "Olivier Momma", "role": "Founder & Creative Director, Ekster", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a0209fcd56b7758a881b93d_olivier_momma_ekter_3x.webp"},
  {"quote": ["\"Olifant Digital runs ad operations across all our brands and builds all of our listing content, from titles, bullets, and descriptions to A+, branding, and store design. ", {"hl": "Sales are up, ad spend is controlled"}, ", and our ", {"hl": "conversion rate, ROAS, and organic rankings have all improved"}, ".\""], "name": "Francisco Lobeira", "role": "CEO, CHILEMOY", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a465cd89a12555b7b268810_Chilemoy%20client%20img.webp"},
  {"quote": ["\"Olifant Digital completely changed the way we approach growth. For the first time, ", {"hl": "our Amazon channel feels like a true extension of our brand"}, ", not just another sales channel. We're scaling with confidence, hitting consistent numbers, and ", {"hl": "still protecting margins"}, ". That's game-changing.\""], "name": "Claudio Conte", "role": "Co-Founder & CEO, Bullstrap", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a43f5762f3c85e8e5b42c5f_img%20(3).webp"},
  {"quote": ["\"After trying dozens of different agencies and attempting to manage Amazon internally, ", {"hl": "nothing clicked until we partnered with Olifant Digital"}, ". Their strategy has driven a ", {"hl": "significant increase in sales and conversion rates"}, ".\""], "name": "Jordan Lindstrom", "role": "CEO, Elite Jumps", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a0209b174d1ed0521bbb4b3_jordan_elite_jumps__3x.webp"},
  {"quote": ["\"What has impressed me is their results and communication. Both have ", {"hl": "significantly exceeded my expectations"}, ". They have delivered ", {"hl": "strong, measurable improvements"}, " while maintaining clear, consistent, and proactive communication throughout the engagement.\""], "name": "Josue Vazquez", "role": "CEO, Eleva Nutrition", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e610ef2a4383af639e5b_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition_132.webp"},
  {"quote": ["\"Working with Olifant Digital was a game changer for our Amazon channel. They deeply understood our brand and turned that into ", {"hl": "stronger visibility, better conversions, and consistent sales growth"}, ".\""], "name": "Vladimir Vukicevic", "role": "CEO, Better & Better", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4666ad3ec09e5edf23ca37_b%26b%20client%20img.webp"},
  {"quote": ["“I keep seeing our sales go up every day! We can't wait to break our monthly record! Our sales are improving with a better ROI. Keep up the great work!”"], "name": "Andrew Casey", "role": "Co-Founder & CEO, HakaLife", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e610da84eca692212c3e_andrew_casey_hakalife__3x_132.webp"},
  {"quote": ["“What impressed me the most were the results Olifant delivered and the way they communicate with me and my team. Their team uses Slack to keep everything clear, and the communication is super quick. They not only helped our brand grow, but also helped me understand the “why” behind the success.”"], "name": "Nick Ednie", "role": "Managing Partner, Rainbow Chalk", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32d19b8c8e02f4772f34_img-7.webp"},
];

const FAQ = [
  {"q": "\"How much does Olifant Digital cost?\"", "a": "Consulting starts from $250 per hour. PPC management and full-service management start from $2,000 per month. The exact fee depends on your Amazon services, catalog, markets and ad budget, and your free plan shows it before you sign anything."},
  {"q": "\"How much does Amazon PPC management cost?\"", "a": "From $2,000 per month for a dedicated PPC specialist running your Amazon ads across Sponsored Products, Sponsored Brands, Sponsored Display and DSP, built around your revenue, ACoS or profit goal. You pay a monthly management fee, never a percentage of ad spend."},
  {"q": "\"How much does full-service Amazon account management cost?\"", "a": "From $2,000 per month for a dedicated team of Amazon experts running your strategy, PPC, listings and A+ Content, promotions, inventory and Seller Central cases. The exact fee depends on your catalog, marketplaces and ad budget. ", "linkText": "See the full cost breakdown", "linkHref": "/blog/amazon-agency-management-cost", "after": "."},
  {"q": "\"Do you offer consulting?\"", "a": "Yes. Our Amazon specialists guide your team from $250 per hour, with as many sessions as your brand needs. It suits pre-launch brands and brands with their own team. Brands selling under $20k a month on Amazon start here."},
  {"q": "\"Do you take a percentage of sales?\"", "a": "No. You pay a monthly management fee, never a percentage of ad spend or sales, so you know the number before you start."},
  {"q": "\"Am I locked into a contract?\"", "a": "No. Every contract is month to month. If performance does not improve in 60 days, we refund our management fees."},
  {"q": "\"What do you need from me?\"", "a": "Your brand name is enough to start. Access to your accounts makes the numbers in your plan exact."},
  {"q": "\"Does the plan cost anything?\"", "a": "Nothing at all. The plan is built to be used: clear steps your team can run on its own, even if you decide not to work with us."},
];

/* ==========================================================
   5-STEP PRICING FORM  (rebuilt in React state)
   steps: 0 goals · 1 help · 2 ad spend · 3 brand · 4 contact · 5 done
   ========================================================== */
const GOALS = ["Grow sales", "Improve profitability", "Turn around declining sales", "Launch new products", "Get a clear growth plan"];
const HELP = ["Full Amazon management", "Amazon Ads (PPC & DSP)", "Listing optimization", "Consulting", "Help me decide"];
const SPEND = ["Under $1,000", "$1,000 - $5,000", "$5,000 - $10,000", "$10,000 - $25,000", "$25,000 - $100,000", "$100,000 - $250,000", "$250,000+"];
const DIAL = [["+1", "US / CA"], ["+44", "UK"], ["+61", "AU"], ["+49", "DE"], ["+33", "FR"], ["+39", "IT"], ["+34", "ES"], ["+31", "NL"], ["+92", "PK"], ["+91", "IN"], ["+359", "BG"]];
const TOTAL = 5;

function Chips({ options, value, multi, onChange }) {
  const toggle = (o) => {
    if (multi) onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);
    else onChange([o]);
  };
  return (
    <>
      {options.map((o) => (
        <button type="button" key={o} className={"pz-chip" + (value.includes(o) ? " sel" : "")} onClick={() => toggle(o)}>{o}</button>
      ))}
    </>
  );
}

function PricingForm() {
  const [step, setStep] = React.useState(0);
  const [goals, setGoals] = React.useState([]);
  const [help, setHelp] = React.useState([]);
  const [spend, setSpend] = React.useState([]);
  const [f, setF] = React.useState({ brand: "", url: "", name: "", email: "", dial: "+1", phone: "", source: "", notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const valid = [
    goals.length > 0,
    help.length > 0,
    spend.length > 0,
    f.brand.trim().length > 1,
    f.name.trim().length > 1 && /^\S+@\S+\.\S+$/.test(f.email),
  ][step];

  const next = () => {
    if (step === TOTAL - 1) {
      /* TODO: send { goals, help, spend, ...f } to your API / CRM here */
    }
    setStep(step + 1);
  };
  const done = step === TOTAL;
  const labels = ["Start my pricing", "Continue", "Continue", "Continue", "Get my 3 pricing options"];

  return (
    <div className="pz-card stk" id="prForm">
      {!done && (
        <>
          <div className="pz-prog"><span>Step {step + 1} of {TOTAL}</span><span>About 1 minute</span></div>
          <div className="pz-bar"><i style={{ width: ((step + 1) / TOTAL) * 100 + "%" }} /></div>
        </>
      )}

      {step === 0 && (
        <div className="pz-step on">
          <p className="pz-q disp">What would you like to achieve?</p>
          <p className="pz-hint">Select all that apply</p>
          <div className="pz-chips pz-goals"><Chips options={GOALS} value={goals} multi onChange={setGoals} /></div>
        </div>
      )}
      {step === 1 && (
        <div className="pz-step on">
          <p className="pz-q disp">What would you like help with?</p>
          <p className="pz-hint">Select all that apply</p>
          <div className="pz-chips"><Chips options={HELP} value={help} multi onChange={setHelp} /></div>
        </div>
      )}
      {step === 2 && (
        <div className="pz-step on">
          <p className="pz-q disp">What is your approximate monthly ad spend?</p>
          <p className="pz-hint">Your Amazon ad spend. A rough estimate is fine.</p>
          <div className="pz-chips"><Chips options={SPEND} value={spend} onChange={setSpend} /></div>
        </div>
      )}
      {step === 3 && (
        <div className="pz-step on">
          <p className="pz-q disp">Tell us about your brand</p>
          <div className="pz-fields pz-fields--narrow">
            <label className="full">Brand or company name
              <input type="text" placeholder="Your brand name" value={f.brand} onChange={set("brand")} />
            </label>
            <label className="full">Website or Amazon link (optional)
              <input type="text" placeholder="brand.com or amazon.com/stores/..." value={f.url} onChange={set("url")} />
            </label>
          </div>
        </div>
      )}
      {step === 4 && (
        <div className="pz-step on">
          <p className="pz-q disp">Where should we send your 3 options?</p>
          <div className="pz-fields">
            <label>Full name
              <input type="text" placeholder="Jane Smith" value={f.name} onChange={set("name")} />
            </label>
            <label>Work email
              <input type="email" placeholder="jane@brand.com" value={f.email} onChange={set("email")} />
            </label>
            <label className="full">Phone (optional)
              <div className="pz-phone">
                <select aria-label="Country code" value={f.dial} onChange={set("dial")}>
                  {DIAL.map(([d, n]) => <option value={d} key={d + n}>{n} {d}</option>)}
                </select>
                <input type="tel" placeholder="201-555-0123" value={f.phone} onChange={set("phone")} />
              </div>
            </label>
            <label className="full">How did you hear about us? (optional)
              <input type="text" placeholder="Google, ChatGPT, a friend, LinkedIn..." value={f.source} onChange={set("source")} />
            </label>
            <label className="full">Anything else? (optional)
              <textarea rows={3} placeholder="Ask any questions, share your goals or challenges, and tell us what you need help with." value={f.notes} onChange={set("notes")} />
            </label>
          </div>
        </div>
      )}
      {done && (
        <div className="pz-step on">
          <div className="pz-done">
            <img alt="" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp" />
            <p className="pz-q disp">Got it. Your plan is in the works.</p>
            <p className="pz-hint pz-hint--wide">Our Amazon team reviews your answers and your account, then email you a marketing plan with 3 pricing options within 24 hours.</p>
          </div>
        </div>
      )}

      {!done && (
        <>
          <div className="pz-nav">
            <button type="button" className="pz-back" style={{ visibility: step === 0 ? "hidden" : "visible" }} onClick={() => setStep(step - 1)}>Back</button>
            <button type="button" className="pz-btn" disabled={!valid} onClick={next}>{labels[step]}</button>
          </div>
          <p className="pz-note">Free, no obligation. Month to month, with a 60-day refund on our fees.</p>
        </>
      )}
    </div>
  );
}

function Pricing() {
  return (
    <div className="cs pz cs-pricing">
      <main className="main-wrapper">
        {/* ===== HERO — headline, price pills, 5-step pricing form ===== */}
        <section className="pz-hero">
          <div className="w c">
            <p className="pz-eb">Transparent pricing</p>
            <h1>
              Amazon agency pricing for every stage of
              {" "}
              <span className="hb">your brand</span>
            </h1>
            <p className="sub">
              We manage $100M+ in annual client revenue across 50+ Amazon accounts. In 24 hours you get a free marketing plan with a revenue and profit forecast, plus 3 ways to work together.
            </p>
            <div className="pz-fr">
              <div className="from">
                Management from
                {" "}
                <b>$2,000/month</b>
              </div>
              <div className="from">
                Consulting from
                {" "}
                <b>$250/hour</b>
              </div>
            </div>
            <PricingForm />
          </div>
        </section>

        {/* ===== LOGOS — brands that grow with us ===== */}
        <section className="sec pz-paper" style={{ padding: "4.5rem 0" }}>
          <div className="w c">
            <p className="disp" style={{ fontSize: "1.75rem" }}>Brands that grow with us</p>
            <div className="pz-logos">
              {LOGOS.map((logo) => (
                <img key={logo.alt} src={logo.src} alt={logo.alt} loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        {/* ===== PRICE FACTORS — four things that shape your price ===== */}
        <section className="sec pz-cream">
          <div className="w c">
            <h2 className="h2">Four things shape your price. You choose how fast you grow</h2>
            <p className="sub">
              Consulting starts at $250/hour. Amazon PPC management and full-service management start at $2,000/month, with no % of ad spend. Your exact fee depends on four things:
            </p>
            <div className="pz-fac">
              {FACTORS.map((f) => (
                <div className="it" key={f.label}>
                  <img src={f.img} alt={f.alt} />
                  <div className="lbl">{f.label}</div>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
            <svg className="pz-lines" fill="none" stroke="#19130D" strokeDasharray="7 8" strokeLinecap="round" strokeWidth="2.5" viewBox="0 0 900 90">
              <path d="M112 0 C112 60 450 30 450 88" />
              <path d="M337 0 C337 50 450 40 450 88" />
              <path d="M563 0 C563 50 450 40 450 88" />
              <path d="M788 0 C788 60 450 30 450 88" />
            </svg>
            <div className="pz-out">
              <img alt="" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp" />
              <div className="disp">
                Your exact fee
                <small>Sent with your free plan within 24 hours.</small>
              </div>
            </div>
          </div>
        </section>

        {/* ===== THREE WAYS TO WORK WITH US — plan cards + compare table ===== */}
        <section className="sec pz-dark pz-ways">
          <div className="w c">
            <h2 className="h2" style={{ color: "#fff" }}>Three ways to work with us</h2>
            <div className="pz-3">
              {WAYS.map((w) => (
                <div className={"cd stk" + (w.featured ? " f" : "")} key={w.title}>
                  <div className="hd">
                    <div className="ey">{w.eyebrow}</div>
                    <h3>{w.title}</h3>
                    <p className="oc">{w.oc}</p>
                  </div>
                  <div className="pr"><i>{w.from}</i>{w.amount}<span> {w.unit}</span></div>
                  <p className="ds">{w.desc}</p>
                  <ul>
                    {w.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                  <p className="bf"><b>{w.bestLabel}</b>{w.best}</p>
                </div>
              ))}
            </div>
            <p className="pz-3n">
              The exact fee depends on your account and its complexity. You pay a monthly management fee, never a percentage of ad spend or sales.
            </p>
            <div className="pz-pills" style={{ justifyContent: "center" }}>
              {PILLS.map((p) => <span key={p}>{p}</span>)}
            </div>
            <div className="pz-tw">
              <table className="pz-tb">
                <caption>{TABLE.caption}</caption>
                <thead>
                  <tr>
                    <td></td>
                    {TABLE.head.map((h, i) => (
                      <th scope="col" className={i === 2 ? "f" : undefined} key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE.rows.map((r) => (
                    <tr className={r.bold ? "oc" : undefined} key={r.label}>
                      <th scope="row">{r.label}</th>
                      {r.cells.map((c, i) => (
                        <td className={i === 2 ? "f" : undefined} key={i}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pz-sw">Swipe to compare all 3 options →</p>
            <p className="pz-upd">Prices last updated: November 2026</p>
          </div>
        </section>

        {/* ===== FREE MARKETING PLAN — what's inside ===== */}
        <section className="sec" style={{ background: "var(--paper)" }}>
          <div className="w c">
            <h2 className="h2">What&apos;s in your free marketing plan?</h2>
            <p className="sub">
              Everything it takes to hit your goals. A working plan you can use even if you never hire us.
            </p>
            <div className="pz-plan">
              {PLAN.map((p) => (
                <div className={"pz-pc stk " + p.cls} key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <img src={p.img} alt={p.alt} style={p.imgH ? { height: "175px" } : undefined} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CLIENT QUOTES ===== */}
        <section className="sec pz-cream">
          <div className="zz up zFFFEF9"></div>
          <div className="w c">
            <h2 className="h2">What our clients say</h2>
            <a className="pz-clutch" href="https://clutch.co/profile/olifant-digital-full-service-amazon-agency-ppc-seo-account-management" rel="noopener noreferrer" target="_blank">★★★★★ Rated 5.0 on Clutch</a>
          </div>
          <div className="w">
            <div className="pz-qs">
              {QUOTES.map((q) => (
                <div className="pz-qq stk" key={q.name}>
                  <p>
                    {q.quote.map((s, i) => (typeof s === "string" ? s : <b key={i}>{s.hl}</b>))}
                  </p>
                  <div className="pz-who">
                    <div className="pz-av"><img src={q.avatar} alt={q.name} loading="lazy" /></div>
                    <div>
                      <b>{q.name}</b>
                      <span>{q.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SERVICES — specialist support for the whole account ===== */}
        <section className="sec" style={{ background: "var(--paper)" }}>
          <div className="zz up zFEF5DA"></div>
          <div className="w c">
            <h2 className="h2">Specialist support for your whole Amazon account</h2>
            <p className="sub">
              Choose the Amazon services you need, with experienced specialists accountable for your revenue and profit goals.
            </p>
            <div className="cv">
              <div className="cvA">
                <div className="col a">
                  <div className="hd a">
                    <h3>Amazon</h3>
                    <p>Grow sales and profit on the biggest marketplace.</p>
                  </div>
                  <ul>
                    <li>
                      <Link to="/amazon-services/account-management">Amazon Account Management</Link>
                    </li>
                    <li>
                      <Link to="/amazon-advertising/ppc">Amazon PPC</Link>
                    </li>
                    <li>
                      <Link to="/amazon-advertising/dsp">Amazon DSP</Link>
                    </li>
                    <li>
                      <Link to="/amazon-services/seo">Amazon SEO</Link>
                    </li>
                    <li>
                      <Link to="/amazon-services/listing-optimization">Listing Optimization</Link>
                    </li>
                    <li>
                      <Link to="/amazon-services/brand-management">Brand Management</Link>
                    </li>
                    <li>
                      <Link to="/amazon-services/product-launch">Product Launch</Link>
                    </li>
                    <li>
                      <Link to="/amazon-services/account-audit">Account Audit</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="cvA-foot">
                <p>
                  <b>Not sure where to start on Amazon?</b>
                  {" "}
                  Your free marketing plan shows what to improve in your Amazon account and what to work on first.
                </p>
                <a className="pz-btn" href="#prForm" style={{ marginTop: "1.5rem" }}>Get your free marketing plan ↑</a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ — questions about pricing ===== */}
        <section className="sec pz-cream">
          <div className="zz up zFFFEF9"></div>
          <div className="w c">
            <h2 className="h2">Questions brands ask about pricing</h2>
            <div className="pz-faq">
              {FAQ.map((f) => (
                <div className="pz-fq stk" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>
                    {f.a}
                    {f.linkHref && (<><Link to={f.linkHref}>{f.linkText}</Link>{f.after}</>)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA — final call to action ===== */}
        <section className="pz-dark pz-cta" style={{ position: "relative" }}>
          <div className="zz up zFEF5DA"></div>
          <div className="w">
            <img alt="Illustration of three bills, for the 3 pricing options" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc467bf622c089215f7_pricing-options.webp" />
            <h2>Get your 3 pricing options</h2>
            <p>
              Answer 5 quick questions in the form above. It takes about 1 minute, and your free plan arrives by email within 24 hours.
            </p>
            <a className="pz-btn" href="#prForm">Answer the 5 questions ↑</a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Pricing;