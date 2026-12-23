import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-international-expansion.css';

/* ==========================================================
   amazon-international-expansion.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_INTERNATIONAL_EXPANSION_DATA = {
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
        label: "International Expansion"
      }
    ],
    titleLines: [
      "Amazon International Expansion",
      "Built Market by Market"
    ],
    subtitle: "Launch in the UK, Europe, Canada, Mexico, Australia, Japan and the Middle East, with listings and PPC built from local search data and TACoS reported per market.",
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
    mapBox: {
      title: "The Amazon marketplaces we run and launch",
      badge: "Our footprint",
      regions: [
        {
          label: "North America",
          chips: [
            {
              code: "US",
              domain: "amazon.com",
              live: true
            },
            {
              code: "CA",
              domain: "amazon.ca",
              live: true
            },
            {
              code: "MX",
              domain: "amazon.com.mx",
              live: true
            }
          ]
        },
        {
          label: "Europe",
          chips: [
            {
              code: "UK",
              domain: "amazon.co.uk",
              live: true
            },
            {
              code: "DE",
              domain: "amazon.de",
              live: true
            },
            {
              code: "FR",
              domain: "amazon.fr",
              live: true
            },
            {
              code: "IT",
              domain: "amazon.it",
              live: true
            },
            {
              code: "ES",
              domain: "amazon.es",
              live: true
            },
            {
              code: "NL",
              domain: "amazon.nl",
              live: true
            },
            {
              code: "SE",
              domain: "amazon.se",
              live: true
            },
            {
              code: "PL",
              domain: "amazon.pl",
              live: true
            },
            {
              code: "BE",
              domain: "amazon.com.be",
              live: true
            },
            {
              code: "IE",
              domain: "amazon.ie",
              live: true
            }
          ]
        },
        {
          label: "Asia-Pacific",
          chips: [
            {
              code: "AU",
              domain: "amazon.com.au",
              live: true
            },
            {
              code: "JP",
              domain: "amazon.co.jp",
              live: false
            }
          ]
        },
        {
          label: "Middle East",
          chips: [
            {
              code: "AE",
              domain: "amazon.ae",
              live: false
            },
            {
              code: "SA",
              domain: "amazon.sa",
              live: false
            }
          ]
        }
      ],
      key: [
        {
          live: true,
          text: "Ads we ran for brands in September 2026"
        },
        {
          live: false,
          text: "Markets where we launch your brand"
        }
      ],
      stat: {
        small: "Our data, September 2026",
        big: "14",
        text: "Amazon marketplaces where we ran ads for the brands we manage"
      },
      listingsTitle: "Live listings of brands we manage, written for each market",
      listings: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f1f54ed311fc5072454_cs-e8c17bc37c49.webp",
          domain: "amazon.de",
          text: "Gripmode Aqua Hybrid 2.0 Professionelle Torwarthandschuhe Herren, Gr. 7-11"
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f26f6b9be61c4241aba_cs-1c89adbe2e4f.webp",
          domain: "amazon.fr",
          text: "Weeplow Filtre à Eau pour Machine à Café Delonghi 2 Filtres Magnifica ECAM"
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2313656191c80aa8ce_cs-c8e13f4b55cc.webp",
          domain: "amazon.co.uk",
          text: "Dreamfarm Champop Champagne Bottle Opener Easy Twist Cork Popper"
        }
      ],
      foot: "Marketplaces from the Amazon Ads accounts we manage. Titles and images are the live catalog data of each listing."
    }
  },
  sections: [
    {
      eyebrow: "Where we take you",
      title: "What changes in each Amazon market",
      text: "Every region has its own accounts, fulfillment, tax and language. We plan each one before your stock ships, so the launch does not stop halfway.",
      type: "markets",
      cta: {
        title: "Not sure where to go first?",
        text: "We compare the markets for your product and tell you which one to open first.",
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      },
      cards: [
        {
          codes: [
            "UK"
          ],
          domains: [
            "amazon.co.uk"
          ],
          title: "The UK",
          items: [
            "Not part of Pan-European FBA since 2021, so UK stock is planned on its own",
            "UK VAT registration before stock is stored there",
            "British search terms, spelling and sizes"
          ]
        },
        {
          codes: [
            "EU"
          ],
          domains: [
            "amazon.de · .fr · .it · .es · .nl · .se · .pl · .com.be · .ie"
          ],
          title: "The European Union",
          items: [
            "One Europe selling account for Amazon's European stores",
            "Pan-European FBA spreads stock across France, Germany, Italy, Spain and Poland",
            "An EU responsible person for product safety (GPSR)",
            "Listings in German, French, Italian, Spanish, Dutch, Swedish and Polish"
          ]
        },
        {
          codes: [
            "NA"
          ],
          domains: [
            "amazon.ca · amazon.com.mx"
          ],
          title: "Canada and Mexico",
          items: [
            "Added from your North America account, next to the US",
            "Build International Listings keeps offers and prices in sync",
            "French for Quebec shoppers, Spanish for Mexico"
          ]
        },
        {
          codes: [
            "AP"
          ],
          domains: [
            "amazon.com.au · amazon.co.jp"
          ],
          title: "Australia and Japan",
          items: [
            "A separate selling account for each country",
            "Japanese listings written from Japanese searches",
            "Local tax and product rules checked before launch"
          ]
        },
        {
          codes: [
            "ME"
          ],
          domains: [
            "amazon.ae · amazon.sa"
          ],
          title: "The UAE and Saudi Arabia",
          items: [
            "Listings in English and Arabic",
            "Local product rules and labels checked per category",
            "Ramadan and White Friday in the promotion calendar"
          ]
        }
      ],
      note: "Account, FBA and tax rules as published by Amazon. Your tax adviser confirms VAT and GST registration for your business."
    },
    {
      eyebrow: "Our marketplace data",
      title: "What our accounts outside the US show and what we do about it",
      text: "Median Sponsored Products results per account, September 2026, from the Amazon accounts we manage. The UK behaves like the US. Germany, France, Italy and Spain convert at about half the US rate.",
      type: "marketData",
      cols: [
        "Marketplace",
        "Median ACoS",
        "",
        "Median ad conversion",
        ""
      ],
      rows: [
        {
          name: "United States",
          acos: "33.5%",
          acosPct: 67.0,
          conv: "10.3%",
          convPct: 64.0
        },
        {
          name: "United Kingdom",
          acos: "30.6%",
          acosPct: 61.0,
          conv: "14.5%",
          convPct: 91.0
        },
        {
          name: "Germany, France, Italy and Spain",
          acos: "44.5%",
          acosPct: 89.0,
          conv: "5.5%",
          convPct: 34.0
        }
      ],
      footnote: "Ad conversion means orders per ad click, on Amazon's 7-day attribution.",
      lessonsTitle: "",
      lessons: [
        {
          tag: "Keywords",
          title: "Each market needs its own keywords",
          text: "Rainbow Chalk's UK channel was held back by recycled US tactics. We rebuilt it around UK keywords and categories, and it earned a Best Seller badge."
        },
        {
          tag: "Compliance",
          title: "Product rules can hold a launch",
          text: "On a German launch we manage, listings waited on product safety (GPSR) and brand approval checks. We now start that checklist before any stock ships."
        },
        {
          tag: "Costs",
          title: "Conversion decides what a market costs",
          text: "A UK skincare brand we manage runs at about 17% ACoS at home and 36% to 50% in Germany, France, Italy and Spain. Clicks cost about the same; fewer local reviews meant more clicks per sale."
        },
        {
          tag: "Timing",
          title: "Ads settle first, organic follows",
          text: "Across our managed accounts, sponsored ads settle in 30 to 60 days in a new market, and organic rank takes 60 to 90 days."
        }
      ],
      note: "Plan a new market's first 90 days on TACoS per ASIN."
    },
    {
      eyebrow: "Brands we run abroad",
      title: "Brands we run in more than one market",
      text: "From a US brand entering the UK to an Australian brand on three marketplaces, each market gets its own plan.",
      type: "abroad",
      cards: [
        {
          imgs: [
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b003e2757b4795955752c2d_cs-189f1dd67772.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b003e2bde38d81b16f28976_cs-821fb0f7e72e.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b003e2ab46f8a771f8bf051_cs-d9fa0b1453f6.webp"
          ],
          name: "Rainbow Chalk",
          cat: "Home and DIY · from the US to the UK",
          chips: [
            "UK"
          ],
          big: "+21%",
          label: "UK Amazon revenue in 30 days",
          text: "UK keywords in every title, bullet and backend field, products moved to the right UK subcategories, and a Best Seller badge in its UK category.",
          to: "#",
          link: "Case study"
        },
        {
          imgs: [
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f24217d839d4f5b642d_cs-f5b5ef5ffc22.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f1e2ea0d74a7062329a_cs-0dac24c33d7c.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2b2ea0d74a706236ce_cs-19fbba454e51.webp"
          ],
          name: "Dreamfarm",
          cat: "Kitchen tools · from Australia",
          chips: [
            "AU",
            "US",
            "UK"
          ],
          big: "+328%",
          label: "UK Amazon sales, Jan to Sep 2026 vs 2025",
          text: "Vendor Central in Australia and Seller Central in the US and UK. US sales grew 45% over the same months.",
          to: "",
          link: ""
        },
        {
          imgs: [
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f289830d8f39b1813f1_cs-fc642f3f2288.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f278cc4f85973b9adf0_cs-b5d90587cd85.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f252ea0d74a706234af_cs-bbba4e609730.webp"
          ],
          name: "Weeplow",
          cat: "Water filters · Europe",
          chips: [
            "FR",
            "BE",
            "UK",
            "DE"
          ],
          big: "",
          label: "",
          text: "\"Weeplow Filtre à Eau pour Machine à Café Delonghi 2 Filtres Magnifica ECAM\"",
          to: "",
          link: ""
        },
        {
          imgs: [
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2026722a8c79db6250_cs-5fd0c4c5d1ba.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f29455589fbbf1bc710_cs-68ca9dd42cd2.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2e15894f22d2751638_cs-1758b0b08545.webp"
          ],
          name: "Gripmode",
          cat: "Goalkeeper gloves · Germany",
          chips: [
            "DE"
          ],
          big: "",
          label: "",
          text: "\"Gripmode Aqua Hybrid 2.0 Professionelle Torwarthandschuhe Herren, Gr. 7-11\"",
          to: "",
          link: ""
        },
        {
          imgs: [
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f1d6d47d8901170b6ef_cs-d35d68644702.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2f8cc4f85973b9b0fd_cs-cbcde89721fc.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2c53c7ee25acb3b873_cs-36c4cd4bb666.webp"
          ],
          name: "AYO",
          cat: "Light therapy wearable · North America and UK",
          chips: [
            "US",
            "CA",
            "UK"
          ],
          big: "",
          label: "",
          text: "One product sold in three marketplaces, with campaigns and budgets set per market instead of copied from the US.",
          to: "#",
          link: "Case study"
        },
        {
          imgs: [
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2a13656191c80aaabd_cs-e0dd64c6cbcb.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2dec2ca3c0a4ad60d7_cs-746dba252245.webp",
            "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2153c7ee25acb3b4d3_cs-6dd78b06652f.webp"
          ],
          name: "GR8FUL",
          cat: "Skincare · Canada",
          chips: [
            "CA"
          ],
          big: "",
          label: "",
          text: "\"GR8FUL Micro-Textured Pimple Patches, Hydrocolloid Spot Cover (9 ct)\"",
          to: "",
          link: ""
        }
      ],
      note: "Images and titles are the live Amazon listings of each brand."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three reasons Amazon expansion falls short",
      text: "How we handle each problem, from rebuilding PPC for every market to planning stock, tax and product rules before launch.",
      rows: [
        {
          title: "Copying the US campaigns into a new market",
          bad: {
            label: "What holds brands back",
            lead: "The US campaigns get duplicated into the UK or Germany with the same keywords and bids. Spend goes up, sales do not follow.",
            body: "Shoppers in each market search with their own words, and CPCs, competitors and prices differ. A campaign built for US search terms buys the wrong clicks everywhere else."
          },
          good: {
            label: "How we fix it",
            lead: "We rebuild PPC for every market.",
            body: [
              "New keyword research per marketplace, new match types and bids set in the local currency. ",
              {
                t: "a",
                label: "Rainbow Chalk",
                to: "#"
              },
              "'s UK channel grew 21% in 30 days once its US tactics were replaced with a UK plan."
            ]
          },
          card: {
            label: "Same product, different searches",
            tag: "Keyword research per market",
            blocks: [
              {
                kind: "table2",
                head: [
                  "US search",
                  "Local search"
                ],
                rows: [
                  {
                    n: "sneakers",
                    a: "trainers (UK)",
                    top: false
                  },
                  {
                    n: "goalie gloves",
                    a: "Torwarthandschuhe (DE)",
                    top: false
                  },
                  {
                    n: "water filter pitcher",
                    a: "carafe filtrante (FR)",
                    top: false
                  },
                  {
                    n: "phone case",
                    a: "Handyhülle (DE)",
                    top: false
                  },
                  {
                    n: "flashlight",
                    a: "torch (UK, AU)",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Example search terms. Each market gets its own keyword research."
              }
            ],
            foot: {
              bold: "Local searches, local campaigns."
            }
          }
        },
        {
          title: "Translating the listing instead of localizing it",
          bad: {
            label: "What holds brands back",
            lead: "The US title and bullets go through a translation tool. The listing reads fine, but nobody finds it.",
            body: "A word-for-word title misses the terms local shoppers type, and the backend keywords, sizes and units still follow the US."
          },
          good: {
            label: "How we fix it",
            lead: "We write each listing from local keyword research.",
            body: "Titles, bullets, backend keywords and A+ built from the searches in that market and in its language, with local units and sizes."
          },
          card: {
            label: "A listing written for its market",
            tag: "Live amazon.de listing",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "Word-for-word translation",
                    lines: [
                      "US keywords translated",
                      "US sizes and units",
                      "Backend keywords left in English"
                    ],
                    result: "Hard to find"
                  },
                  {
                    tone: "ok",
                    title: "Written for the market",
                    lines: [
                      "Built from local searches",
                      "Local sizes and units",
                      "Backend keywords in the language"
                    ],
                    result: "Matches local searches"
                  }
                ]
              },
              {
                kind: "note",
                text: "Live title of a brand we manage on Amazon.de: \"Gripmode Aqua Hybrid 2.0 Professionelle Torwarthandschuhe Herren, Gr. 7-11\""
              }
            ],
            foot: {
              bold: "Listings written in the words local shoppers search.",
              text: [
                "Listing content is built by our listing team. ",
                {
                  t: "a",
                  label: "See Listing Optimization",
                  to: "/amazon-services/listing-optimization"
                }
              ]
            }
          }
        },
        {
          title: "Launching before stock, tax and product rules are ready",
          bad: {
            label: "What holds brands back",
            lead: "Ads go live, then listings are blocked or stock is stuck because a registration or product check was missed.",
            body: "Each region has its own VAT or GST, fulfillment network and product safety rules. One missing step can stop a launch for weeks."
          },
          good: {
            label: "How we fix it",
            lead: "We plan the setup before stock ships.",
            body: "A launch checklist per market: account, Brand Registry, VAT or GST with your tax adviser, GPSR in the EU, FBA route and inventory, then ads."
          },
          card: {
            label: "The launch checklist",
            tag: "Per market",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Step",
                  "Before launch"
                ],
                rows: [
                  {
                    n: "Selling account",
                    a: "Europe, North America or country account",
                    top: false
                  },
                  {
                    n: "Brand Registry",
                    a: "Checked for the new market",
                    top: false
                  },
                  {
                    n: "VAT or GST",
                    a: "Planned with your tax adviser",
                    top: false
                  },
                  {
                    n: "Product safety",
                    a: "GPSR responsible person in the EU",
                    top: false
                  },
                  {
                    n: "Fulfillment",
                    a: "Pan-European FBA, UK FBA or local FBA",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "The checklist changes by region. Ads start only when listings and stock are ready."
              }
            ],
            foot: {
              bold: "No ads before the stock can sell.",
              text: [
                "Stock planning runs with your account plan. ",
                {
                  t: "a",
                  label: "See Account Management",
                  to: "/amazon-services/account-management"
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
        "International growth from the team that also runs your ads, listings and stock"
      ],
      text: "A new market works when ads, listings, stock and account health move together. We run all of them in every marketplace you sell in.",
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
      type: "process",
      eyebrow: "Our process",
      title: "How we take your brand into a new Amazon market",
      text: "We pick the market, plan the setup, build the listings and ads for it, and scale only when the numbers hold.",
      setupTag: "First: market choice and setup",
      setup: [
        {
          n: "1",
          title: "Pick the market",
          text: "We size search demand, competition, prices and margin after Amazon fees in each candidate market, then recommend where to go first.",
          incLabel: "What’s included:",
          bullets: [
            "Search demand per market",
            "Competitor prices and reviews",
            "Margin after fees"
          ]
        },
        {
          n: "2",
          title: "Plan the setup",
          text: "Accounts, Brand Registry, VAT or GST with your tax adviser, product rules and the FBA route, agreed before stock ships.",
          incLabel: "What’s included:",
          bullets: [
            "Launch checklist per market",
            "FBA and inventory plan",
            "Launch date set"
          ]
        }
      ],
      loopTag: "Then: listings, ads, launch and scale",
      loop: [
        {
          n: "3",
          title: "Build local listings",
          text: "Titles, bullets, backend keywords and A+ written from local keyword research in the market's language.",
          incLabel: "What’s included:",
          bullets: [
            "Local keyword research",
            "Local units and sizes",
            "A+ adapted per market"
          ]
        },
        {
          n: "4",
          title: "Build PPC per market",
          text: "New campaigns, match types and bids in the local currency, with budgets set for a launch in that market.",
          incLabel: "What’s included:",
          bullets: [
            "Campaigns rebuilt per market",
            "Bids in local currency",
            "Launch budget agreed"
          ]
        },
        {
          n: "5",
          title: "Launch and rank",
          text: "The first 90 days: ads carry the sales while reviews and organic rank build. We adjust bids and stock daily.",
          incLabel: "What’s included:",
          bullets: [
            "Vine and review plan",
            "Coupons and deals for rank",
            "Daily bid and stock checks"
          ]
        },
        {
          n: "6",
          title: "Scale and add markets",
          text: "Once a market holds its TACoS target, we scale it and use what worked to plan the next one.",
          incLabel: "What’s included:",
          bullets: [
            "TACoS per ASIN per market",
            "Winners copied across markets",
            "Next market planned"
          ]
        }
      ],
      pills: [
        "Market plan",
        "Checklist",
        "Launch",
        "Monthly review"
      ],
      hub: "Growth Engine"
    },
    {
      type: "tech",
      eyebrow: "Olifant AI",
      title: "Every launch is backed by data and run by a specialist",
      text: "Olifant AI supports the analysis of Sponsored Ads data across every marketplace you sell in, so we compare ACoS, TACoS and conversion market by market and see which marketplace gives the best return on your budget.",
      images: [
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp"
      ],
      topLabel: "Tech",
      topText: "Data per marketplace",
      youText: "You are here!",
      youArrow: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
      bottomLabel: "Talent",
      bottomText: "Launch plans per market",
      mobile: [
        {
          title: "Tech",
          text: "Data per marketplace",
          you: false
        },
        {
          title: "You are here",
          text: "Your brand, your goals and your data",
          you: true
        },
        {
          title: "Talent",
          text: "Launch plans per market",
          you: false
        }
      ]
    },
    {
      type: "founders",
      eyebrow: "Client success stories",
      title: "Hear it from the founders",
      text: "Brand owners on working with the team that runs their Amazon accounts.",
      items: [
        {
          to: "https://vimeo.com/1010185377",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp",
          alt: "Adriano Bordoli, CEO at Balanced Tiger, video testimonial",
          badge: "+171% Monthly Revenue",
          name: "Adriano Bordoli",
          role: "CEO at Balanced Tiger"
        },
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
        }
      ]
    },
    {
      type: "team",
      eyebrow: "Your team",
      title: "Meet our Amazon team",
      text: "Every new market gets the full team that runs your home account, led by specialists with 7+ years on Amazon.",
      cards: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Account manager",
          text: "Owns your plan across markets, reports TACoS per market every month and keeps launches, stock and budgets on schedule."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          title: "PPC specialist",
          text: "Builds campaigns in each local currency and tunes them daily after launch."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          title: "Listing specialist",
          text: "Researches local searches and writes listings in the language of each market."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          title: "Designer",
          text: "Adapts images, A+ and the Brand Store for each country."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          title: "Video editor",
          text: "Localizes product videos with captions and voice for each market."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Catalog specialist",
          text: "Handles product rules, compliance documents and stock moves between regions."
        }
      ]
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Amazon international expansion",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Markets we already run",
          text: "In September 2026 we ran ads for brands in 14 Amazon marketplaces."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Rebuilt for each market",
          text: "Keywords, listings and campaigns built for each market from its own search data."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Part of Amazon's NSI+ program",
          text: "An invite-only Amazon program that gives brands that qualify extra Amazon support and benefits when they open a new market."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Every market in the same hands",
          text: "One account manager and one report across all your marketplaces."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "A local agency per country",
          "Doing it yourself"
        ],
        rows: [
          {
            label: "Markets covered",
            cells: [
              "North America, Europe, UK, Australia, Japan and the Middle East",
              "One country",
              "Wherever you can manage"
            ]
          },
          {
            label: "Keyword research",
            cells: [
              "New for every market",
              "Local only",
              "US keywords translated"
            ]
          },
          {
            label: "Listings",
            cells: [
              "Written from local searches, in the language",
              "Local only",
              "Translation tool"
            ]
          },
          {
            label: "PPC",
            cells: [
              "Rebuilt per market, bids in local currency",
              "Separate strategy per agency",
              "US campaigns copied"
            ]
          },
          {
            label: "Setup and compliance",
            cells: [
              "Checklist per market before stock ships",
              "Varies",
              "Learned as you go"
            ]
          },
          {
            label: "Reporting",
            cells: [
              "TACoS per ASIN per market, in one report",
              "One report per agency",
              "Seller Central totals"
            ]
          },
          {
            label: "Your contacts",
            cells: [
              "One account manager for every market",
              "One agency per country",
              "You"
            ]
          },
          {
            label: "Who runs it",
            cells: [
              "Amazon specialists with 7+ years on Amazon",
              "Varies",
              "Whoever has time"
            ]
          }
        ]
      }
    },
    {
      type: "cta",
      title: "How your international expansion starts",
      text: "You see which market we would open first, what it needs and how the first 90 days would run, before you commit.",
      steps: [
        {
          n: "1",
          title: "Tell us where you sell",
          text: "Share your brand, your current marketplaces and the markets you are considering. If a market does not fit your margins, we tell you."
        },
        {
          n: "2",
          title: "Get your market plan",
          text: "You get the market we would open first, the setup checklist, the launch budget and the team who would run it."
        },
        {
          n: "3",
          title: "Meet your team",
          text: "Meet the account manager and specialists who would run your new market, then agree the launch date."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair international expansion with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC Management",
          text: "Campaigns built for every marketplace you sell in, with bids in local currency.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Listing Optimization",
          text: "Titles, bullets, images and A+ written for the shoppers in each market.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/product-launch",
          title: "Amazon Product Launch",
          text: "A launch plan for new products, from listing to first reviews and rank.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Ads, listings, stock and account health run by one dedicated team.",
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
          q: "What do Amazon international expansion services include?",
          a: "Choosing the first market, planning the setup (accounts, Brand Registry, tax, product rules and fulfillment), building listings and PPC for that market, running the launch and reporting TACoS per market. We run it as part of your Amazon account management, so every market sits with the same team."
        },
        {
          q: "Which Amazon marketplace should I expand to first?",
          a: "For most US brands the UK or Canada is the easiest first step, because the language is the same. Germany is Amazon's largest marketplace in Europe. We compare search demand, competition and margin after fees in each candidate market, then recommend one for your product."
        },
        {
          q: "Do I need a separate Amazon account for each country?",
          a: "Not always. A North America account covers the US, Canada and Mexico, and a Europe account covers Amazon's European stores, including the UK. Japan and Australia each need their own country account."
        },
        {
          q: "Do I need VAT to sell on Amazon in Europe?",
          a: "In most cases you need a VAT registration in each country where your stock is stored, and Pan-European FBA requires one in every storage country. Your tax adviser confirms what applies to your business. We plan the registrations into the launch checklist so stock is not stuck waiting."
        },
        {
          q: "What is Pan-European FBA?",
          a: "An Amazon program that stores your stock in France, Germany, Italy, Spain or Poland and moves it between those countries based on demand, so your products stay Prime eligible across them. You need the same listings in those stores and VAT registrations where stock is held."
        },
        {
          q: "Is the UK part of Pan-European FBA?",
          a: "No. Since January 1, 2021 the UK is outside Pan-European FBA, so UK stock and UK VAT are planned separately from the EU."
        },
        {
          q: "Do you translate Amazon listings?",
          a: "We write each listing from local keyword research in the market's language, so the title, bullets and backend keywords use the words shoppers in that market type. A word-for-word translation of the US listing misses those searches."
        },
        {
          q: "How long does an international Amazon launch take?",
          a: "Setup takes from a few weeks to a few months, depending on tax registrations and product rules. After launch, across our managed accounts, sponsored ads settle in 30 to 60 days and organic rank takes 60 to 90 days."
        },
        {
          q: "How do you measure whether a new market is working?",
          a: "TACoS per ASIN per market: ad spend against total sales, including organic. ACoS runs high at launch because ads carry most sales, so TACoS and profit after fees show whether the market is paying back."
        }
      ]
    },
    {
      type: "final",
      titleLines: [
        "See where your brand could sell next on Amazon"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonInternationalExpansion = () => (
  <AmazonPage data={AMAZON_INTERNATIONAL_EXPANSION_DATA} pageClass="az-international-expansion" />
);

export default AmazonInternationalExpansion;