import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-ppc-audit.css';

/* ==========================================================
   amazon-ppc-audit
   Page content. The layout lives in AmazonSections.jsx and
   amazon-shared.css, so this file only holds the text, the
   links and the image urls.
   ========================================================== */
const AMAZON_PPC_AUDIT_DATA = {
  sections: [
    {
      type: "strategy",
      eyebrow: "What we check",
      title: "Three things your Amazon PPC audit checks first",
      text: "Each check uses your own account data, compared with Olifant Digital's research across Amazon ad accounts in 11 marketplaces.",
      rows: [
        {
          title: "Converting searches you are not targeting",
          bad: {
            label: "What we often find",
            lead: "Searches that already sell stay inside auto and broad campaigns and never get an exact match keyword of their own.",
            body: "In the median account we manage, 86% of the searches that converted were not set up as exact match keywords, and together they brought 65% of keyword sales. Without their own keyword, you cannot set the bid, budget or placement for the searches that sell best."
          },
          good: {
            label: "What your audit shows",
            lead: "A list of your converting searches with no keyword of their own.",
            body: "We sort your search term report by orders and conversion rate, then show which searches to move into exact match, which product each one should run on and a starting bid based on its margin."
          },
          card: {
            label: "Where keyword sales came from",
            tag: "Olifant data",
            blocks: [
              {
                kind: "bar",
                segments: [
                  {
                    pct: 65.0,
                    bg: "#FFD046",
                    color: "#19130d",
                    text: "65%"
                  },
                  {
                    pct: 35.0,
                    bg: "#504840",
                    color: "#fff",
                    text: "35%"
                  }
                ]
              },
              {
                kind: "key",
                items: [
                  {
                    color: "#FFD046",
                    bold: "65%",
                    text: "Searches with no exact match keyword"
                  },
                  {
                    color: "#504840",
                    bold: "35%",
                    text: "Exact match keywords"
                  }
                ],
                row: false
              },
              {
                kind: "note",
                text: "86% of converting searches in the median account had no exact match keyword."
              }
            ],
            foot: {
              bold: "Most keyword sales came from searches nobody had set up as a keyword. The audit lists yours.",
              text: [
                "Source: Olifant Research, 63 Amazon ad accounts, September 2026. ",
                {
                  t: "a",
                  label: "Read the study",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Budget stuck in campaigns above break-even",
          bad: {
            label: "What we often find",
            lead: "A healthy blended ACoS can hide campaigns that run far above it.",
            body: "In a 30-day snapshot of accounts we manage, the top quartile of Sponsored Products campaigns in the median account ran at 24% ACoS or lower and the bottom quartile at 65% or higher, while the account reported a blended 30%. Some of that spread is planned, for launches and rank pushes. The rest is budget drift."
          },
          good: {
            label: "What your audit shows",
            lead: "Every campaign checked against the break-even ACoS of its product.",
            body: "We group your campaigns by role, such as brand defense, performance, expansion and discovery, compare each one with its product's margin, and show which run above target on purpose and which should give budget back first."
          },
          card: {
            label: "Campaign ACoS in the median account",
            tag: "Olifant data",
            blocks: [
              {
                kind: "placement",
                head: [
                  "Campaigns",
                  "ACoS",
                  "Action"
                ],
                rows: [
                  {
                    n: "Top quartile",
                    a: "Scale",
                    top: true,
                    pct: 37.0,
                    v: "24% or less"
                  },
                  {
                    n: "Whole account",
                    a: "Report",
                    top: false,
                    pct: 46.0,
                    v: "30%"
                  },
                  {
                    n: "Bottom quartile",
                    a: "Review",
                    top: false,
                    pct: 100.0,
                    v: "65%+"
                  }
                ]
              },
              {
                kind: "note",
                text: "The account report shows 30%. The campaigns behind it run from 24% to 65%."
              }
            ],
            foot: {
              bold: "A blended ACoS tells you little about where the next dollar should go. Campaign-level break-even does.",
              text: [
                "Source: Olifant Research, 45 Amazon ad accounts, 30-day snapshot. ",
                {
                  t: "a",
                  label: "Read the study",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Search terms judged on the wrong number of clicks",
          bad: {
            label: "What we often find",
            lead: "A fixed rule like “negate after 10 clicks” cuts terms before they had a fair test, or lets others spend long after they should have sold.",
            body: "The median account we manage needed about 13 clicks per sale. 37% of search terms with 10 to 19 clicks had no sale yet, against 9% of terms with 30 to 49 clicks. The right cut-off depends on how well each product converts."
          },
          good: {
            label: "What your audit shows",
            lead: "A clicks-per-sale threshold for your own account, and the terms past it.",
            body: "We calculate clicks per sale for each product, flag terms at about twice that with no order, and keep them apart from irrelevant terms to negate right away and from new tests that still need clicks."
          },
          card: {
            label: "Search terms with no sale yet, by clicks",
            tag: "Olifant data",
            blocks: [
              {
                kind: "placement",
                head: [
                  "Clicks (30 days)",
                  "No sale yet",
                  "Action"
                ],
                rows: [
                  {
                    n: "5 to 9",
                    a: "Wait",
                    top: false,
                    pct: 100.0,
                    v: "67%"
                  },
                  {
                    n: "10 to 19",
                    a: "Watch",
                    top: false,
                    pct: 55.0,
                    v: "37%"
                  },
                  {
                    n: "20 to 29",
                    a: "Review",
                    top: false,
                    pct: 34.0,
                    v: "23%"
                  },
                  {
                    n: "30 to 49",
                    a: "Act",
                    top: true,
                    pct: 13.0,
                    v: "9%"
                  },
                  {
                    n: "50+",
                    a: "Act",
                    top: false,
                    pct: 0.0,
                    v: "0%"
                  }
                ]
              },
              {
                kind: "note",
                text: "The median account needed about 13 clicks per sale, so the cut-off sits near 25 to 30 clicks."
              }
            ],
            foot: {
              bold: "Your own clicks-per-sale number decides when a term has had a fair test.",
              text: [
                "Source: Olifant Research, 63 Amazon ad accounts, September 2026. ",
                {
                  t: "a",
                  label: "Read the study",
                  to: "#"
                }
              ]
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "Your PPC audit is done by people who run Amazon ads every day"
      ],
      text: "A PPC specialist reads your account, checks every finding against your margins and explains it on a call.",
      items: [
        {
          value: "Free",
          label: "No cost and no obligation"
        },
        {
          value: "50+",
          label: "Amazon accounts managed"
        },
        {
          value: "7+",
          label: "Years of Amazon experience"
        },
        {
          value: "66",
          label: "Amazon ad accounts in our research"
        }
      ]
    },
    {
      type: "founders",
      eyebrow: "Client success stories",
      title: "Hear it from the founders",
      text: "Brand owners on working with the team that would audit your ads.",
      items: [
        {
          to: "https://vimeo.com/1012316522",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img.webp",
          alt: "Jordan Lindstrom, CEO at Elite Jumps, video testimonial",
          badge: "+124% Monthly Revenue",
          name: "Jordan Lindstrom",
          role: "CEO at Elite Jumps"
        },
        {
          to: "https://vimeo.com/1014287800",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img.webp",
          alt: "Graham Fortgang, Co-Founder at MatchaBar, video testimonial",
          badge: "+$114,305 Monthly Revenue",
          name: "Graham Fortgang",
          role: "Co-Founder at MatchaBar"
        },
        {
          to: "https://vimeo.com/1010185377",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp",
          alt: "Adriano Bordoli, CEO at Balanced Tiger, video testimonial",
          badge: "+171% Monthly Revenue",
          name: "Adriano Bordoli",
          role: "CEO at Balanced Tiger"
        }
      ]
    },
    {
      type: "process",
      eyebrow: "The audit",
      title: "How the free Amazon PPC audit works",
      text: "You share your ad data, a PPC specialist reviews it, and you get a ranked plan on a debrief call.",
      setupTag: "Before the audit",
      setup: [
        {
          n: "1",
          title: "Tell us about your ads",
          text: "Answer a few questions about your brand, marketplaces, monthly ad spend and what is not working. We confirm the audit scope with you.",
          incLabel: "What’s included:",
          bullets: [
            "Goals and products confirmed",
            "Marketplaces and ad types agreed",
            "Your free marketing plan"
          ]
        },
        {
          n: "2",
          title: "Share your ad data",
          text: "You give us access to your Amazon Ads console or send the report exports we list. We read your data and change nothing in your account.",
          incLabel: "What’s included:",
          bullets: [
            "Campaign, search term and placement reports",
            "Product margins and stock, if you share them",
            "Nothing in your account is changed"
          ]
        }
      ],
      loopTag: "The audit and your plan",
      loop: [
        {
          n: "3",
          title: "Structure and spend review",
          text: "We review campaign structure, match types, budgets that run out early and the ACoS of every campaign against its product's break-even. Olifant AI supports the analysis of Seller Central Sponsored Ads data; the specialist checks every finding.",
          incLabel: "What’s included:",
          bullets: [
            "Campaigns grouped by role",
            "ACoS against break-even per product",
            "Budgets that cap your best campaigns"
          ]
        },
        {
          n: "4",
          title: "Search term and keyword review",
          text: "We find converting searches with no keyword of their own, terms past your account's clicks per sale and irrelevant traffic to negate.",
          incLabel: "What’s included:",
          bullets: [
            "Converting searches to move into exact match",
            "Terms past your clicks-per-sale threshold",
            "Branded and competitor terms checked"
          ]
        },
        {
          n: "5",
          title: "Placement and format review",
          text: "We compare top of search, rest of search and product page results, and check that Sponsored Brands and Sponsored Display each have a clear job.",
          incLabel: "What’s included:",
          bullets: [
            "Placement bids against conversion data",
            "Sponsored Brands and Display roles reviewed",
            "Overlap between campaigns flagged"
          ]
        },
        {
          n: "6",
          title: "Ranked plan and debrief call",
          text: "We rank every finding by its likely effect on profit and walk you through it on a call. You keep the plan, whether you run it yourself or with us.",
          incLabel: "What’s included:",
          bullets: [
            "Findings ranked by profit impact",
            "The evidence behind each one",
            "First 30 days of changes"
          ]
        }
      ],
      pills: [
        "Your ad data",
        "Findings",
        "Priorities",
        "Your 30-day plan"
      ],
      hub: "PPC audit"
    },
    {
      type: "market",
      eyebrow: "Where we work",
      title: "Amazon PPC audits for Seller Central and Vendor Central",
      text: "The same review, adapted to your account type and the Amazon marketplaces you sell in.",
      cards: [
        {
          badge: "3P sellers",
          title: "Seller Central",
          text: "For brand owners on Seller Central. We audit Sponsored Products, Sponsored Brands and Sponsored Display, with Olifant AI supporting the analysis and a specialist checking every finding."
        },
        {
          badge: "1P vendors",
          title: "Vendor Central",
          text: "For brands selling wholesale to Amazon. A specialist reviews the Sponsored Ads for your 1P catalog by hand, since Olifant AI does not cover Vendor Central."
        },
        {
          badge: "Every region",
          title: "International marketplaces",
          text: "We audit campaigns in the US and other Amazon marketplaces, including the UK, Germany, France, Canada and Australia, against each market's own search terms."
        }
      ]
    },
    {
      type: "tech",
      eyebrow: "Olifant AI",
      title: "Olifant AI helps find the leaks. A PPC specialist checks every one.",
      text: "Olifant AI supports the analysis of Seller Central Sponsored Products, Sponsored Brands and Sponsored Display data, so the review covers every campaign and search term. The specialist decides what counts as a finding and what to fix first. Vendor Central accounts are reviewed by hand.",
      images: [
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp"
      ],
      topLabel: "Tech",
      topText: "Every campaign and search term",
      youText: "You are here!",
      youArrow: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
      bottomLabel: "Talent",
      bottomText: "Findings checked and ranked",
      mobile: [
        {
          title: "Tech",
          text: "Every campaign and search term",
          you: false
        },
        {
          title: "You are here",
          text: "Your brand, your goals and your data",
          you: true
        },
        {
          title: "Talent",
          text: "Findings checked and ranked",
          you: false
        }
      ]
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for their Amazon PPC audit",
      text: "What makes the audit useful, whether or not you hire us.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "A specialist reviews every campaign",
          text: "A PPC specialist with 7+ years on Amazon reads your account and checks every finding before it reaches you."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Benchmarks from real accounts",
          text: "Your numbers are compared with Olifant Research across Amazon ad accounts we manage, so you see what normal looks like."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Ranked by profit impact",
          text: "Findings come in order of their likely effect on profit, so your team knows what to fix first."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Free, and yours to keep",
          text: "No cost and no obligation. Run the plan with your own team, or ask us to run it."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital audit",
          "Automated audit tool",
          "Doing it yourself"
        ],
        rows: [
          {
            label: "Cost",
            cells: [
              "Free, no obligation",
              "A monthly software subscription",
              "Your team's time"
            ]
          },
          {
            label: "Who reviews",
            cells: [
              "A PPC specialist with 7+ years on Amazon",
              "Software rules, no human check",
              "Whoever has time that week"
            ]
          },
          {
            label: "Search terms judged by",
            cells: [
              "Your own clicks per sale, by product",
              "Often a fixed click or spend rule",
              "Depends on the person"
            ]
          },
          {
            label: "Targets",
            cells: [
              "Break-even ACoS for each product",
              "Often one target for the account",
              "Often one target for the account"
            ]
          },
          {
            label: "Context used",
            cells: [
              "Margins, stock, organic rank and campaign role",
              "Ad data only",
              "Depends on what is at hand"
            ]
          },
          {
            label: "What you get",
            cells: [
              "A ranked plan and a debrief call",
              "A dashboard of flags",
              "Notes and spreadsheets"
            ]
          },
          {
            label: "Benchmarks",
            cells: [
              "Olifant Digital's research across 66 Amazon ad accounts",
              "Varies by tool",
              "Your account only"
            ]
          },
          {
            label: "After the audit",
            cells: [
              "Run it yourself, or have us run it",
              "You run it yourself",
              "You run it yourself"
            ]
          }
        ]
      }
    },
    {
      type: "stories",
      title: "What the first review found in our clients' ads",
      text: "Every engagement starts with a PPC audit. These are the problems it found and what was done next, with each founder's own words. Results come from broader Amazon programs; each card links to its case study.",
      featured: [
        {
          metric: "16.4% to 11.9%",
          label: "Amazon TACoS since March 2026",
          howLabel: "What the review found:",
          how: "$525 of search terms that spent without selling and category keywords at 90.7% ACoS. In week one the terms became negatives and those bids were cut 50%, then budget moved from product pages to top of search.",
          quote: [
            "“Olifant was very organized. They created a meeting pace and deliverable schedule that works well for us. ",
            {
              t: "hl",
              text: "The account management is very responsive"
            },
            ", and internal communications are excellent. We are very happy with speed of delivery and execution.”"
          ],
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a02068dc474c5beb336c4d7_vince_polentes_coat_defence_3x.webp",
          name: "Vince Polentes",
          role: "CEO at Coat Defense",
          to: "#"
        },
        {
          metric: "+391%",
          label: "Amazon sales, with 17% lower ACoS",
          howLabel: "What the review found:",
          how: "broad-match spend that did not sell. The waste was removed, campaigns were rebuilt around the keywords that converted best and every product got its own TACoS target.",
          quote: "“They have a full team, and everyone knows their role and responsibility. They're active in the latest technology and look to streamline their operations as well as our own.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp",
          name: "Brian Dalton",
          role: "Founder at Wedge Guys",
          to: "#"
        },
        {
          metric: "+124%",
          label: "Amazon revenue in 3 months",
          howLabel: "What the review found:",
          how: "broad-match keywords wasting budget. They were cut before any spend was scaled, then budget went to low-competition searches with high buying intent.",
          quote: [
            "“After trying dozens of different agencies and attempting to manage Amazon internally, ",
            {
              t: "hl",
              text: "nothing clicked until we partnered with Olifant Digital"
            },
            ". Their strategy has driven a significant increase in sales and conversion rates. It's truly been a joy to work with them!”"
          ],
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a02067e1d533f68d74b23d3_jordan_elite_jumps__3x.webp",
          name: "Jordan Lindstrom",
          role: "CEO at Elite Jumps",
          to: "#"
        },
        {
          metric: "$688,406",
          label: "increase in yearly Amazon profit",
          howLabel: "What the review found:",
          how: "room to grow beyond branded search. Branded terms stayed funded while budget moved into category and competitor keywords, with bids set daily for each SKU against TACoS targets.",
          quote: [
            "“Olifant Digital ",
            {
              t: "hl",
              text: "rebuilt our Amazon channel and turned it into a real revenue and profit driver"
            },
            ". Their team is always one step ahead, proactively monitoring performance and making smart optimizations without us having to ask or micromanage.”"
          ],
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a02068076136c6d0cabe5c3_olivier_momma_ekter_3x.webp",
          name: "Olivier Momma",
          role: "Founder & Creative Director at Ekster",
          to: "#"
        }
      ],
      small: []
    },
    {
      type: "cta",
      title: "How your free PPC audit starts",
      text: "Three steps, no cost, and nothing changes in your account until you decide.",
      steps: [
        {
          n: "1",
          title: "Request your audit",
          text: "Answer a few questions about your brand, products and monthly ad spend. We tell you whether an audit makes sense."
        },
        {
          n: "2",
          title: "Share your ad data",
          text: "Give us access to your Amazon Ads console or send the report exports we list. We only read the data."
        },
        {
          n: "3",
          title: "Get your ranked plan",
          text: "A PPC specialist walks you through the findings and the first 30 days of changes on a debrief call."
        }
      ],
      guarantee: "Choose us to run your ads after the audit and the guarantee applies: if performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "After the audit: run it yourself or with us",
      cards: [
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC Management",
          text: "Your PPC specialist runs the plan every day and reports on profit every week.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/account-audit",
          title: "Amazon Account Audit",
          text: "Ads plus listings, catalog, margins and competitors in one free review.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "PPC, listings, inventory and account health run by your dedicated Amazon team.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Listing Optimization",
          text: "Product pages that convert the clicks your ads pay for.",
          more: "Learn more"
        }
      ]
    },
    {
      type: "faq",
      title: "Frequently asked questions",
      text: "Don’t see your question? Ask it when you request your free PPC audit.",
      items: [
        {
          q: "What does an Amazon PPC audit include?",
          a: "A review of your Sponsored Products, Sponsored Brands and Sponsored Display campaigns: campaign structure, match types, search terms that spend without selling, converting searches with no keyword of their own, placements, budgets that run out early, and the ACoS of every campaign against its product's break-even. You get the findings as a ranked plan with the evidence behind each one."
        },
        {
          q: "Is the Amazon PPC audit really free?",
          a: "Yes. There is no cost and no obligation, and you keep the plan whether or not you work with us."
        },
        {
          q: "What access do you need for the audit?",
          a: "Access to your Amazon Ads console, or the report exports we list: campaign, search term and placement reports. Product margins and stock levels make the findings more precise, so we ask for them if you are happy to share them."
        },
        {
          q: "Will you change anything in my account?",
          a: "No. During the audit we only read your data. Nothing in your campaigns, bids or budgets changes unless you later decide to work with us."
        },
        {
          q: "How long does the PPC audit take?",
          a: "Your free marketing plan follows a short call with our team. For the full PPC audit, we confirm the timing once we know the number of products, marketplaces and campaigns, then walk you through the findings on a debrief call."
        },
        {
          q: "How is the PPC audit different from your Amazon account audit?",
          a: "The PPC audit covers your advertising only. The Amazon account audit also reviews listings, catalog and account health, product margins and competitors. If you are not sure which you need, start with the PPC audit; we tell you if the findings point to problems outside your ads."
        },
        {
          q: "How do you decide that a search term is wasting money?",
          a: "We calculate clicks per sale for each product from your own data. A relevant term at about twice that number with no order is a candidate to cut. Clearly irrelevant terms are flagged right away, whatever their click count, and new tests that still need clicks are kept apart."
        },
        {
          q: "Can you audit the work of our current agency or in-house team?",
          a: "Yes. We review the account: structure, targeting, spend and results against your goals. Many brands use the audit as a second opinion before they decide what to change."
        },
        {
          q: "What happens after the audit?",
          a: "You can run the plan with your own team, or ask us to run it. If you hire us, the scope is set around your account. If performance does not improve in 60 days, we refund our management fees."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Ready to see where your ad budget goes?",
        text: "A PPC specialist reviews your campaigns and gives you a ranked plan, free and with no obligation.",
        button: {
          label: "Get your free PPC audit",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "See where your Amazon ad budget is wasted"
      ],
      text: "Answer a few questions and get your free PPC audit started. No obligation.",
      button: {
        label: "Get your free PPC audit",
        to: "/resources/free-marketing-plan"
      }
    }
  ],
  hero: {
    breadcrumbs: [
      {
        label: "Home",
        to: "/"
      },
      {
        label: "Services",
        to: "/services"
      },
      {
        label: "Amazon PPC Audit"
      }
    ],
    titleLines: [
      "Free Amazon PPC Audit That Shows",
      "Where Your Ad Budget Is Wasted"
    ],
    subtitle: "A PPC specialist reviews your Sponsored Products, Brands and Display campaigns and shows where spend leaks and which campaigns lose money.",
    ctaLabel: "Get your free PPC audit",
    ctaTo: "/resources/free-marketing-plan",
    note: "Free, no obligation. We never change anything in your account during the audit.",
    trust: [
      {
        src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba20860faf3892e18730_5-192w.webp",
        alt: "Rated 5.0 on Clutch",
        to: "https://clutch.co/profile/olifant-digital-full-service-amazon-agency",
        width: 120,
        height: 54
      },
      {
        src: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba222c1f2a17803e3c8b_amz-ads-badge-clean-192w.webp",
        alt: "Amazon Ads Partner",
        to: "https://advertising.amazon.com/partners/directory/details/amzn1.ads1.ma1.cyppp16t1fe16evnc2dtabdrh/Olifant-Digital-LLC",
        width: 96,
        height: 54
      }
    ],
    cases: [
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg",
        alt: "Wedge Guys logo",
        value: "$305,771",
        down: false,
        caption: [
          "Increase in Monthly",
          "Amazon Revenue"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5def93a9558e96f9d2be_coat-logo%201.svg",
        alt: "Coat Defense logo",
        value: "11.9% TACoS",
        down: false,
        caption: [
          "Amazon TACoS,",
          "Down from 16.4%"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a462ee93fb8a3fc1fe28708_hakalife%20logo.svg",
        alt: "HakaLife logo",
        value: "$75,216",
        down: false,
        caption: [
          "Increase in Monthly",
          "Amazon Revenue"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204ca9d1ead9c0cd79f7_matchabar.svg",
        alt: "MatchaBar logo",
        value: "$114,305",
        down: false,
        caption: [
          "Increase in Monthly",
          "Amazon Revenue"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a42b000882641ff8c186741_Vector%20(1).svg",
        alt: "Ekster logo",
        value: "$688,406",
        down: false,
        caption: [
          "Increase in Yearly",
          "Amazon Profit"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a43d9d118181615bcee9bda_bullstrap-logo.svg",
        alt: "Bullstrap logo",
        value: "85%",
        down: false,
        caption: [
          "Increase in Monthly",
          "Amazon Revenue"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a44f5b41598210c907281e7_Elitejumps%20logo.svg",
        alt: "Elite Jumps logo",
        value: "124%",
        down: false,
        caption: [
          "Increase in Amazon",
          "Revenue in 3 Months"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204c5330a288793dbe96_image%2010141%20(Traced).svg",
        alt: "Onsen Secret logo",
        value: "$95,934",
        down: false,
        caption: [
          "Increase in Monthly",
          "Amazon Revenue"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f77467a5608fe77adb2bc2_oneroot.svg",
        alt: "OneRoot logo",
        value: "40%",
        down: false,
        caption: [
          "Increase in Monthly",
          "Amazon Sales"
        ]
      },
      {
        to: "#",
        logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba23f865f5b0e56d90a6_chilemoy_390-166w.webp",
        alt: "CHILEMOY logo",
        value: "$192,814",
        down: false,
        caption: [
          "Monthly Amazon Revenue,",
          "from a $20K Start"
        ]
      }
    ],
    casesAll: {
      label: "See all 25 case studies",
      to: "/case-studies"
    }
  }
};

const AmazonPpcAudit = () => (
  <AmazonPage data={AMAZON_PPC_AUDIT_DATA} pageClass="az-ppc-audit" />
);

export default AmazonPpcAudit;