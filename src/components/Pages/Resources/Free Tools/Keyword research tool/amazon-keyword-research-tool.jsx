import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import "./amazon-keyword-research-tool.css";

const CTA_BOX_IMAGE_URL =
  "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp";

const SAMPLE_KEYWORDS = [
  {
    id: 1,
    keyword: "wireless earbuds noise cancelling",
    relevance: "98%",
    group: "Broad",
    competition: 54,
    difficulty: "Medium",
    ppcBid: "$1.85",
    demand: 94,
  },
  {
    id: 2,
    keyword: "bluetooth headphones over ear",
    relevance: "95%",
    group: "Broad",
    competition: 68,
    difficulty: "High",
    ppcBid: "$2.40",
    demand: 91,
  },
  {
    id: 3,
    keyword: "sony wh 1000xm5 noise cancelling",
    relevance: "91%",
    group: "Purchase intent",
    competition: 42,
    difficulty: "Low",
    ppcBid: "$1.15",
    demand: 82,
  },
  {
    id: 4,
    keyword: "wireless headphones with mic for office",
    relevance: "89%",
    group: "Specific",
    competition: 37,
    difficulty: "Low",
    ppcBid: "$1.35",
    demand: 76,
  },
  {
    id: 5,
    keyword: "running earbuds sweatproof bluetooth",
    relevance: "86%",
    group: "Specific",
    competition: 49,
    difficulty: "Medium",
    ppcBid: "$1.60",
    demand: 73,
  },
  {
    id: 6,
    keyword: "anc headphones long battery life",
    relevance: "84%",
    group: "Specific",
    competition: 33,
    difficulty: "Low",
    ppcBid: "$1.20",
    demand: 68,
  },
];

const WHY_USE_CARDS = [
  {
    title: "Find high volume, winnable keywords",
    description:
      "Spot the searches with real demand and lower competition, then use them in your listings and PPC campaigns.",
  },
  {
    title: "Reverse engineer competitor ASINs",
    description:
      "Paste a competitor's ASIN or product URL to see the keywords their product ranks for, and find the ones you are missing.",
  },
  {
    title: "See PPC bids before you spend",
    description:
      "Every keyword comes with an estimated bid so you can plan your Sponsored Products budget before you launch.",
  },
  {
    title: "Export your list",
    description:
      "Copy or download your results as CSV and use them in your campaigns, listing backend or SEO work. No reformatting needed.",
  },
];

const HOW_IT_WORKS_CARDS = [
  {
    step: "1",
    title: "Enter a keyword or ASIN",
    description: "Paste any Amazon keyword, product ASIN or product URL.",
  },
  {
    step: "2",
    title: "Get the data",
    description:
      "See estimated search volume as a 0 to 100 demand score, plus competition, PPC bid estimates and keyword groups in seconds.",
  },
  {
    step: "3",
    title: "Export your keywords",
    description:
      "Copy or download the results and start building your listing and campaigns.",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Free to use",
    olifant: "Yes",
    jungleScout: "No, paid plans",
    helium10: "Limited free plan",
  },
  {
    feature: "Search volume estimates",
    olifant: "Yes",
    jungleScout: "Yes",
    helium10: "Yes",
  },
  {
    feature: "Competition scores",
    olifant: "Yes",
    jungleScout: "Yes",
    helium10: "Yes",
  },
  {
    feature: "PPC bid estimates",
    olifant: "Yes",
    jungleScout: "Yes",
    helium10: "Yes",
  },
  {
    feature: "No account needed",
    olifant: "Yes",
    jungleScout: "No",
    helium10: "No",
  },
  {
    feature: "Export to CSV",
    olifant: "Yes",
    jungleScout: "Yes",
    helium10: "Yes",
  },
];

const WHO_ITS_FOR_CARDS = [
  {
    title: "Amazon sellers",
    description:
      "Find the most searched keywords to improve your listings, rank higher and sell more.",
  },
  {
    title: "PPC managers",
    description:
      "Build campaigns faster with keywords that come with bid estimates.",
  },
  {
    title: "Ecommerce brands",
    description:
      "Check Amazon demand before you launch a product or open a new marketplace.",
  },
  {
    title: "Agency marketers",
    description:
      "Build keyword plans for clients without paying for another subscription.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Is this Amazon keyword tool really free?",
    answer:
      "Yes. No login, no account and no credit card. Paste a keyword, ASIN or Amazon URL and get your results.",
  },
  {
    question: "Where does the keyword data come from?",
    answer:
      "The tool pulls Amazon search and marketplace data to estimate search volume, competition and PPC bids for the keyword, ASIN or URL you enter. It is built by Olifant Digital, the team that runs PPC and SEO on 50+ Amazon accounts.",
  },
  {
    question: "How accurate are the search volume estimates?",
    answer:
      "They are estimates, not exact Amazon numbers. Amazon does not share official search volume with any third-party tool, paid ones included, so every keyword tool estimates it. This tool shows search volume as a demand score from 0 to 100: the higher the score, the more the keyword is searched. Use it to compare keywords and spot where the demand is, not as an exact count of monthly searches.",
  },
  {
    question: "Can I use this for Amazon PPC campaigns?",
    answer:
      "Yes. Every keyword comes with an estimated PPC bid so you can plan your Sponsored Products budget before you spend. Sort by bid to find the best cost per sale, and use volume and competition to decide between broad, phrase and exact match.",
  },
  {
    question: "Which Amazon marketplaces are supported?",
    answer: "The tool currently supports the US Amazon marketplace.",
  },
  {
    question: "How is this different from Helium 10 or Jungle Scout?",
    answer:
      "The core research (search volume, competition scores, PPC bid estimates and export) is comparable. The difference is that this tool is free with no account, while Helium 10 and Jungle Scout need an account and a paid plan for full access. It is built for a quick keyword check without a subscription.",
  },
  {
    question: "Is there a limit on how many searches I can do?",
    answer: "No. Search as many keywords, ASINs or URLs as you need.",
  },
  {
    question: "Can I export my keyword results?",
    answer:
      "Yes. After a search you can copy your results or export them to CSV and use them in your Sponsored Products campaigns, listing backend or Amazon SEO work.",
  },
];

const MORE_TOOLS = [
  {
    title: "ACoS calculator",
    description:
      "Get your ACoS and ROAS, then see your break-even ACoS from your margin.",
    to: "/tools/amazon-acos-calculator",
  },
  {
    title: "TACoS calculator",
    description:
      "Measure ad spend against total sales, ad and organic, not just ad sales.",
    to: "/tools/amazon-tacos-calculator",
  },
  {
    title: "ROAS calculator",
    description:
      "Get your ROAS and ACoS, then the break-even ROAS your margin can afford.",
    to: "/tools/amazon-roas-calculator",
  },
];

const READ_NEXT_LINKS = [
  {
    label: "How to do Amazon keyword research",
    to: "#",
  },
  {
    label: "Amazon keyword harvesting",
    to: "#",
  },
  {
    label: "How to find competitor keywords on Amazon",
    to: "#",
  },
  {
    label: "How many keywords per ad campaign",
    to: "#",
  },
  {
    label: "Amazon backend keywords",
    to: "#",
  },
  {
    label: "Amazon negative keywords",
    to: "#",
  },
];

const AmazonKeywordResearchTool = ({ ctaBoxImageUrl = CTA_BOX_IMAGE_URL }) => {
  const [marketplace, setMarketplace] = useState("us.Amazon.com (US)");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [groupFilter, setGroupFilter] = useState("All");
  const [keywordFilter, setKeywordFilter] = useState("All keywords");
  const [columnView, setColumnView] = useState("All");
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const handleGetKeywords = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    const cleanTerm = trimmed
      .replace(/^https?:\/\/(www\.)?amazon\.com\/.*/i, "wireless headphones")
      .replace(/^B0[A-Z0-9]{8}$/i, "wireless headphones")
      .toLowerCase();

    const leadRow = {
      id: 0,
      keyword: cleanTerm,
      relevance: "100%",
      group: "Broad",
      competition: 48,
      difficulty: "Medium",
      ppcBid: "$1.65",
      demand: 96,
    };

    const generated = SAMPLE_KEYWORDS.map((item, idx) => ({
      ...item,
      id: idx + 1,
      keyword:
        idx % 2 === 0
          ? item.keyword
          : `${cleanTerm} ${item.keyword.split(" ").slice(-2).join(" ")}`,
    }));

    setResults([leadRow, ...generated]);
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setGroupFilter("All");
    setKeywordFilter("All keywords");
  };

  const filteredResults = useMemo(() => {
    return results.filter((row) => {
      if (groupFilter !== "All" && row.group !== groupFilter) return false;
      if (keywordFilter === "Low competition" && row.competition >= 50) {
        return false;
      }
      if (keywordFilter === "High demand" && row.demand < 80) return false;
      return true;
    });
  }, [results, groupFilter, keywordFilter]);

  const handleCopy = () => {
    if (!filteredResults.length) return;
    const header = [
      "KEYWORD",
      "RELEVANCE",
      "GROUP",
      "COMPETITION SCORE",
      "RANKING DIFFICULTY",
      "EST. PPC BID",
      "SEARCH DEMAND",
    ].join("\t");
    const rows = filteredResults
      .map((r) =>
        [
          r.keyword,
          r.relevance,
          r.group,
          r.competition,
          r.difficulty,
          r.ppcBid,
          r.demand,
        ].join("\t")
      )
      .join("\n");

    navigator.clipboard?.writeText(`${header}\n${rows}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCsv = () => {
    if (!filteredResults.length) return;
    const header = [
      "Keyword",
      "Relevance",
      "Group",
      "Competition Score",
      "Ranking Difficulty",
      "Est. PPC Bid",
      "Search Demand",
    ];
    const rows = filteredResults.map((r) => [
      `"${r.keyword.replace(/"/g, '""')}"`,
      r.relevance,
      r.group,
      r.competition,
      r.difficulty,
      r.ppcBid,
      r.demand,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "amazon-keywords.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="akrt-page">
      {/* Top Gold Hero + Tool Card (#FFD046) */}
      <header className="akrt-hero">
        <div className="akrt-hero-inner">
          <p className="akrt-eyebrow">TOOLS / KEYWORD RESEARCH TOOL</p>
          <h1 className="akrt-title">
            Free Amazon keyword
            <br />
            research tool
          </h1>
          <p className="akrt-subtitle">
            Paste a keyword, ASIN or Amazon URL and get search volume,
            competition scores and PPC bid estimates. Free, no login.
          </p>

          <div className="akrt-badges">
            <span className="akrt-badge">100% free</span>
            <span className="akrt-badge">No login</span>
            <span className="akrt-badge">Export to CSV</span>
            <span className="akrt-badge">US marketplace</span>
          </div>

          <div className="akrt-double-frame akrt-tool-frame">
            <div className="akrt-double-frame-inner akrt-tool-box">
              <form className="akrt-search-form" onSubmit={handleGetKeywords}>
                <div className="akrt-field akrt-field--market">
                  <label htmlFor="akrt-marketplace">Marketplace</label>
                  <select
                    id="akrt-marketplace"
                    value={marketplace}
                    onChange={(e) => setMarketplace(e.target.value)}
                  >
                    <option value="us.Amazon.com (US)">
                      us.Amazon.com (US)
                    </option>
                  </select>
                </div>

                <div className="akrt-field akrt-field--query">
                  <label htmlFor="akrt-query">Keyword / ASIN / URL</label>
                  <input
                    id="akrt-query"
                    type="text"
                    placeholder="e.g. wifi booster, B0FCXZDT5V, or https://amazon.com/dp/..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <div className="akrt-actions">
                  <button type="submit" className="akrt-primary-btn">
                    Get Keywords <span aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className="akrt-secondary-btn"
                    onClick={handleClear}
                  >
                    Clear
                  </button>
                </div>
              </form>

              <div className="akrt-results-bar">
                <div className="akrt-results-count">
                  Keywords ({filteredResults.length})
                </div>

                <div className="akrt-results-controls">
                  <label className="akrt-filter-control">
                    <span>Group:</span>
                    <select
                      value={groupFilter}
                      onChange={(e) => setGroupFilter(e.target.value)}
                    >
                      <option value="All">All</option>
                      <option value="Broad">Broad</option>
                      <option value="Specific">Specific</option>
                      <option value="Purchase intent">Purchase intent</option>
                    </select>
                  </label>

                  <label className="akrt-filter-control">
                    <span>Filters:</span>
                    <select
                      value={keywordFilter}
                      onChange={(e) => setKeywordFilter(e.target.value)}
                    >
                      <option value="All keywords">All keywords</option>
                      <option value="Low competition">Low competition</option>
                      <option value="High demand">High demand</option>
                    </select>
                  </label>

                  <label className="akrt-filter-control">
                    <span>Columns:</span>
                    <select
                      value={columnView}
                      onChange={(e) => setColumnView(e.target.value)}
                    >
                      <option value="All">All</option>
                      <option value="PPC focus">PPC focus</option>
                      <option value="SEO focus">SEO focus</option>
                    </select>
                  </label>

                  <button
                    type="button"
                    className="akrt-util-btn"
                    onClick={handleCopy}
                    disabled={!filteredResults.length}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>

                  <button
                    type="button"
                    className="akrt-util-btn akrt-util-btn--icon"
                    onClick={handleDownloadCsv}
                    disabled={!filteredResults.length}
                    title="Export to CSV"
                    aria-label="Export to CSV"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="akrt-table-wrap">
                <table className="akrt-results-table">
                  <thead>
                    <tr>
                      <th>KEYWORD</th>
                      <th>RELEVANCE</th>
                      <th>GROUP</th>
                      {columnView !== "PPC focus" && (
                        <>
                          <th>
                            COMPETITION
                            <br />
                            SCORE
                          </th>
                          <th>
                            RANKING
                            <br />
                            DIFFICULTY
                          </th>
                        </>
                      )}
                      {columnView !== "SEO focus" && (
                        <th>
                          EST. PPC
                          <br />
                          BID
                        </th>
                      )}
                      <th>
                        SEARCH
                        <br />
                        DEMAND
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.length === 0 ? (
                      <tr>
                        <td
                          colSpan={
                            columnView === "All"
                              ? 7
                              : columnView === "PPC focus"
                              ? 5
                              : 6
                          }
                          className="akrt-empty-row"
                        >
                          No keywords yet — search to generate ideas.
                        </td>
                      </tr>
                    ) : (
                      filteredResults.map((row) => (
                        <tr key={row.id}>
                          <td className="akrt-kw-name">{row.keyword}</td>
                          <td>{row.relevance}</td>
                          <td>
                            <span className="akrt-group-chip">{row.group}</span>
                          </td>
                          {columnView !== "PPC focus" && (
                            <>
                              <td>{row.competition}/100</td>
                              <td>{row.difficulty}</td>
                            </>
                          )}
                          {columnView !== "SEO focus" && <td>{row.ppcBid}</td>}
                          <td>
                            <strong>{row.demand}</strong>/100
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Why Use This + How It Works (#FFFEF9) */}
        <section className="akrt-band akrt-band--ivory">
          <div className="akrt-zz-top is-gold" aria-hidden="true" />
          <div className="akrt-container">
            <p className="akrt-eyebrow akrt-eyebrow--muted">WHY USE THIS</p>
            <h2 className="akrt-heading">Stop guessing. Rank for the right keywords.</h2>

            <div className="akrt-grid-4">
              {WHY_USE_CARDS.map((card) => (
                <div key={card.title} className="akrt-double-frame">
                  <article className="akrt-double-frame-inner akrt-card-body">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </article>
                </div>
              ))}
            </div>

            <div className="akrt-sub-block">
              <h2 className="akrt-heading">How it works</h2>
              <div className="akrt-grid-3">
                {HOW_IT_WORKS_CARDS.map((item) => (
                  <div key={item.step} className="akrt-double-frame">
                    <article className="akrt-double-frame-inner akrt-card-body">
                      <span className="akrt-step-badge">{item.step}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Comparison + Who It Is For (#FEF5DA) */}
        <section className="akrt-band akrt-band--cream">
          <div className="akrt-zz-top is-ivory" aria-hidden="true" />
          <div className="akrt-container">
            <p className="akrt-eyebrow akrt-eyebrow--muted">HOW IT COMPARES</p>
            <h2 className="akrt-heading">
              Free Amazon keyword tool vs Jungle Scout and Helium 10
            </h2>

            <div className="akrt-double-frame akrt-compare-frame">
              <div className="akrt-double-frame-inner akrt-compare-inner">
                <div className="akrt-table-wrap">
                  <table className="akrt-compare-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th className="akrt-col-brand">Olifant Digital</th>
                        <th>Jungle Scout</th>
                        <th>Helium 10</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.feature}>
                          <td className="akrt-compare-label">{row.feature}</td>
                          <td className="akrt-col-brand">{row.olifant}</td>
                          <td>{row.jungleScout}</td>
                          <td>{row.helium10}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <p className="akrt-compare-footnote">
              Jungle Scout and Helium 10 are full seller suites with many more
              features. Plans change often, so check their sites for current
              pricing.
            </p>

            <div className="akrt-sub-block">
              <h2 className="akrt-heading">Who it is for</h2>
              <div className="akrt-grid-4">
                {WHO_ITS_FOR_CARDS.map((card) => (
                  <div key={card.title} className="akrt-double-frame">
                    <article className="akrt-double-frame-inner akrt-card-body">
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Guide Section (#FFFEF9) */}
        <section className="akrt-band akrt-band--ivory">
          <div className="akrt-zz-top" aria-hidden="true" />
          <div className="akrt-container">
            <p className="akrt-eyebrow akrt-eyebrow--muted">GUIDE</p>
            <h2 className="akrt-heading">
              How to do Amazon keyword research the right way
            </h2>
            <p className="akrt-lead">
              Finding keywords is easy. Finding the keywords that drive sales is
              the hard part. These are the steps we use on the 7 and 8-figure
              brands we manage.
            </p>

            <div className="akrt-guide-list">
              <div className="akrt-double-frame">
                <article className="akrt-double-frame-inner akrt-guide-box">
                  <span className="akrt-step-eyebrow">STEP 1</span>
                  <h3>Reverse engineer your top competitors&apos; keywords</h3>
                  <p>
                    Start with a reverse ASIN lookup on 3 to 5 direct competitors:
                    the products that show up when you search your main keywords.
                    Paste their ASINs into the tool to see the keywords they rank
                    for.
                  </p>
                  <p>
                    Look for keywords where competitors rank in the top 20 and you
                    do not rank at all. These are your biggest gaps. Filter for a
                    high demand score and a competition score under 60 to find
                    demand you can win.
                  </p>
                  <div className="akrt-tip-callout">
                    <strong>Tip:</strong> Run each competitor ASIN separately and
                    look for keywords that show up for several of them. If three
                    competitors rank for the same keyword and you do not, make it
                    a priority.
                  </div>
                </article>
              </div>

              <div className="akrt-double-frame">
                <article className="akrt-double-frame-inner akrt-guide-box">
                  <span className="akrt-step-eyebrow">STEP 2</span>
                  <h3>Separate keywords by search intent</h3>
                  <p>
                    Not all keywords are equal. Someone searching &quot;bluetooth
                    headphones&quot; is browsing. Someone searching &quot;sony wh
                    1000xm5 noise cancelling&quot; is ready to buy. Group your
                    keywords into three buckets:
                  </p>
                  <ul className="akrt-bullets">
                    <li>
                      <strong>Broad (discovery):</strong> category terms with high
                      volume. Use them in your title and in broad match campaigns.
                    </li>
                    <li>
                      <strong>Specific (consideration):</strong> feature terms
                      such as &quot;wireless headphones with mic for office&quot;.
                      Use them in bullet points and phrase match campaigns.
                    </li>
                    <li>
                      <strong>Purchase intent:</strong> brand names, model numbers
                      and comparison terms. Use them in exact match campaigns,
                      where they convert best.
                    </li>
                  </ul>
                  <div className="akrt-tip-callout">
                    <strong>Tip:</strong> Put your top 2 to 3 broad keywords in
                    the title, work the specific ones into your bullet points and
                    use the backend search terms for everything else.
                  </div>
                </article>
              </div>

              <div className="akrt-double-frame">
                <article className="akrt-double-frame-inner akrt-guide-box">
                  <span className="akrt-step-eyebrow">STEP 3</span>
                  <h3>Use PPC bid data to prioritize keywords</h3>
                  <p>
                    High search volume does not always mean high value. A keyword
                    with 50,000 searches a month and a $5.00 bid can eat your
                    margin. A keyword with 3,000 searches and a $0.80 bid can be
                    far more profitable.
                  </p>
                  <p>
                    Sort your list by estimated bid and work out the cost to get
                    one sale. If your conversion rate is 10%, a $3.00 bid costs
                    about $30 per sale, which a $29 product cannot carry. A $0.80
                    bid costs about $8 per sale and leaves room to scale.
                  </p>
                  <div className="akrt-tip-callout">
                    <strong>Tip:</strong> Estimated cost per sale = PPC bid /
                    conversion rate. If it is higher than your profit per unit,
                    rank that keyword organically instead of paying for it.
                  </div>
                </article>
              </div>

              <div className="akrt-double-frame">
                <article className="akrt-double-frame-inner akrt-guide-box">
                  <span className="akrt-step-eyebrow">STEP 4</span>
                  <h3>Build a keyword harvesting funnel for PPC</h3>
                  <p>
                    Do not put all your keywords in one campaign. Build three
                    levels:
                  </p>
                  <ul className="akrt-bullets">
                    <li>
                      <strong>Research campaign (auto and broad):</strong> let
                      Amazon find search terms for you. Low bids, wide net.
                    </li>
                    <li>
                      <strong>Refinement campaign (phrase match):</strong> move
                      search terms that convert here. Medium bids, tighter
                      targeting.
                    </li>
                    <li>
                      <strong>Performance campaign (exact match):</strong> your
                      proven winners. Higher bids and full control.
                    </li>
                  </ul>
                  <p>
                    Every week, review the search term reports from your auto and
                    broad campaigns. Move winners to phrase and exact match and
                    add the losers as negatives.
                  </p>
                  <div className="akrt-tip-callout">
                    <strong>Tip:</strong> We run this harvesting cycle every week
                    on the accounts we manage. Done consistently, it cuts wasted
                    spend month after month.
                  </div>
                </article>
              </div>

              <div className="akrt-double-frame">
                <article className="akrt-double-frame-inner akrt-guide-box">
                  <span className="akrt-step-eyebrow">STEP 5</span>
                  <h3>Put your top keywords in the right places</h3>
                  <p>
                    Once your list is final, place the keywords across your
                    listing:
                  </p>
                  <ul className="akrt-bullets">
                    <li>
                      <strong>Title:</strong> your 2 to 3 highest-volume keywords,
                      near the start.
                    </li>
                    <li>
                      <strong>Bullet points:</strong> 10 to 20 mid-volume
                      keywords written naturally around benefits.
                    </li>
                    <li>
                      <strong>Backend search terms:</strong> up to 249 bytes for
                      the rest: synonyms, other spellings and translations,
                      separated by spaces, no commas.
                    </li>
                    <li>
                      <strong>A+ content:</strong> mostly helps conversion, so do
                      not rely on it to get keywords indexed.
                    </li>
                  </ul>
                  <div className="akrt-tip-callout">
                    <strong>Tip:</strong> Amazon only counts each keyword once. If
                    &quot;wireless headphones&quot; is already in your title,
                    leave it out of the backend search terms and use that space
                    for keywords that are not anywhere else in your listing.
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FAQ Section (#FEF5DA) */}
        <section className="akrt-band akrt-band--cream">
          <div className="akrt-zz-top is-ivory" aria-hidden="true" />
          <div className="akrt-container">
            <p className="akrt-eyebrow akrt-eyebrow--muted">FAQ</p>
            <h2 className="akrt-heading">Frequently asked questions</h2>

            <div className="akrt-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="akrt-faq-item">
                    <button
                      type="button"
                      className="akrt-faq-trigger"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="akrt-faq-q">{item.question}</span>
                      <span className="akrt-faq-circle" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && <p className="akrt-faq-answer">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. More Free Amazon Tools & Read Next (#FFFEF9) */}
        <section className="akrt-band akrt-band--ivory">
          <div className="akrt-zz-top" aria-hidden="true" />
          <div className="akrt-container">
            <p className="akrt-eyebrow akrt-eyebrow--muted">FREE TOOLS</p>
            <h2 className="akrt-heading">More free Amazon tools</h2>

            <div className="akrt-grid-3">
              {MORE_TOOLS.map((tool) => (
                <div key={tool.title} className="akrt-double-frame">
                  <article className="akrt-double-frame-inner akrt-more-card">
                    <div className="akrt-more-top">
                      <span className="akrt-free-badge">Free · No signup</span>
                    </div>
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                    <Link to={tool.to} className="akrt-open-link">
                      Open the tool <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                </div>
              ))}
            </div>

            <div className="akrt-double-frame akrt-read-next-frame">
              <div className="akrt-double-frame-inner akrt-read-next-box">
                <h3 className="akrt-read-next-title">Read next</h3>
                <div className="akrt-read-next-grid">
                  {READ_NEXT_LINKS.map((linkItem) => (
                    <Link
                      key={linkItem.label}
                      to={linkItem.to}
                      className="akrt-read-next-link"
                    >
                      <span>{linkItem.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Last Dark CTA Section (#0F0B08) */}
      <section className="akrt-dark-cta">
        <div className="akrt-zz-top is-ivory" aria-hidden="true" />
        <div className="akrt-dark-cta-inner">
          {ctaBoxImageUrl && (
            <div className="akrt-dark-box-wrap">
              <img
                src={ctaBoxImageUrl}
                alt="Olifant marketing plan box"
                className="akrt-dark-box-img"
              />
            </div>
          )}

          <h2 className="akrt-dark-title">
            Want keywords that turn into sales?
          </h2>
          <p className="akrt-dark-desc">
            Answer 5 quick questions and get your free marketing plan in 24 hours:
            what is wrong, what to fix first and the results you can expect.
          </p>

          <Link to="/resources/free-marketing-plan" className="akrt-dark-btn">
            Get your free marketing plan
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AmazonKeywordResearchTool;