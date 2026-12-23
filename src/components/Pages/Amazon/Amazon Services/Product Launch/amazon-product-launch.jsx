import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-product-launch.css';

/* ==========================================================
   amazon-product-launch.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_PRODUCT_LAUNCH_DATA = {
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
        label: "Product Launch"
      }
    ],
    titleLines: [
      "Amazon Product Launch Services That Get New Products to Page One"
    ],
    subtitle: "Your team builds the listing, runs the launch ads and earns the first reviews within Amazon's rules, so each new product ranks fast and turns profitable.",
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
        logo: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5def93a9558e96f9d2be_coat-logo%201.svg",
        alt: "Coat Defense logo",
        value: "11.9% TACoS",
        down: false,
        caption: [
          "Amazon TACoS,",
          "Down from 16.4%"
        ]
      }
    ],
    casesAll: {
      label: "Read AYO's Amazon launch case study",
      to: "#",
      pre: ""
    }
  },
  sections: [
    {
      eyebrow: "Launch results",
      title: "Amazon product launches that started from zero",
      text: "Results from our client brands.",
      type: "tiles",
      cards: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff3d01303076f1dbf5dd19_cs-6121106f7e3c.webp",
          name: "AYO",
          cat: "Light therapy glasses",
          big: "$0 → $70,198",
          label: "monthly Amazon revenue"
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d506902c140bc73f4168b_baha-mineral-sea-salt-amazon.webp",
          name: "BAHA",
          cat: "Mineral sea salt",
          big: "$0 → six figures",
          label: "in monthly Amazon revenue"
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d506ad667f790eb0ee4bd_basilia-basil-seeds-amazon.webp",
          name: "BASILIA",
          cat: "Basil seeds",
          big: "$0 → $80K+",
          label: "a month, in under 6 months"
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d506b8bff8f93bfa43b99_king-protein-whey-amazon.webp",
          name: "KING Protein",
          cat: "Protein, new to Amazon US",
          big: "$0 → $30K",
          label: "in the first 60 days"
        }
      ],
      more: {
        pre: "AYO launched in a category with no search demand.",
        label: "Read the AYO launch case study",
        to: "#"
      }
    },
    {
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three problems that hold back new product launches",
      text: "How we fix each problem.",
      rows: [
        {
          title: "New products that never rank for their main keywords",
          bad: {
            label: "What holds brands back",
            lead: "Amazon ranks products on the sales they make for each keyword. A new ASIN has no sales history, so it starts deep in the results.",
            body: "Without a plan for each keyword, the launch budget spreads thin and organic rank never moves."
          },
          good: {
            label: "How we fix it",
            lead: "A rank plan for every main keyword, pushed with exact-match PPC.",
            body: "We pick the keywords the product can win, run exact-match Sponsored Products on them and lower bids as organic rank holds. Then budget moves to the next keyword."
          },
          card: {
            label: "Organic rank for \"insulated water bottle\"",
            tag: "Example",
            blocks: [
              {
                kind: "svstep",
                label: "Launch week",
                pct: 8.5,
                big: "#61",
                text: "Exact-match launch campaigns start"
              },
              {
                kind: "svstep",
                label: "Week 3",
                pct: 73.0,
                big: "#18",
                text: "Sales on the keyword grow"
              },
              {
                kind: "svstep",
                label: "Week 6",
                pct: 92.5,
                big: "#5",
                text: "Bids lowered, rank holds"
              }
            ],
            foot: {
              bold: "Sales on a keyword lift its organic rank. Once the rank holds, budget moves to the next keyword.",
              text: "Example of a keyword rank push."
            }
          }
        },
        {
          title: "Launch spend that does not convert",
          bad: {
            label: "What holds brands back",
            lead: "Ads sent to a listing with weak images, thin copy and no reviews buy clicks that do not turn into sales.",
            body: "Low early conversion also tells Amazon the product is less relevant, which makes ranking harder."
          },
          good: {
            label: "How we fix it",
            lead: "The listing, images and A+ ready before the first ad runs.",
            body: "Your listing and SEO specialist builds the copy around the keywords that sell, and your creative team delivers images, video and A+ before launch day."
          },
          card: {
            label: "Launch readiness check",
            tag: "Example",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "Item",
                  "Status",
                  "Detail"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Title and bullets"
                    },
                    {
                      k: "pill",
                      text: "Ready",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Keywords mapped"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Images and video"
                    },
                    {
                      k: "pill",
                      text: "Ready",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "7 images + video"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "A+ content"
                    },
                    {
                      k: "pill",
                      text: "Ready",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Published"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Backend search terms"
                    },
                    {
                      k: "pill",
                      text: "Ready",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Indexing checked"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "Ads start only when every item is ready to convert.",
              text: "Example of the checklist we run before launch day."
            }
          }
        },
        {
          title: "Zero reviews in the first weeks",
          bad: {
            label: "What holds brands back",
            lead: "Shoppers buy from listings they trust, and a new listing starts with no reviews.",
            body: "Without reviews, shoppers hesitate to buy, so the early sales that lift your rank arrive more slowly."
          },
          good: {
            label: "How we fix it",
            lead: "Amazon Vine and Request a Review, within Amazon's rules.",
            body: "We enroll the product in Amazon Vine, request a review on every eligible order and monitor every review. No tactics that put your account at risk."
          },
          card: {
            label: "Reviews in the first weeks",
            tag: "Example",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "When",
                  "Step",
                  "Detail"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Day 1"
                    },
                    {
                      k: "pill",
                      text: "Vine enrolled",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Up to 30 units"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Week 2"
                    },
                    {
                      k: "pill",
                      text: "First Vine reviews",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "On the listing"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Every order"
                    },
                    {
                      k: "pill",
                      text: "Request a Review",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Ongoing"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "Early reviews lift conversion, and conversion lifts rank.",
              text: "Example timeline. Amazon Vine allows up to 30 units per parent ASIN."
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "An Amazon product launch agency that owns the launch"
      ],
      text: "We set the launch targets with you, run the ads every day and report on rank, reviews and sales every week.",
      items: [
        {
          value: "$100M+",
          label: "Annual client revenue we manage"
        },
        {
          value: "50+",
          label: "Products launched a year"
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
      type: "process",
      eyebrow: "Our process",
      title: "How we launch your product",
      text: "We start from what already works in your account and your category. Then we launch in phases and move budget to what converts.",
      setupTag: "First 7 days: set up once",
      setup: [
        {
          n: "1",
          title: "Launch research and plan",
          text: "We validate category demand, study the top competitors and their reviews, set the price and map the keywords the product can win.",
          incLabel: "What’s included:",
          bullets: [
            "Demand, competitors and pricing reviewed",
            "Main and long-tail keywords mapped",
            "You see the full launch plan before you sign"
          ]
        },
        {
          n: "2",
          title: "Build on what works",
          text: "If you already sell on Amazon, we reuse the listings, keywords and ads that convert for your brand and build the new product on top of them.",
          incLabel: "What’s included:",
          bullets: [
            "What already converts reused",
            "Titles, bullets, images and A+ built for launch",
            "Vine enrollment ready for day one"
          ]
        }
      ],
      loopTag: "Then every day and every week",
      loop: [
        {
          n: "3",
          title: "Daily launch optimization",
          text: "Olifant AI tracks bids, spend and conversion every day and suggests changes. Your PPC specialist reviews each suggestion and makes the changes the same day.",
          incLabel: "What’s included:",
          bullets: [
            "Bids and budgets reviewed daily",
            "Spend that does not convert cut the same day",
            "Inventory checked so ads never run out of stock"
          ]
        },
        {
          n: "4",
          title: "Rank push",
          text: "Your PPC specialist runs exact-match campaigns on the main keywords, then lowers bids as organic rank holds and moves budget to the next keyword.",
          incLabel: "What’s included:",
          bullets: [
            "Exact-match campaigns on main keywords",
            "Bids lowered once organic rank holds",
            "Budget moved to the next keyword"
          ]
        },
        {
          n: "5",
          title: "Reviews and expansion",
          text: "Vine and Request a Review build early reviews. Once the product ranks, we add Sponsored Brands and Display to protect its position.",
          incLabel: "What’s included:",
          bullets: [
            "Vine and Request a Review running",
            "Sponsored Brands and Display added after rank",
            "Every ad type judged on TACoS and profit"
          ]
        },
        {
          n: "6",
          title: "Weekly launch report",
          text: "Every week you see what we changed, why, and what it did to rank, reviews, sales and profit.",
          incLabel: "What’s included:",
          bullets: [
            "Organic rank on the main keywords",
            "Reviews, conversion rate and TACoS",
            "Next steps, agreed with you on our calls"
          ]
        }
      ],
      pills: [
        "Sales data",
        "Target keywords",
        "New reviews",
        "Next week's plan"
      ],
      hub: "Product Launch"
    },
    {
      eyebrow: "Launch plan",
      title: "How we measure your launch in the first 90 days",
      text: "We agree the target price, the launch budget and the targets with you before day one. Each stage answers one question.",
      type: "plan",
      phases: [
        {
          days: "Days 1 to 30",
          title: "Is the product ready to launch?",
          items: [
            "Profit per unit at the launch price and the target price",
            "Break-even ACoS and the launch ACoS target",
            "Stock on hand and reorder lead time",
            "Listing live and keywords indexed"
          ]
        },
        {
          days: "Days 31 to 60",
          title: "Are clicks turning into sales?",
          items: [
            "Click-through rate and CPC on the main keywords",
            "Conversion rate and units sold per day",
            "ACoS and TACoS",
            "Organic rank on the main keywords"
          ]
        },
        {
          days: "Days 61 to 90",
          title: "Is the product profitable?",
          items: [
            "Price shoppers pay after discounts",
            "Profit per unit after ad spend",
            "Share of sales that are organic",
            "Stock coverage and returns"
          ]
        }
      ],
      notes: [
        {
          title: "Launch price first, then gradual increases",
          text: "We launch below the target price to win the first sales. Then we raise the price step by step and check conversion, sales and profit after each increase.",
          dark: false
        },
        {
          title: "Our page-one commitment",
          text: "When the launch plan is executed in full, we commit to page-one rank for the main keywords in it.",
          dark: true
        }
      ]
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital as their Amazon product launch agency",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "A rank plan per keyword",
          text: "We pick the keywords the product can win and push them with exact-match PPC until organic rank holds."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Benchmarks from Olifant Research",
          text: "Launch bids and budgets start from Olifant Research, our own Amazon advertising benchmarks, and from your account data."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Ready before day one",
          text: "Listing, images, video and A+ are ready before the first ad runs, and early reviews come from Vine and Request a Review."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Month to month",
          text: "No long-term contract. 98% client retention, earned with results every month."
        }
      ]
    },
    {
      type: "stories",
      title: "Client stories",
      text: "Client quotes, each with the full case study behind it.",
      featured: [
        {
          metric: "+391%",
          label: "Amazon sales, with 17% lower ACoS",
          quote: [
            "“Working with Olifant Digital has been a game-changer for WedgeGuys. They helped us achieve a ",
            {
              t: "hl",
              text: "391% increase in Amazon sales"
            },
            " and a 17% reduction in ACOS. Their strategic approach to restructuring our ad campaigns and enhancing our product listings allowed us to reclaim our organic placements and drive profitability.”"
          ],
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp",
          name: "Brian Dalton",
          role: "Owner at Wedge Guys",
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
          quote: [
            "“Olifant Digital completely changed the way we approach growth. For the first time, ",
            {
              t: "hl",
              text: "our Amazon channel feels like a true extension of our brand"
            },
            ", not just another sales channel. We're scaling with confidence, hitting consistent numbers, and still protecting margins. That's game-changing.”"
          ],
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp",
          name: "Claudio Conte",
          role: "Co-Founder & CEO at Bullstrap",
          to: "#"
        }
      ]
    },
    {
      type: "cta",
      title: "How your Amazon product launch starts",
      text: "You see your launch plan before you pay us anything.",
      steps: [
        {
          n: "1",
          title: "Tell us about your product",
          text: "Share your brand, the product and your launch date. We tell you whether we can help."
        },
        {
          n: "2",
          title: "Get your launch plan",
          text: "You get the keywords we would target, the launch budget, the team and the monthly fee."
        },
        {
          n: "3",
          title: "Meet your launch team",
          text: "Talk to the account manager and PPC specialist who would run the launch before you sign. Once you agree, we start with the launch research."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair your launch with the rest of your Amazon account",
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
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Brands and Display run daily against a target ACoS per ASIN.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/seo",
          title: "Amazon SEO",
          text: "Organic rank on the keywords that drive profitable sales.",
          more: "Learn more"
        }
      ]
    },
    {
      type: "faq",
      title: "Frequently asked questions",
      text: "Don't see your question? We'll cover it during your free launch plan call.",
      items: [
        {
          q: "We already have a listing live. Can you still help?",
          a: "Yes. If a product launched and never gained traction, we relaunch it with a rebuilt listing, new images and a rank plan for each main keyword."
        },
        {
          q: "How fast will we rank on page 1?",
          a: "Your launch plan sets a rank target and a timeline for every main keyword. When the plan is executed in full, we commit to page-one rank for those keywords, and you see organic rank every week."
        },
        {
          q: "How do you get initial reviews?",
          a: "We enroll the product in Amazon Vine, send Request a Review on every eligible order and monitor every review, all within Amazon's rules."
        },
        {
          q: "What's the difference between launch and ongoing management?",
          a: "A launch is a sprint to get a new product selling and ranked. Ongoing management keeps it growing with daily PPC, listing optimization, inventory planning and a growth plan. Both are part of our Amazon account management."
        },
        {
          q: "Do you handle product photography?",
          a: "Yes. Our creative team makes the main image, infographics, lifestyle scenes, comparison images and product video with realistic 3D and AI renders, so the full set is ready before launch day."
        },
        {
          q: "What if the product doesn't sell?",
          a: "Our research phase checks demand before we launch, so we only go ahead when the data supports it. If performance does not improve in 60 days, we refund our management fees."
        },
        {
          q: "What do your Amazon product launch services include?",
          a: "A listing built around the keywords the product needs to rank for, launch PPC campaigns structured for ranking and profit, a review plan that follows Amazon's rules, and weekly tracking of keyword rank, sales and TACoS. The scope and timeline are set in your plan before launch."
        },
        {
          q: "How much do Amazon product launch services cost?",
          a: [
            "Product launches are part of our full-service Amazon account management. Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. If performance does not improve in 60 days, we refund our management fees. ",
            {
              t: "a",
              label: "See full pricing",
              to: "/pricing"
            },
            "."
          ]
        }
      ]
    },
    {
      type: "final",
      titleLines: [
        "See what your next launch could add to your profit"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plann"
      }
    }
  ]
};

const AmazonProductLaunch = () => (
  <AmazonPage data={AMAZON_PRODUCT_LAUNCH_DATA} pageClass="az-product-launch" />
);

export default AmazonProductLaunch;