import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-ppc-management.css';

/* ==========================================================
   amazon-ppc-management
   Page content. The layout lives in AmazonSections.jsx and
   amazon-shared.css, so this file only holds the text, the
   links and the image urls.
   ========================================================== */
const AMAZON_PPC_MANAGEMENT_DATA = {
  sections: [
    {
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three problems that waste your Amazon ad spend",
      text: "How we fix each problem, using your account data and Olifant Digital’s research.",
      rows: [
        {
          title: "Spend leaks on search terms that never sell",
          bad: {
            label: "What holds brands back",
            lead: "Auto and broad campaigns left untouched keep paying for search terms that never sell.",
            body: "In the median account we manage, only about 5% of Sponsored Products spend goes to search terms with 10 or more clicks and no sale. Most search terms without a sale are new ones still collecting data."
          },
          good: {
            label: "How we fix it",
            lead: "Tight campaign structure, with proven terms moved to exact match and research kept in its own campaigns.",
            body: [
              "Each week your PPC specialist reviews search terms, expands exact-match targeting where the data supports it, and excludes irrelevant or unprofitable traffic when there is enough evidence. ",
              {
                t: "a",
                label: "Wedge Guys",
                to: "#"
              },
              " grew Amazon sales 391% with a 17% lower ACoS through a wider program of PPC and listing improvements."
            ]
          },
          card: {
            label: "",
            tag: "Olifant data",
            blocks: [
              {
                kind: "stat",
                big: "About 5%",
                text: "of Sponsored Products spend in the median account goes to search terms with 10+ clicks and no sale"
              }
            ],
            foot: {
              bold: "Proven waste is small. The bigger lever is moving proven terms to exact match and keeping research campaigns separate.",
              text: [
                "Source: Olifant Research, 66 Amazon ad accounts, September 2026. ",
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
          title: "Bids get cut where shoppers buy",
          bad: {
            label: "What holds brands back",
            lead: "When ACoS rises, bids get cut across the board, and the account drops out of the placement that sells best.",
            body: "In our accounts, top of search clicks converted 2.02x as often as product page clicks while costing only 1.29x as much, and top of search had the lower ACoS in 82% of accounts."
          },
          good: {
            label: "How we fix it",
            lead: "We bid by placement and fix click-through and conversion before we cut a bid.",
            body: [
              "We review placement bids and conversion data before moving budget. When a listing is limiting performance, we flag the issue and agree the next step. ",
              {
                t: "a",
                label: "Elite Jumps",
                to: "#"
              },
              " increased conversion 51% across optimized listings as part of a full-service program that grew Amazon revenue 124% in three months."
            ]
          },
          card: {
            label: "Conversion rate by placement",
            tag: "Olifant data",
            blocks: [
              {
                kind: "placement",
                head: [
                  "Placement",
                  "Conversion rate",
                  "ACoS"
                ],
                rows: [
                  {
                    n: "Top of search",
                    a: "26%",
                    top: true,
                    pct: 100.0,
                    v: "13.1%"
                  },
                  {
                    n: "Rest of search",
                    a: "36%",
                    top: false,
                    pct: 54.0,
                    v: "7.1%"
                  },
                  {
                    n: "Product pages",
                    a: "39%",
                    top: false,
                    pct: 42.0,
                    v: "5.5%"
                  }
                ]
              }
            ],
            foot: {
              bold: "Cut bids on top of search and you lose your best clicks.",
              text: [
                "Source: Olifant Research, 66 Amazon ad accounts, September 2026. ",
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
          title: "One ACoS target for all products",
          bad: {
            label: "What holds brands back",
            lead: "A single account-level ACoS target ignores that every product has a different margin.",
            body: "In our study of 66 Amazon ad accounts, ACoS ranged from 11% to 117%. The same 30% ACoS is profitable on one product and loses money on another."
          },
          good: {
            label: "How we fix it",
            lead: "We agree targets for each product around its margins, organic rankings, stock and role in the growth plan, then review ACoS, TACoS and profit together.",
            body: [
              "Your specialist decides when to reduce spend, keep testing or invest in organic rank, using each product’s target and stock position. ",
              {
                t: "a",
                label: "Coat Defense",
                to: "/case-studies/coat-defense-amazon"
              },
              " reduced TACoS from 16.4% to 11.9% through a broader Amazon growth program."
            ]
          },
          card: {
            label: "ACoS across 66 Amazon ad accounts",
            tag: "Olifant data",
            blocks: [
              {
                kind: "squares",
                runs: [
                  [
                    "g",
                    19
                  ],
                  [
                    "y",
                    30
                  ],
                  [
                    "r",
                    17
                  ]
                ]
              },
              {
                kind: "key",
                items: [
                  {
                    color: "#4f9a3a",
                    bold: "",
                    text: "19 under 25%"
                  },
                  {
                    color: "#FFD046",
                    bold: "",
                    text: "30 from 25% to 50%"
                  },
                  {
                    color: "#c0503a",
                    bold: "",
                    text: "17 above 50%"
                  }
                ],
                row: true
              },
              {
                kind: "ex",
                items: [
                  {
                    tone: "ok",
                    title: "Product A",
                    lines: [
                      "45% margin before ads",
                      "30% ACoS"
                    ],
                    result: "+15% profit per ad sale"
                  },
                  {
                    tone: "bad",
                    title: "Product B",
                    lines: [
                      "25% margin before ads",
                      "30% ACoS"
                    ],
                    result: "-5% loss per ad sale"
                  }
                ]
              }
            ],
            foot: {
              bold: "Every ASIN needs its own target ACoS.",
              text: [
                "Product A and B are an illustration. Source: Olifant Research, 66 Amazon ad accounts, September 2026. ",
                {
                  t: "a",
                  label: "Read the study",
                  to: "/blog/amazon-ads-benchmarks"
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
        "An Amazon PPC agency that takes ownership of your ad performance and profit"
      ],
      text: "We set the targets with you, run your ads every day and report on profit every week.",
      items: [
        {
          value: "$100M+",
          label: "Annual client revenue we manage"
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
          value: "98%",
          label: "Client retention rate"
        }
      ]
    },
    {
      type: "founders",
      eyebrow: "Client success stories",
      title: "Hear it from the founders",
      text: "Brand owners on what changed after they started with us.",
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
      eyebrow: "Our process",
      title: "How we manage your Amazon PPC",
      text: "We keep what already works and build on top of it. Then we cut wasted spend and move budget to the search terms and placements that sell.",
      setupTag: "First 7 days: audit and priorities",
      setup: [
        {
          n: "1",
          title: "PPC audit and plan",
          text: "We review campaigns, search terms and placements, identify wasted spend and missed opportunities, and agree product-level targets around margins, organic rankings and stock.",
          incLabel: "What’s included:",
          bullets: [
            "Every campaign, search term and placement reviewed",
            "Wasted spend and missed keywords flagged",
            "You see the full PPC plan before you sign"
          ]
        },
        {
          n: "2",
          title: "Build on what works",
          text: "Campaigns and keywords that already sell at a good ACoS stay as they are, and we build on top of them. We restructure only the spend that doesn't sell and launch the keywords the audit found.",
          incLabel: "What’s included:",
          bullets: [
            "What already works kept and scaled",
            "Proven search terms expanded into exact-match targeting where appropriate",
            "Research campaigns kept separate"
          ]
        }
      ],
      loopTag: "Then every day and every week",
      loop: [
        {
          n: "3",
          title: "Daily bid optimization",
          text: "Your PPC specialist optimizes your ad account daily with Olifant AI and decides which bid, budget, placement and keyword changes to make.",
          incLabel: "What’s included:",
          bullets: [
            "Bids, budgets and placements reviewed daily",
            "Spend decisions based on each product’s targets, ranking goals and stock",
            "Lower bids in the hours buyers don't convert"
          ]
        },
        {
          n: "4",
          title: "Search term harvesting",
          text: "Each week we review search terms, expand targeting where the data supports it, and exclude irrelevant or unprofitable traffic when there is enough evidence.",
          incLabel: "What’s included:",
          bullets: [
            "Search term reports read every week",
            "Converting terms moved to exact match",
            "Negative targeting based on relevance, conversion evidence and product economics"
          ]
        },
        {
          n: "5",
          title: "Sponsored Brands, Sponsored Display and Amazon DSP",
          text: "We use Sponsored Brands, Sponsored Display and Amazon DSP for the goals they fit, from reaching new customers to re-engaging previous shoppers. Your specialist selects the formats and audiences around your plan.",
          incLabel: "What’s included:",
          bullets: [
            "Sponsored Brands for new-to-brand reach",
            "Sponsored Display and Amazon DSP prospecting and retargeting",
            "Results reviewed against each format’s role and your revenue or profit goal"
          ]
        },
        {
          n: "6",
          title: "Weekly profit report",
          text: "Every week you see what we changed, why, and what it did to ACoS, TACoS and profit.",
          incLabel: "What’s included:",
          bullets: [
            "True net profit per product, after fees and ads",
            "ACoS and TACoS against the targets set with you",
            "Next steps, agreed with you on our calls"
          ]
        }
      ],
      pills: [
        "Search term data",
        "Proven keywords",
        "New customers",
        "Next week's plan"
      ],
      hub: "Growth Engine"
    },
    {
      type: "market",
      eyebrow: "Where we work",
      title: "Amazon PPC for Seller and Vendor Central",
      text: "Specialist-led campaign management, adapted to your account type and the Amazon marketplace you want to grow.",
      cards: [
        {
          badge: "3P sellers",
          title: "Seller Central",
          text: "We manage Sponsored Products, Sponsored Brands and Sponsored Display for eligible FBA and FBM brands, with product-level targets agreed around margins, rankings and stock."
        },
        {
          badge: "1P vendors",
          title: "Vendor Central",
          text: "Brands selling wholesale to Amazon. We run Sponsored Ads and Amazon DSP for your 1P catalog and report on the sales and profit they drive."
        },
        {
          badge: "Every region",
          title: "International marketplaces",
          text: "We also manage campaigns in other Amazon marketplaces, including the UK, Germany, France, Canada and Australia, with keywords and campaign plans adapted to each market."
        }
      ]
    },
    {
      type: "tech",
      eyebrow: "Olifant AI",
      title: "Experienced Amazon PPC specialists make the decisions. Olifant AI supports their analysis.",
      text: [
        "Your PPC specialist reviews your Sponsored Products, Brands and Display data daily with ",
        {
          t: "a",
          label: "Olifant AI",
          to: "/tech"
        },
        ", then decides what to change and carries out the work."
      ],
      images: [
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp"
      ],
      topLabel: "Tech",
      topText: "Daily account analysis",
      youText: "You are here!",
      youArrow: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
      bottomLabel: "Talent",
      bottomText: "Performance-driven execution",
      mobile: [
        {
          title: "Tech",
          text: "Daily account analysis",
          you: false
        },
        {
          title: "You are here",
          text: "Your brand, your goals and your data",
          you: true
        },
        {
          title: "Talent",
          text: "Performance-driven execution",
          you: false
        }
      ]
    },
    {
      type: "team",
      eyebrow: "Your team",
      title: "Meet your dedicated Amazon PPC team",
      text: "A dedicated team on your ads from day one, every specialist with 7+ years of Amazon experience.",
      cards: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Account manager",
          text: "Owns your plan and targets. Your main point of contact, reachable any day in Slack or on a call."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          title: "PPC manager",
          text: "Runs your Sponsored Products, Brands, Display and DSP campaigns. Reviews your account daily with Olifant AI and decides where to test, cut spend or scale."
        }
      ]
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital as their Amazon PPC agency",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Profit-first strategy",
          text: "Product-level targets reflect margins, organic rankings and stock. We keep and scale what works, and change what is holding growth back."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Research-led decisions",
          text: [
            "Our study of 66 Amazon ad accounts across 11 marketplaces found Sponsored Products conversion rates of 13.1% at top of search and 5.5% on product pages. ",
            {
              t: "a",
              label: "Read the study",
              to: "#"
            }
          ]
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Daily optimization",
          text: "Specialists review performance daily and search terms weekly, then make changes based on the evidence and your product-level plan."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Month to month",
          text: "No long-term contract. 98% client retention, earned with results every month."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "Typical PPC agency",
          "Hiring in house",
          "PPC software"
        ],
        rows: [
          {
            label: "How you pay",
            cells: [
              "From $2,000/month, no % of ad spend",
              "Often a % of ad spend, so the fee grows with your budget",
              "A full-time salary, plus tools and training",
              "A monthly subscription, often tiered by ad spend, plus your team’s time to run it"
            ]
          },
          {
            label: "Who runs your ads",
            cells: [
              "A dedicated PPC manager and account manager, each with 7+ years on Amazon",
              "Often one account manager split across many clients",
              "One person, with no cover for holidays or sick days",
              "You or your team. The software changes bids by rules you set"
            ]
          },
          {
            label: "ACoS targets",
            cells: [
              "Set by product, considering margin, organic rank and stock",
              "Often one target for the whole account",
              "Depends on the hire",
              "Rules you configure, usually by campaign"
            ]
          },
          {
            label: "Optimization",
            cells: [
              "Specialist-led daily account review and weekly search-term work",
              "Often weekly or monthly",
              "Depends on the workload",
              "Automated bid changes, often hourly, within your rules"
            ]
          },
          {
            label: "Data behind decisions",
            cells: [
              "Olifant Digital’s research across 66 Amazon ad accounts, plus your own data",
              "The agency's own experience",
              "Your account only",
              "Your account data and the vendor’s algorithm"
            ]
          },
          {
            label: "Reporting",
            cells: [
              "Weekly profit report with true net profit per product, ACoS and TACoS",
              "Often a monthly sales and ACoS report",
              "Whatever you build in house",
              "Dashboards you read and act on yourself"
            ]
          },
          {
            label: "Contract",
            cells: [
              "Month to month",
              "6 to 12 month contracts are common",
              "Hiring, onboarding and notice periods",
              "Monthly or annual plans"
            ]
          },
          {
            label: "Guarantee",
            cells: [
              "If performance does not improve in 60 days, we refund our management fees.",
              "Rare",
              "None",
              "None on results"
            ]
          }
        ]
      }
    },
    {
      type: "stories",
      title: "What changed in our clients' Amazon ads",
      text: "The PPC change behind each result, in the founders' own words. Results come from broader Amazon programs.",
      featured: [
        {
          metric: "16.4% → 11.9%",
          label: "Amazon TACoS since March 2026",
          howLabel: "What changed:",
          how: "in week one, $525 of wasted search terms became negatives and bids were cut 50% on category keywords at 90.7% ACoS. Budget then moved from product pages to top of search.",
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
          howLabel: "What changed:",
          how: "broad-match waste was removed, every campaign was rebuilt around the highest-converting keywords, and each product got its own TACoS target.",
          quote: "“They have a full team, and everyone knows their role and responsibility. They're active in the latest technology and look to streamline their operations as well as our own.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp",
          name: "Brian Dalton",
          role: "Founder at Wedge Guys",
          to: "#"
        },
        {
          metric: "+124%",
          label: "Amazon revenue in 3 months",
          howLabel: "What changed:",
          how: "broad-match keywords that wasted budget were cut before any spend was scaled, then budget moved to low-competition terms with high buying intent.",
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
          howLabel: "What changed:",
          how: "branded search stayed funded while more budget went to category and competitor keywords, with bids adjusted daily for each SKU against TACoS targets.",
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
      small: [
        {
          stars: true,
          heading: "Ad spend controlled at 9.6x growth",
          howLabel: "What changed:",
          how: "trial-and-error campaigns were replaced with a structured system, and budget was managed against a TACoS target for each product.",
          quote: [
            "“Olifant Digital runs ad operations across all our brands and builds all of our listing content, from titles, bullets, and descriptions to A+, branding, and store design. Sales are up, ad spend is controlled, and our ",
            {
              t: "hl",
              text: "conversion rate, ROAS, and organic rankings have all improved"
            },
            ".”"
          ],
          img: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a465cd89a12555b7b268810_Chilemoy%20client%20img.webp",
          name: "Francisco Lobeira",
          role: "CEO at CHILEMOY",
          to: "#"
        },
        {
          stars: true,
          heading: "Scaling while protecting margins",
          howLabel: "What changed:",
          how: "branded spend was optimized first, then campaigns expanded into category and competitor keywords with bids set for each ASIN.",
          quote: "“They're always optimizing for the bottom line, which is something that other agencies don't do, and they're incentivized properly around that.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp",
          name: "Claudio Conte",
          role: "Co-Founder & CEO at Bullstrap",
          to: "#"
        },
        {
          stars: true,
          heading: "Bids tied to live inventory",
          howLabel: "What changed:",
          how: "bids followed live stock levels and TACoS targets, so sales and margins held through stock shortages.",
          quote: [
            "“Their deep understanding of e-commerce marketing helped us to ",
            {
              t: "hl",
              text: "increase our sales in Canada and expand into Japan"
            },
            ". I highly recommend Olifant Digital to any brand looking to grow in super competitive markets.”"
          ],
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cfd8112d7df271806c_img-5.webp",
          name: "Kevin Park",
          role: "CEO at OneRoot",
          to: "#"
        }
      ]
    },
    {
      type: "cta",
      title: "How an Amazon PPC engagement starts",
      text: "Before you pay anything, you see what we would change in your ads, who would run them and what it costs.",
      steps: [
        {
          n: "1",
          title: "Tell us about your ads",
          text: "Share your brand, your products, your monthly ad spend and what is not working in your campaigns. We tell you whether we can help."
        },
        {
          n: "2",
          title: "Get your PPC plan",
          text: "You get the first changes we would make in your campaigns, the scope of work, the team and the monthly fee."
        },
        {
          n: "3",
          title: "Meet your PPC manager",
          text: "Talk to the PPC manager and account manager who would run your ads before you sign. Once you agree, the first 7 days go to the audit and priorities."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair PPC with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "PPC, listings, catalog and account health run by your dedicated Amazon team.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Listing Optimization",
          text: "Titles, images, bullets and A+ rebuilt around the keywords that convert.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/seo",
          title: "Amazon SEO",
          text: "Organic rank on the keywords that drive profitable sales.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/product-launch",
          title: "Product Launch",
          text: "New ASINs launched with the ads, listings and reviews to rank fast.",
          more: "Learn more"
        }
      ]
    },
    {
      type: "faq",
      title: "Frequently asked questions",
      text: "Don’t see your question? We’ll cover it during your free Amazon marketing plan.",
      items: [
        {
          q: "What is included in your Amazon PPC management?",
          a: "Strategy, keyword research, campaign optimization, daily account review, weekly search-term work and a weekly profit report. We manage Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP, with the formats and product-level targets agreed in your plan around margins, organic rankings and stock. We keep and scale what already works in your account."
        },
        {
          q: "Will you rebuild our whole Amazon PPC account?",
          a: "No. Campaigns, keywords and bids that already bring profitable sales stay as they are, and we build on top of them. We change only the parts that waste spend or miss sales. Every change shows up in the weekly report with the reason behind it."
        },
        {
          q: "Do you offer Amazon advertising management beyond Sponsored Products?",
          a: "Yes. We manage Sponsored Products, Sponsored Brands and Sponsored Display, alongside Amazon DSP for brands with a media budget from $10,000 per month. These can support new-customer acquisition as well as retargeting. Your specialist chooses the formats and audiences, and measures them against their role in your revenue or profit goal. Olifant AI supports Seller Central Sponsored Ads analysis, not Vendor Central or DSP."
        },
        {
          q: "How much does Amazon PPC management cost?",
          a: [
            "Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. Compare all 3 ways to work with us on our ",
            {
              t: "a",
              label: "pricing page",
              to: "/pricing"
            },
            "."
          ]
        },
        {
          q: "What ACoS should we target?",
          a: [
            "It depends on each product’s margin, organic rankings, stock and role in your plan. ",
            {
              t: "a",
              label: "Olifant Digital’s research",
              to: "/resources/research"
            },
            " across 66 Amazon ad accounts found ACoS ranging from 11% to 117%, with a median of 34%, so a benchmark is not a target for every brand. We calculate break-even economics, agree product-level targets with you, and review ACoS alongside TACoS and profit."
          ]
        },
        {
          q: "How fast will we see results?",
          a: "We start with an audit and priorities in the first 7 days, preserving campaigns that already work. The timing of results depends on your starting point, margins, competition and stock. Elite Jumps grew Amazon revenue 124% in three months through a full-service program. That is one client's result, and timelines differ by account."
        },
        {
          q: "Can you manage Amazon PPC in other marketplaces?",
          a: "Yes. We manage Amazon ads in the US and other marketplaces, including Canada, the UK, Europe, Japan and Australia, with keyword research and campaigns adapted to each market. OneRoot expanded into Japan with us and launched profitably. We agree the marketplaces and any listing-localization work in your scope."
        },
        {
          q: "What if we already have an internal Amazon PPC team?",
          a: "We can work alongside your internal team. We agree who owns each part of the account, preserve what works, and add specialist analysis, Olifant Digital’s research and weekly profit reporting. If your team wants guidance only, consulting is also available."
        },
        {
          q: "How does your 60-day management-fee refund work?",
          a: "If performance does not improve in 60 days, we refund our management fees. Performance is measured against the goal we agree in your plan, revenue or profit."
        }
      ]
    },
    {
      type: "final",
      titleLines: [
        "See what Amazon PPC could add to your profit"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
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
        label: "Amazon PPC"
      }
    ],
    titleLines: [
      "Amazon PPC Management Services That",
      "Turn Wasted Ad Spend Into Profit"
    ],
    subtitle: [
      "Your PPC specialist manages Sponsored Products, Brands and Display for each product from its margin, rankings and stock, and uses ",
      {
        t: "a",
        label: "Olifant AI",
        to: "/tech"
      },
      " for analysis while owning every change."
    ],
    ctaLabel: "Get your free marketing plan",
    ctaTo: "/resources/free-marketing-plan",
    note: "Free and no obligation.",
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
        logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba23f865f5b0e56d90a6_chilemoy_390-166w.webp",
        alt: "CHILEMOY logo",
        value: "$192,814",
        down: false,
        caption: [
          "Monthly Amazon Revenue,",
          "from a $20K Start"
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
      }
    ],
    casesAll: {
      label: "See all 25 case studies",
      to: "/case-studies"
    }
  }
};

const AmazonPpcManagement = () => (
  <AmazonPage data={AMAZON_PPC_MANAGEMENT_DATA} pageClass="az-ppc-management" />
);

export default AmazonPpcManagement;