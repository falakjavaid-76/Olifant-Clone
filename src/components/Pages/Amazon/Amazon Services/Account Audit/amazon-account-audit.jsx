import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-account-audit.css';

/* ==========================================================
   amazon-account-audit.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_ACCOUNT_AUDIT_DATA = {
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
        label: "Account Audit"
      }
    ],
    titleLines: [
      "Free Amazon Account Audit That Finds Your Hidden Profit"
    ],
    subtitle: "Specialists with 7+ years of experience review your ads, listings, catalog and competitors, then list what to fix first by each product's margin, rankings and stock.",
    ctaLabel: "Get your free marketing plan",
    ctaTo: "/resources/free-marketing-plan",
    note: "Your audit comes with a prioritized action plan and no obligation.",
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
      label: "See more case studies",
      to: "/case-studies",
      pre: ""
    }
  },
  sections: [
    {
      type: "findings",
      eyebrow: "From our audits",
      titleLines: [
        "What our Amazon account audits find"
      ],
      text: "Findings from account audits we ran in 2026, each from one brand’s own reports.",
      cards: [
        {
          n: "115 of 123",
          text: "search terms that sold at 10.1% ACoS had no campaign of their own.",
          who: "An automotive brand"
        },
        {
          n: "37",
          text: "of the brand’s own campaigns bid on the same search term.",
          who: "A car accessories brand"
        },
        {
          n: "$57.64",
          text: "per order from shoppers searching for a different product, against $15.72 from the right searches. It took 31% of ad spend.",
          who: "A phone accessories brand"
        },
        {
          n: "47%",
          text: "of ad sales went to a product the ad never showed. Shoppers clicked the 10 pack and bought the 20 pack.",
          who: "A collectibles brand"
        }
      ]
    },
    {
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three places Amazon accounts lose profit",
      text: "Next to each problem you see how we fix it.",
      rows: [
        {
          title: "Ad spend that grows faster than profit",
          bad: {
            label: "What holds brands back",
            lead: "Ad sales go up while profit goes down.",
            body: "The account average hides it. A few searches sell at a low ACoS, and many more take budget without selling."
          },
          good: {
            label: "How we fix it",
            lead: "Every search term sorted by what it earns.",
            body: "We read your search term, placement and budget reports against each product’s margin. Your plan lists the searches to fund, the searches to cut and the campaigns to rebuild."
          },
          card: {
            label: "Search terms that sell",
            tag: "From an audit",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "Search term",
                  "ACoS",
                  "Own campaign"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "auto body filler"
                    },
                    {
                      k: "pill",
                      text: "24.4%",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "No"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "summit white spray paint"
                    },
                    {
                      k: "pill",
                      text: "25.6%",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "No"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "primer spray paint"
                    },
                    {
                      k: "pill",
                      text: "12.6%",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "No"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "123 search terms sold at 10.1% ACoS. 115 had no campaign of their own.",
              text: "An automotive brand. Sponsored Products, 30 days."
            }
          }
        },
        {
          title: "Listings that lose the sale",
          bad: {
            label: "What holds brands back",
            lead: "Shoppers click your product and leave without buying.",
            body: "Unclear images, missing details and weak keywords lower conversion, so every ad click costs more per order."
          },
          good: {
            label: "How we fix it",
            lead: "Every listing checked against its traffic and conversion.",
            body: "We review titles, bullets, images, A+ Content and backend search terms next to sessions and conversion rate. Your plan names the pages to fix first and what to change on each."
          },
          card: {
            label: "Product page check",
            tag: "From an audit",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "Product page",
                  "Conversion"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Most visited page, 681 visits"
                    },
                    {
                      k: "bold",
                      text: "2.94%"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Rest of its product family"
                    },
                    {
                      k: "bold",
                      text: "5.37%"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "The most visited page sold to half as many visitors as the rest of its family.",
              text: "A phone accessories brand. Business report, 30 days."
            }
          }
        },
        {
          title: "Catalog problems you cannot see",
          bad: {
            label: "What holds brands back",
            lead: "Suppressed listings, broken variations and stranded stock stop sales quietly.",
            body: "Seller Central reports them in separate places, so they stay open for weeks."
          },
          good: {
            label: "How we fix it",
            lead: "Every catalog issue listed with its fix.",
            body: "We check your catalog and account health reports product by product. Your plan lists each affected product, the cause and the action, in order of the sales at stake."
          },
          card: {
            label: "Catalog check",
            tag: "From an audit",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "What we found",
                  "30 days"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Variations that made 80% of sales"
                    },
                    {
                      k: "bold",
                      text: "598 of 6,894"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Ad spend on variations that sold nothing"
                    },
                    {
                      k: "bold",
                      text: "$9,950"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Visits to variations that sold nothing"
                    },
                    {
                      k: "bold",
                      text: "27,144"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "A small part of the catalog made the sales. Ad budget was spread across the rest.",
              text: "An automotive brand. Business and advertising reports, 30 days."
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "An account audit from the team that runs 50+ Amazon accounts"
      ],
      text: "Our specialists review your whole account and tell you what to fix first.",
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
      type: "services",
      eyebrow: "",
      titleLines: [
        "What our Amazon account audit covers",
        "A complete account review"
      ],
      text: "Six areas, reviewed by the specialists who run 50+ Amazon accounts.",
      cards: [
        {
          tag: "01 PPC Audit",
          title: "Ads architecture review",
          text: "We review campaign structure, targeting and budget split, and show which searches to fund and which to cut.",
          items: [
            "Campaign structure & ASIN segmentation",
            "Keyword harvesting & negative gaps",
            "Spend split by product and match type",
            "TACoS vs ACoS health check",
            "Bid strategy alignment to margins"
          ]
        },
        {
          tag: "02 Listing Audit",
          title: "Conversion & SEO analysis",
          text: "We review how shoppers find and judge your products, and list the listing changes that lift conversion.",
          items: [
            "Hero image & visual hierarchy review",
            "Title, bullets & description review",
            "A+ content effectiveness assessment",
            "Backend keyword relevance check",
            "Search term relevance & visibility gaps"
          ]
        },
        {
          tag: "03 Catalog Audit",
          title: "Operational health check",
          text: "We find the catalog and account health issues that take products out of stock or out of search.",
          items: [
            "Parent-child variation structure",
            "Stranded & suppressed inventory",
            "Account health dashboard review",
            "Flat file & attribute integrity",
            "Brand Registry and Store audit"
          ]
        },
        {
          tag: "04 Profitability Audit",
          title: "Margin & unit economics",
          text: "We calculate what each product earns after Amazon fees and ad spend, so you see which products to scale.",
          items: [
            "Product-level TACoS calculation",
            "FBA fee & margin review",
            "Profit per SKU",
            "Wasted ad spend per product"
          ]
        },
        {
          tag: "05 Competitor Audit",
          title: "Category intelligence",
          text: "We compare your listings, prices and keywords with the competitors that rank above you.",
          items: [
            "Visibility vs relevant competitors",
            "Competitor ASIN targeting gaps",
            "Category positioning opportunities",
            "Keyword whitespace analysis"
          ]
        },
        {
          tag: "06 Growth Roadmap",
          title: "Prioritized action plan",
          text: "A prioritized action plan with what to change in the first 30 days and what follows in the next 90.",
          items: [
            "First 30-day priorities",
            "Medium-term growth levers",
            "Expected impact of each change",
            "90-day execution priorities"
          ]
        }
      ],
      icons: false
    },
    {
      type: "timeline",
      eyebrow: "",
      title: "Our account audit process",
      text: "From account access to a plan you can act on.",
      steps: [
        {
          n: "1",
          title: "Confirm your audit scope",
          text: "Start with your free marketing plan. We confirm your goals and marketplaces, and you give us view access to your account."
        },
        {
          n: "2",
          title: "Full account audit",
          text: "Our specialists review your ads, listings, catalog, product economics and competitors. Olifant AI reads your Seller Central advertising and sales data, so every search term and product is checked."
        },
        {
          n: "3",
          title: "Audit debrief call",
          text: "We walk you through what is working, what is losing money and what to change first."
        },
        {
          n: "4",
          title: "You decide what happens next",
          text: "Implement the plan with your team or have us run it. The audit is yours, with no obligation."
        }
      ],
      bg: "cream"
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for their Amazon account audit",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Specialists who run accounts",
          text: "Your audit is done by the specialists who manage 50+ Amazon accounts every day."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Research-led reviews",
          text: [
            "Our study of Sponsored Products placements gives the benchmarks we compare your account against. ",
            {
              t: "a",
              label: "Read the placement study",
              to: "/blog/amazon-top-of-search-placement-benchmarks"
            }
          ]
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Clear priorities",
          text: "Your plan ranks every fix by the profit it brings, so you know what to do first."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "No obligation",
          text: "The audit is yours. Implement it with your own team or have us run it."
        }
      ]
    },
    {
      type: "stories",
      title: "Client stories",
      text: "What brand owners say about working with us.",
      featured: [
        {
          metric: "+391%",
          label: "Amazon sales, with 17% lower ACoS",
          quote: "“They have a full team, and everyone knows their role and responsibility. They're active in the latest technology and look to streamline their operations as well as our own.”",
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
          heading: "Nothing clicked until Olifant Digital",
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
      type: "related",
      eyebrow: "Related services",
      title: "Turn your audit into results",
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
          text: "Titles, images, bullets and A+ informed by shopper and keyword research.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/seo",
          title: "Amazon SEO",
          text: "Keyword and listing work to improve organic visibility.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Sponsored Brands and Sponsored Display managed around your goals.",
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
          q: "We already reviewed our account internally. Is an audit still worth it?",
          a: "Yes. Internal reviews look at one area at a time. We connect your ads, listings, catalog and product economics, and show which fix brings the most profit. We start from what your team already checked."
        },
        {
          q: "How long does the Amazon account audit take?",
          a: "Your free marketing plan follows a short call with our team. A full account audit starts when we have access to your account, and we walk you through the findings on a debrief call."
        },
        {
          q: "What results should I expect from an Amazon account audit?",
          a: "You receive a prioritized action plan covering your ads, listings, catalog, profitability and competitors. It shows what is working, what is losing money and what to fix first."
        },
        {
          q: "Do I have to work with you after the audit?",
          a: "No. The audit is yours, with no obligation. Implement the plan with your own team or have us run it."
        },
        {
          q: "What does an Amazon PPC audit include?",
          a: "The PPC part of the audit reviews campaign structure, search terms that spend without selling, converting search terms that are not targeted yet, bids and placements, budgets that run out early, and ACoS and TACoS for each product against its margin. You get the findings as a prioritized plan, with the evidence behind each one."
        },
        {
          q: "Is the Amazon account audit really free?",
          a: [
            "Yes. The audit is part of your free marketing plan, with no obligation. If you continue with us, services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. If performance does not improve in 60 days, we refund our management fees. ",
            {
              t: "a",
              label: "See full pricing",
              to: "/pricing"
            }
          ]
        }
      ]
    },
    {
      type: "final",
      titleLines: [
        "See what to fix first in your Amazon account"
      ],
      text: "Get your free marketing plan, with the scope and the price.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonAccountAudit = () => (
  <AmazonPage data={AMAZON_ACCOUNT_AUDIT_DATA} pageClass="az-account-audit" />
);

export default AmazonAccountAudit;