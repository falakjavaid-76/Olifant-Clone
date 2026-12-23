import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-seo.css';

/* ==========================================================
   amazon-seo.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_SEO_DATA = {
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
        label: "Amazon SEO"
      }
    ],
    titleLines: [
      "Amazon SEO Agency That Grows Your Organic Rank and Sales"
    ],
    subtitle: "Your specialists research keywords, optimize listings and line up PPC with organic rank, built around each product's margin, conversion rate and stock.",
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
      label: "See our Amazon results",
      to: "/case-studies",
      pre: "Results from broader Amazon management programs, including PPC and listing work. See each case study for scope."
    }
  },
  sections: [
    {
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three problems that limit your organic visibility",
      text: "Next to each problem you see how we fix it.",
      rows: [
        {
          title: "Listings that miss the keywords shoppers use",
          bad: {
            label: "What holds brands back",
            lead: "A listing can miss relevant searches when important product details and keywords are absent or inaccurate.",
            body: "If a product is not indexed for a search, it cannot rank for it, and those sales go to competitors."
          },
          good: {
            label: "How we fix it",
            lead: "Keyword research that combines your account data with competitor analysis and shopper search intent.",
            body: "We use Brand Analytics, search term reports and competitor research to identify relevant keywords for each product. Your specialist prioritizes them by relevance, conversion potential and competition, then updates titles, bullets and backend search terms and checks indexing."
          },
          card: {
            label: "Index check after a listing update",
            tag: "Example",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "Keyword",
                  "Status",
                  "Organic rank"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "slim wallet for men"
                    },
                    {
                      k: "pill",
                      text: "Indexed",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "#4"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "rfid blocking wallet"
                    },
                    {
                      k: "pill",
                      text: "Indexed",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "#7"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "minimalist card holder"
                    },
                    {
                      k: "pill",
                      text: "Indexed",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "#11"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "leather card case"
                    },
                    {
                      k: "pill",
                      text: "Not indexed",
                      tone: "no"
                    },
                    {
                      k: "bold",
                      text: "Added to backend"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "Indexing and organic position are separate checks. An indexed keyword does not guarantee a high position."
            }
          }
        },
        {
          title: "Paid and organic efforts that work separately",
          bad: {
            label: "What holds brands back",
            lead: "More ad spend does not automatically create better organic positions. Relevance, conversion, competition and availability all affect what happens next.",
            body: "When PPC and listing work are planned apart, you pay for clicks on keywords the listing was never built to rank for."
          },
          good: {
            label: "How we fix it",
            lead: "PPC and SEO decisions based on the same product plan.",
            body: [
              "Your PPC and SEO specialists coordinate campaigns and listing changes around relevant ranking opportunities. They review keyword-level conversion, organic visibility, margins and stock before deciding where to invest, keep testing or reduce spend. ",
              {
                t: "a",
                label: "Wedge Guys",
                to: "#"
              },
              " grew Amazon sales by 391% with a 17% lower ACoS through a broader campaign and listing program."
            ]
          },
          card: {
            label: "PAID AND ORGANIC REVIEW FOR A TARGET KEYWORD",
            tag: "Example",
            blocks: [
              {
                kind: "svstep",
                label: "Baseline",
                pct: null,
                big: "Review",
                text: "Record rank, conversion and ad sales"
              },
              {
                kind: "svstep",
                label: "Test",
                pct: null,
                big: "Compare",
                text: "Assess paid and organic performance"
              },
              {
                kind: "svstep",
                label: "Decision",
                pct: null,
                big: "Adjust",
                text: "Keep, change or stop based on results"
              }
            ],
            foot: {
              bold: "Rank is one signal. Bids change only when revenue and profit support it. Decisions also reflect conversion, profit and stock."
            }
          }
        },
        {
          title: "Content that leaves shopper questions unanswered",
          bad: {
            label: "What holds brands back",
            lead: "Shoppers need clear answers about what your product does, who it is for and how it compares. Missing or unclear information makes those decisions harder.",
            body: ""
          },
          good: {
            label: "How we fix it",
            lead: "Product content built around the questions shoppers ask.",
            body: "We use customer reviews, product questions and verified product information to improve titles, bullets and A+ content. The goal is clear, accurate answers for shoppers, including those using Amazon’s AI shopping tools."
          },
          card: {
            label: "Questions your listing should answer",
            tag: "Example",
            blocks: [
              {
                kind: "chatq",
                text: "Is this wallet RFID blocking, and how many cards does it hold?"
              },
              {
                kind: "chata",
                tag: "CONTENT CHECK",
                text: "State the verified RFID specification, card capacity and access mechanism clearly in the listing."
              },
              {
                kind: "chips",
                items: [
                  "Verified features",
                  "Clear capacity",
                  "How it works"
                ]
              }
            ],
            foot: {
              bold: "Clear product facts help shoppers evaluate the product."
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "An Amazon SEO agency that takes ownership of your organic rank"
      ],
      text: "Your specialists agree the keyword priorities with you, improve your listings and report on organic rank, conversion and sales every week.",
      items: [
        {
          value: "$100M+",
          label: "Annual client revenue we manage"
        },
        {
          value: "1,000+",
          label: "Listings optimized"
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
      type: "beforeafter",
      title: "Before and after: clearer product content",
      text: "See how Ekster’s title and bullets changed to cover relevant searches and answer product questions.",
      tabs: [
        {
          label: "Before",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5b5da1fa37291335a849d_amazon-seo-ekster-before.webp"
        },
        {
          label: "After",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5b5db5d74628c317c126d_amazon-seo-ekster-after.webp"
        }
      ]
    },
    {
      type: "process",
      eyebrow: "Our process",
      title: "How we grow your organic rank",
      text: "We keep what works, identify missing opportunities and review listing and advertising changes against each product’s performance.",
      setupTag: "Start with the audit and plan",
      setup: [
        {
          n: "1",
          title: "SEO audit and keyword plan",
          text: "We review your listings, keyword positions and backend fields, then combine search term data with competitor and keyword research. Priorities reflect relevance, margins, conversion and stock.",
          incLabel: "What’s included:",
          bullets: [
            "Listing and keyword gaps identified",
            "Indexing and relevance checked",
            "Scope and priorities agreed before work begins"
          ]
        },
        {
          n: "2",
          title: "Build on what works",
          text: "We preserve effective listing content and improve the gaps. Titles, bullets, backend terms, images and A+ are updated where the evidence supports a change.",
          incLabel: "What’s included:",
          bullets: [
            "Effective content preserved",
            "Relevant keywords added where appropriate",
            "Images and A+ made clearer for shoppers"
          ]
        }
      ],
      loopTag: "Then every day and every week",
      loop: [
        {
          n: "3",
          title: "Index and rank tracking",
          text: "Your listing and SEO specialist monitors indexing and organic visibility on priority keywords, investigates changes and decides which listing or campaign adjustments to make.",
          incLabel: "What’s included:",
          bullets: [
            "Indexing checked after listing updates",
            "Main keyword positions monitored",
            "Suppressed listings investigated and followed through with Amazon"
          ]
        },
        {
          n: "4",
          title: "PPC and organic performance",
          text: "Your PPC and SEO specialists coordinate campaigns and listing changes around relevant ranking opportunities. They review keyword-level conversion, organic visibility, margins and stock before deciding where to invest, keep testing or reduce spend.",
          incLabel: "What’s included:",
          bullets: [
            "Relevant keyword opportunities tested",
            "Paid and organic results reviewed together",
            "Bids and budgets adjusted to product priorities"
          ]
        },
        {
          n: "5",
          title: "Shopper questions and content updates",
          text: "We use reviews and shopper questions to identify missing information, then improve bullets, images and A+ with accurate product details. We review conversion and sales after changes.",
          incLabel: "What’s included:",
          bullets: [
            "Reviews and questions inform content priorities",
            "Bullets and A+ updated in plain words",
            "Eligible content tested where Amazon tools support it"
          ]
        },
        {
          n: "6",
          title: "Weekly rank report",
          text: "Every week you see what changed, why, and how rank, conversion, organic sales and profit are moving against the plan.",
          incLabel: "What’s included:",
          bullets: [
            "Organic rank on your main keywords",
            "Conversion and paid versus organic sales",
            "Next week’s priorities, shared on Slack or email"
          ]
        }
      ],
      pills: [
        "Rank data",
        "Target keywords",
        "Better content",
        "Next week's plan"
      ],
      hub: "Amazon SEO"
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Amazon SEO",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Keyword research for each product",
          text: "We combine your search term and Brand Analytics data, where available, with keyword and competitor research to find relevant opportunities."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Built on our own research",
          text: [
            "Our September 2026 study of Sponsored Products search terms shapes the keyword questions we investigate. ",
            {
              t: "a",
              label: "Read the keyword research",
              to: "#"
            }
          ]
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "SEO and PPC together",
          text: "Amazon SEO experts and PPC specialists work from the same product priorities, reviewing organic rank, conversion, margins and stock before changing content or spend."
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
      title: "What changed in our clients' listings and organic rank",
      text: "The listing and keyword work behind each result, in the founders' own words. Results come from broader Amazon programs that include PPC; each card links to its case study.",
      featured: [
        {
          metric: "+51%",
          label: "conversion rate across optimized listings",
          howLabel: "What changed:",
          how: "hero images, titles and bullets were A/B tested head to head, and A+ content was rebuilt around what athletes ask before they buy.",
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
          metric: "+85%",
          label: "monthly Amazon revenue",
          howLabel: "What changed:",
          how: "titles, bullets and backend keywords were rebuilt to rank for high-intent searches without losing the brand voice built on its own store.",
          quote: "“They're always optimizing for the bottom line, which is something that other agencies don't do, and they're incentivized properly around that.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp",
          name: "Claudio Conte",
          role: "Co-Founder & CEO at Bullstrap",
          to: "#"
        },
        {
          metric: "+40%",
          label: "monthly Amazon revenue, plus a launch in Japan",
          howLabel: "What changed:",
          how: "the Japanese listings were built around local search behavior and messaging.",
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
        },
        {
          metric: "#1",
          label: "in the golf category on Amazon",
          howLabel: "What changed:",
          how: "titles, bullets and backend keywords were rewritten for the searches that drive sales, with paid spend aligned on the same terms.",
          quote: "“They have a full team, and everyone knows their role and responsibility. They're active in the latest technology and look to streamline their operations as well as our own.”",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp",
          name: "Brian Dalton",
          role: "Founder at Wedge Guys",
          to: "#"
        }
      ],
      small: [
        {
          stars: true,
          heading: "Listings that rank in the brand's own voice",
          howLabel: "What changed:",
          how: "Amazon search-term research was combined with the brand's copy style to rewrite titles, bullets and backend keywords for the US and EU.",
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
          stars: true,
          heading: "One listing standard for every SKU",
          howLabel: "What changed:",
          how: "titles, bullets and backend keywords were optimized across the catalog before paid spend grew.",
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
          heading: "Listings rewritten around converting search terms",
          howLabel: "What changed:",
          how: "titles, bullets and A+ content were rewritten around the search terms that convert in the ads, with symptom infographics and dog breed references.",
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
        }
      ]
    },
    {
      type: "cta",
      title: "How an Amazon SEO engagement starts",
      text: "Before you pay anything, you see which listings and keywords we would work on first, who would do the work and what it costs.",
      steps: [
        {
          n: "1",
          title: "Tell us about your listings",
          text: "Share your brand, your main products and the searches you want to win. We tell you whether we can help."
        },
        {
          n: "2",
          title: "Get your SEO plan",
          text: "You get the listing and keyword gaps we would fix first, the scope of work, the team and the monthly fee."
        },
        {
          n: "3",
          title: "Meet your SEO specialist",
          text: "Talk to the listing and SEO specialist and account manager who would run the work before you sign. Once you agree, we start with the audit and keyword plan."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair Amazon SEO with the rest of your account",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Full-service Amazon management covering PPC, listings, promotions, inventory planning and Seller Central cases.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Listing Optimization",
          text: "Titles, images, bullets and A+ improved with keyword research and clearer product information.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP, managed around your product priorities.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/product-launch",
          title: "Product Launch",
          text: "Launch planning, listing content and advertising aligned with your margins, stock and goals.",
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
          q: "What do your Amazon SEO services include?",
          a: "Keyword and competitor research, titles, bullets, backend search terms, indexing checks, and improvements to images and A+ content. Your specialists monitor organic rank, conversion and sales, and coordinate PPC where it supports the product plan. Amazon SEO is included in our full-service Amazon management."
        },
        {
          q: "Do you research keywords for different Amazon marketplaces?",
          a: "Yes. Keyword research and listing content are adapted to the marketplace and its language. We agree the target marketplace and scope in your plan."
        },
        {
          q: "Are your services month-to-month?",
          a: "Yes. All our partnerships are month to month, with no lock-in. You stay because of the results."
        },
        {
          q: "How long does Amazon SEO take to show results?",
          a: "Timing depends on your starting point, competition, conversion rate and stock. We track indexing, keyword visibility and sales to assess progress. If performance does not improve in 60 days, we refund our management fees. Performance is measured against the goal we agree in your plan, revenue or profit."
        },
        {
          q: "Do you work as an Amazon SEO consultant or as a full agency?",
          a: "We work as a full Amazon SEO agency: our Amazon SEO experts do the research and the hands-on work, from keywords and listing copy to indexing checks and PPC coordination. If you have an in-house team, we can also act as Amazon SEO consultants, reviewing your keywords and listing content and giving you a prioritized plan your team implements. We agree the scope in your plan."
        },
        {
          q: "Do you optimize listings for Rufus?",
          a: "We improve product content so it clearly answers shopper questions about features, use cases and limitations. That includes titles, bullets and A+ content, informed by reviews and customer questions. We do not guarantee that Rufus will recommend a product."
        },
        {
          q: "How much do Amazon SEO services cost?",
          a: [
            "Amazon SEO is included in our full-service Amazon account management. Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. ",
            {
              t: "a",
              label: "See pricing",
              to: "/pricing"
            },
            "."
          ]
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Ready to grow your organic rank?",
        text: "Get a product-level plan for your keywords, listing content and PPC, with clear priorities and weekly reporting.",
        button: {
          label: "Get Your Free Marketing Plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "See what better organic rank could add to your profit"
      ],
      text: "Tell us about your brand and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonSeo = () => (
  <AmazonPage data={AMAZON_SEO_DATA} pageClass="az-seo" />
);

export default AmazonSeo;