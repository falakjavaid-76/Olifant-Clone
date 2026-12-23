import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-account-management.css';

/* ==========================================================
   amazon-account-management.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_ACCOUNT_MANAGEMENT_DATA = {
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
        label: "Amazon Account Management"
      }
    ],
    titleLines: [
      "Full-Service Amazon Account Management Agency",
      "Built Around Your Revenue and Profit"
    ],
    subtitle: [
      "Your Amazon team runs PPC, listings, A+ content, promotions, inventory and account health, with a ",
      {
        t: "a",
        label: "research-backed plan",
        to: "/resources/research"
      },
      " built on each product's margin, rankings and stock."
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
      label: "See our Amazon results",
      to: "/case-studies",
      pre: ""
    }
  },
  sections: [
    {
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three problems that cap your Amazon growth",
      text: "How we fix each problem, with data from Olifant Research.",
      rows: [
        {
          title: "No product-level strategy",
          bad: {
            label: "What holds brands back",
            lead: "When an account is run as one blended number, nobody can say which products make money and which lose it.",
            body: "Different margins, competition and stock levels call for different priorities. A product with strong demand may need more visibility; another may need better content or a smaller ad budget."
          },
          good: {
            label: "How we fix it",
            lead: "A plan for every product, based on its margin, organic rank and stock, with revenue, profit and TACoS targets agreed with you.",
            body: [
              "We track net profit per product after fees and ad spend and review the plan with you on our regular calls. That's how we tripled ",
              {
                t: "a",
                label: "Onsen Secret's",
                to: "#"
              },
              " Amazon profit while adding $95,934 in monthly revenue."
            ]
          },
          card: {
            label: "ONE ACCOUNT, TEN PRODUCTS, SAME BUDGET FOR EACH",
            tag: "",
            blocks: [
              {
                kind: "acctBars",
                top: "What the account report shows",
                totalTitle: "Account total: profitable",
                totalSub: "one blended number, looks healthy",
                mid: "The same account, product by product",
                bars: [
                  {
                    h: 83,
                    c: "#CC9900"
                  },
                  {
                    h: 72,
                    c: "#CC9900"
                  },
                  {
                    h: 20,
                    c: "#504840"
                  },
                  {
                    h: 15,
                    c: "#504840"
                  },
                  {
                    h: 12,
                    c: "#504840"
                  },
                  {
                    h: 10,
                    c: "#504840"
                  },
                  {
                    h: 7,
                    c: "#504840"
                  },
                  {
                    h: 0,
                    d: 12
                  },
                  {
                    h: 0,
                    d: 16
                  },
                  {
                    h: 0,
                    d: 22
                  }
                ],
                legend: [
                  {
                    c: "#CC9900",
                    t: "2 make the profit"
                  },
                  {
                    c: "#504840",
                    t: "5 barely break even"
                  },
                  {
                    c: "#E9E2D0",
                    t: "3 lose money"
                  }
                ]
              }
            ],
            foot: {
              bold: "The blended number says the account is fine. Product by product, two ASINs pay for the other eight.",
              text: "Illustrative product-level example from Olifant Digital audits."
            }
          }
        },
        {
          title: "Wasted PPC spend",
          bad: {
            label: "What holds brands back",
            lead: "Auto and broad campaigns left untouched since launch keep paying for search terms that never sell.",
            body: "Every wasted click costs money: the median CPC in our US accounts is $1.13."
          },
          good: {
            label: "How we fix it",
            lead: "Daily bid and negative-keyword optimization, with budget moved to the exact-match terms that sell.",
            body: [
              "In the accounts we manage, search terms with 10+ clicks and no sale take under 5% of spend. Every ASIN gets its own target ACoS based on its margin. For ",
              {
                t: "a",
                label: "Wedge Guys",
                to: "#"
              },
              " that meant 391% more sales at a 17% lower ACoS."
            ]
          },
          card: {
            label: "WHERE $100 OF SPONSORED PRODUCTS SPEND GOES",
            tag: "",
            blocks: [
              {
                kind: "spendDots",
                big: "$55",
                helper: "goes to search terms with no sale yet that month.",
                text: "Most of it sits on search terms with 1 or 2 clicks, still being tested.",
                cpcTitle: "And clicks aren't cheap",
                cpcs: [
                  {
                    v: "$1.13",
                    l: "median US CPC"
                  },
                  {
                    v: "$1.76",
                    l: "under $2.5K/mo spend"
                  }
                ],
                src: "Olifant Digital data, US accounts, September 2026",
                yellow: 55,
                legend: [
                  {
                    c: "#504840",
                    t: "spend on search terms that sell."
                  },
                  {
                    c: "#FFD046",
                    t: "spend on search terms with no sale yet."
                  }
                ]
              }
            ],
            foot: null
          }
        },
        {
          title: "Listings that don't convert",
          bad: {
            label: "What holds brands back",
            lead: "Every click you pay for lands on a listing, and a listing built once and never A/B tested keeps losing buyers.",
            body: "Split variations and suppressed ASINs send part of your paid traffic to pages that convert below what they could."
          },
          good: {
            label: "How we fix it",
            lead: "We own the whole listing and the catalog behind it: images, A+, video, A/B tests and suppressions.",
            body: [
              "Your catalog manager fixes variations and suppressions while your creative and CRO specialist tests images and A+ in Manage Your Experiments. ",
              {
                t: "a",
                label: "Elite Jumps'",
                to: "#"
              },
              " listings converted 51% better, part of a 124% revenue increase in three months."
            ]
          },
          card: {
            label: "SAME AD SPEND, SAME 1,000 SHOPPERS, TWO LISTINGS",
            tag: "",
            blocks: [
              {
                kind: "abtest",
                up: "+51%",
                a: {
                  title: "Built once, never tested",
                  shoppers: "1,000 shoppers",
                  orders: "100",
                  note: "10% convert (example rate)"
                },
                b: {
                  title: "Same listing after A/B testing",
                  shoppers: "1,000 shoppers",
                  orders: "151",
                  note: "15.1% convert, hero image, title, bullets, A+"
                }
              }
            ],
            foot: {
              bold: "Same shoppers, same ad spend, 51 more orders.",
              text: "Source: Elite Jumps case study (+51% conversion rate). 10% starting rate is an example."
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "An Amazon account management agency that reports on profit every week"
      ],
      text: "We set the targets with you, run your account every day and report on profit every week.",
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
          label: "Years on Amazon, every specialist"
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
          to: "https://vimeo.com/1010185377",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp",
          alt: "Adriano Bordoli, CEO at Balanced Tiger, video testimonial",
          badge: "+171% Monthly Amazon Revenue",
          name: "Adriano Bordoli",
          role: "CEO at Balanced Tiger"
        },
        {
          to: "https://vimeo.com/1012316522",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img.webp",
          alt: "Jordan Lindstrom, CEO at Elite Jumps, video testimonial",
          badge: "+124% Monthly Amazon Revenue",
          name: "Jordan Lindstrom",
          role: "CEO at Elite Jumps"
        },
        {
          to: "https://vimeo.com/1014287800",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img.webp",
          alt: "Graham Fortgang, Co-Founder at Matchabar, video testimonial",
          badge: "+$114,305 Monthly Amazon Revenue",
          name: "Graham Fortgang",
          role: "Co-Founder at MatchaBar"
        }
      ]
    },
    {
      type: "services",
      eyebrow: "What we do",
      titleLines: [
        "Everything your Amazon account needs"
      ],
      text: "PPC, listings and A+ content, promotions, inventory planning and Seller Central cases, led by a product-level strategy and your revenue and profit goals.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab520665a2b184a8ee75ea0_Target.svg",
          title: "Amazon marketing strategy",
          text: "We research demand, competitors, pricing and keywords for each product, then review margins, organic rank and stock. Together, we set revenue and profit targets and decide which products to push, improve or hold back."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab520665a2b184a8ee75e87_PresentationChart.svg",
          title: "Amazon PPC management",
          text: "Your PPC specialist reviews your Seller Central ad account daily with Olifant AI, keeps and scales what works, cuts waste and launches campaigns for converting search terms not yet targeted. Budgets reflect each product's margin, stock and ranking goals."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab5204d4fe8f5d1b112517b_ListMagnifyingGlass.svg",
          title: "Amazon SEO and listing optimization",
          text: "We combine converting search terms with competitor and keyword research to improve titles, images, bullet points and backend keywords. We track conversion and organic rank to see which changes help each product grow."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab5204d48cb4382230d8e85_Layout.svg",
          title: "A+ content creation and optimization",
          text: "Ads bring traffic. Content closes the sale. We build A+ pages that answer a shopper's objections before they scroll past, so more of the traffic you pay for buys."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab5205b2b886c736830b249_Sliders.svg",
          title: "Amazon conversion rate optimization",
          text: "We analyze pricing, imagery, copy and reviews, then A/B test everything that stands between a shopper and a purchase. Each lift compounds: every click, from ads or organic, is worth more."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab5205bbd10b2ad09afb0af_Package.svg",
          title: "Inventory planning, catalog and account health",
          text: "We review stock cover and replenishment priorities, adjust growth plans to available inventory, fix catalog and variation issues, and manage Seller Central cases and eligible reimbursement claims. Account health issues are flagged and followed through with Amazon."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab5204d175e968dbebdaea5_Database.svg",
          title: "Amazon profit tracking",
          text: "We track true net profit per product, after fees, ads and returns, and send you a weekly update on profit, ACoS and TACoS. Every bid, budget and scaling decision runs on those numbers."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ab5204d4d1a4bfc9da4636b_GlobeSimple.svg",
          title: "Promotions and pricing strategy",
          text: "We plan coupons, deals and promotional pricing around your margins, stock and sales calendar. Campaigns and listing content support the offer, and we review its effect on revenue and profit."
        }
      ],
      icons: true,
      bg: "cream"
    },
    {
      type: "process",
      eyebrow: "Our process",
      title: "How we scale your Amazon account",
      text: "We keep what already works and build on top of it. Then we cut wasted spend and rebuild listings around the keywords that convert, so revenue and profit grow together.",
      setupTag: "First 7 days: set up once",
      setup: [
        {
          n: "1",
          title: "Audit and marketing plan",
          text: "We audit every listing, campaign and competitor, find the keywords that spend without selling, and set a revenue, profit and TACoS target for each product.",
          incLabel: "What’s included:",
          bullets: [
            "Every campaign, listing and competitor reviewed",
            "Keywords and campaigns that bleed money flagged",
            "You see the full marketing plan before you sign"
          ]
        },
        {
          n: "2",
          title: "Build on what works",
          text: "We pause only the spend the audit flagged, launch the keywords it found, and track profit for every product.",
          incLabel: "What’s included:",
          bullets: [
            "What already works kept and scaled",
            "Wasted spend paused, proven keywords launched",
            "A target ACoS for every ASIN, based on its margin"
          ]
        }
      ],
      loopTag: "Then every day and every week",
      loop: [
        {
          n: "3",
          title: "Daily PPC optimization",
          text: "Your PPC specialist reviews your Seller Central ad data daily with Olifant AI, then prioritizes bid, budget and keyword changes around each product's margin, stock and agreed targets.",
          incLabel: "What’s included:",
          bullets: [
            "Bids, budgets and search terms reviewed daily",
            "Budget moved to the terms that sell and push organic rank",
            "Spend reviewed against product targets, stock and ranking goals"
          ]
        },
        {
          n: "4",
          title: "Listings, A+, promotions and inventory",
          text: "We improve titles, images, bullets and A+ using keyword and customer research, coordinate promotions with stock, and manage catalog issues and Seller Central cases.",
          incLabel: "What’s included:",
          bullets: [
            "Titles, bullets, images and A+ rebuilt and A/B tested",
            "Stock planning, catalog and variation fixes",
            "Account health flags and Seller Central cases followed through"
          ]
        },
        {
          n: "5",
          title: "Organic rank and market share",
          text: "We choose ranking keywords for each product, align PPC and listing changes, and track organic visibility alongside total sales, TACoS and profit.",
          incLabel: "What’s included:",
          bullets: [
            "Ranking keywords picked for every product",
            "Rank and market share tracked in Brand Analytics",
            "Organic sales tracked alongside ad sales and total profit"
          ]
        },
        {
          n: "6",
          title: "Weekly profit report",
          text: "Budgets scale on each product's profitability. Every week you see what we changed, why, and what it did to your profit.",
          incLabel: "What’s included:",
          bullets: [
            "True net profit per product, after fees, ads and returns",
            "Revenue, profit and TACoS against the targets set with you",
            "Next steps, agreed with you on our calls"
          ]
        }
      ],
      pills: [
        "Converting keywords",
        "More orders",
        "Rank & profit",
        "Next week's plan"
      ],
      hub: "Growth Engine"
    },
    {
      type: "services",
      eyebrow: "Where we work",
      titleLines: [
        "Amazon management for how and where you sell"
      ],
      text: "The same team and the same process, adjusted to how you sell and where.",
      cards: [
        {
          tag: "3P sellers",
          title: "Seller Central",
          text: "FBA and FBM brands that own their listings and their pricing. We run advertising, listings, inventory planning and account health inside Seller Central from day one."
        },
        {
          tag: "1P vendors",
          title: "Vendor Central",
          text: "Brands selling wholesale to Amazon. We manage Sponsored Ads, A+ and Brand Store, and handle the retail-side detail pages, catalog and content Amazon controls."
        },
        {
          tag: "Other marketplaces",
          title: "International marketplaces",
          text: "Our main focus is growing your chosen Amazon market. For brands selling in other marketplaces, we adapt keywords, content and campaigns to local demand and product economics."
        }
      ],
      icons: false
    },
    {
      type: "tech",
      eyebrow: "Olifant AI",
      title: "Amazon specialists review your account daily with Olifant AI",
      text: "Your Amazon specialists review ads, search terms, budgets, TACoS and organic versus ad sales in Olifant AI every day and update your product plan.",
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
      title: "Meet your dedicated Amazon team",
      text: "A dedicated Amazon team on your account from day one, every specialist with 7+ years of Amazon experience.",
      cards: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Account manager",
          text: "Owns your plan and targets. Your main point of contact, reachable any day in Slack or on a call."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          title: "PPC specialist",
          text: "PPC structure, keyword ranking and budget allocation. Reviews Olifant AI's suggestions daily and makes the changes, pushing budget to the keywords that drive profitable sales and rank."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          title: "Listing and SEO specialist",
          text: "Keyword research, titles, bullets, backend and A+. Rebuilds every listing around the terms that proved they convert, product by product."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          title: "Creative and CRO specialist",
          text: "Image and A+ tests, copy, pricing and review analysis. Runs the A/B tests that lift conversion, so every click you pay for is worth more."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          title: "Catalog manager",
          text: "Catalog structure, flat files, inventory planning and account health. Manages variation fixes and Seller Central cases, and flags stock risks so your growth plan reflects available inventory."
        }
      ]
    },
    {
      type: "stories",
      title: "Client stories",
      text: "Every quote links to the full case study behind it.",
      featured: [
        {
          metric: "+391%",
          label: "Amazon sales, with 17% lower ACoS",
          quote: "“They have a full team, and everyone knows their role and responsibility. They're active in the latest technology and look to streamline their operations as well as our own.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp",
          name: "Brian Dalton",
          role: "Founder at Wedge Guys",
          to: "#"
        },
        {
          metric: "$688,406",
          label: "increase in yearly Amazon profit",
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
        },
        {
          metric: "16.4% → 11.9%",
          label: "Amazon TACoS since March 2026",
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
          metric: "+40%",
          label: "monthly Amazon revenue, plus a launch in Japan",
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
      ],
      small: [
        {
          stars: true,
          heading: "Sales up, ad spend controlled",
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
          heading: "Nothing clicked until Olifant",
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
          stars: true,
          heading: "Scaling while protecting margins",
          quote: "“They're always optimizing for the bottom line, which is something that other agencies don't do, and they're incentivized properly around that.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp",
          name: "Claudio Conte",
          role: "Co-Founder & CEO at Bullstrap",
          to: "#"
        }
      ]
    },
    {
      type: "cta",
      title: "How we start working together",
      text: "Before you pay us anything, you'll know what we'd do, which team would run your account, and what it costs.",
      steps: [
        {
          n: "1",
          title: "Apply for a marketing plan",
          text: "Fill out a short application: your brand, your goals, and where you're stuck. We review it and tell you whether we can help."
        },
        {
          n: "2",
          title: "Receive your marketing plan",
          text: "We build a plan for your brand: the exact scope of work, the team who'll run it, and the monthly fee."
        },
        {
          n: "3",
          title: "Meet your team and execute",
          text: "Meet the people who'll run your account day to day before you sign anything. Once aligned, we start with the highest-impact work first."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Go deeper on one part of your Amazon account",
      cards: [
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Brands and Display run daily against a target ACoS per ASIN.",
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
          to: "/amazon-services/brand-management",
          title: "Brand Management",
          text: "Brand Registry, Brand Store, catalog control and protection for your listings.",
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
          q: "What does full Amazon account management include?",
          a: "Full-service Amazon management covers product strategy, PPC, SEO and listings, A+ content, promotions, inventory planning, catalog issues and Seller Central cases. Your dedicated Amazon team agrees the targets with you, handles the work and shares weekly updates on Slack or email."
        },
        {
          q: "Who is Olifant Digital a good fit for?",
          a: "Brands selling on Amazon that want a dedicated team to manage the whole account, and brands with proven demand on their own store preparing to launch on Amazon. Brands under $20,000/month on Amazon start with consulting, unless they already have strong own-store or social demand. Your free marketing plan helps us recommend the right scope."
        },
        {
          q: "How much does Amazon account management cost?",
          a: [
            "Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. We confirm the scope and fee in your plan before you sign. Contracts are month to month. ",
            {
              t: "a",
              label: "See full pricing",
              to: "/pricing"
            }
          ]
        },
        {
          q: "Do you work with Seller Central and Vendor Central?",
          a: "Yes, both. Seller Central (3P) for brands that own their listings and pricing, Vendor Central (1P) for brands selling wholesale to Amazon, and hybrid accounts running both."
        },
        {
          q: "How does full-service Amazon management differ from PPC management?",
          a: "Amazon PPC management focuses on your advertising. Full-service management adds product strategy, listing optimization and A+ content, promotions, inventory planning, catalog fixes and Seller Central cases. Your account manager coordinates that work around your revenue and profit goals."
        },
        {
          q: "How does the 60-day refund work?",
          a: "Performance is measured against the goal we agree in your plan, revenue or profit. If performance does not improve in 60 days, we refund our management fees."
        },
        {
          q: "What Amazon results have you achieved for clients?",
          a: "Published Amazon case studies include $688,406 added in yearly Amazon profit for Ekster, 391% Amazon sales growth with a 17% lower ACoS for Wedge Guys, and 124% Amazon revenue growth in three months for Elite Jumps. The case studies explain the work behind each result. Your plan sets goals based on your own account."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Ready to scale your brand on Amazon?",
        text: "You'll know what we changed, why, and what it did to your profit, every week.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "See what Amazon could add to your profit"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonAccountManagement = () => (
  <AmazonPage data={AMAZON_ACCOUNT_MANAGEMENT_DATA} pageClass="az-account-management" />
);

export default AmazonAccountManagement;