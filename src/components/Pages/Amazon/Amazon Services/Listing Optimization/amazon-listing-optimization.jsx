import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-listing-optimization.css';

/* ==========================================================
   amazon-listing-optimization.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_LISTING_OPTIMIZATION_DATA = {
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
        label: "Listing Optimization"
      }
    ],
    titleLines: [
      "Amazon Listing Optimization Services That Turn Clicks Into Customers"
    ],
    subtitle: "Your specialists rewrite titles, copy, images and A+ Content around real shopper questions and keywords, so more shoppers find your products and buy.",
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
    footNote: "Results from full Amazon management, including listing work.",
    cases: [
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
      label: "See Amazon results",
      to: "/case-studies",
      pre: ""
    }
  },
  sections: [
    {
      eyebrow: "Examples",
      title: "Amazon listings we optimized, live today",
      text: "Four client listings, each linked to its live Amazon page.",
      type: "examples",
      cards: [
        {
          brand: "Onsen Secret",
          cat: "Nail care",
          live: "https://www.amazon.com/dp/B08VV26W43",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d3792945264aecdc291d7_onsen-nail-cuticle-serum.webp",
          titleLabel: "Title",
          title: "ONSEN Nail & Cuticle Cream Treatment w/Japanese Tsubaki, Jojoba & Lavender Oil, Shea Butter – Strengthens Nails, Softens Cuticles - Daily Repair Care (1 Count/15 ml)",
          bulletsLabel: "Bullet points",
          bullets: [
            {
              b: "FIRST-OF-ITS-KIND FORMULA",
              text: "The original cuticle & nail serum, trusted by millions since 2005. Developed over 20 years, perfected for nail and cuticle repair. Unlike greasy oils or heavy creams, this fast-absorbing treatment strengthens, restores, and protects. Ideal for weak, damaged nails & gel/acrylic recovery."
            },
            {
              b: "ENZYME-ACTIVATED REPAIR",
              text: "Powered by Japanese White Pagoda Flower Enzymes, which are 20x stronger than Vitamin C & E. This ultra-potent formula absorbs instantly, boosting hydration, reducing brittleness, and accelerating your natural nail growth."
            },
            {
              b: "DEEP NOURISHMENT & HYDRATION",
              text: "A luxurious blend of organic, cold-pressed Japanese Tsubaki, Jojoba, and Rice Bran oils, plus Shea & Cocoa Butter. Softens dry, cracked cuticles while enhancing nail flexibility and strength."
            }
          ],
          aplusLabel: "A+ Content",
          aplus: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d3aee101c74f40a4b0176_onsen-secret-amazon-a-plus-content.webp",
          didLabel: "What we did:",
          did: "Brand Analytics showed that “cuticle oil” searches were losing money, so we moved the listing and the ads to “cuticle cream” terms. Every listing was A/B tested across the main image, title, bullets and A+ Content.",
          resultBig: "+$95,934",
          resultText: "monthly Amazon revenue",
          caseTo: "#",
          caseLabel: "Case study"
        },
        {
          brand: "Wedge Guys",
          cat: "Golf",
          live: "https://www.amazon.com/dp/B079YM7Y6J",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d37960e4b7657b52b5e3d_wedge-guys-golf-grip-kit.webp",
          titleLabel: "Title",
          title: "Golf Grip Kits for Regripping Golf Clubs - Professional Quality - Options Include Hook Blade, 15 or 30 Tape Strips, 5 or 8 oz Solvent, Grip Tape Remover, Bench Vise & Rubber Clamp",
          bulletsLabel: "Bullet points",
          bullets: [
            {
              b: "DELUXE GOLF REGRIPPING KIT",
              text: "Professional quality and contains everything you need to easily regrip up to 15 golf clubs from the comfort of your own home."
            },
            {
              b: "RETRACTABLE HOOK BLADE",
              text: "Made of High Strength Carbon Steel, Wedge Guys Golf Grip Remover has been tested to last well over 100 grips removed."
            },
            {
              b: "GOLF GRIP TAPE STRIPS",
              text: "The Wedge Guys Regripping Golf Club Kit includes 15 2” x 10” premium double sided adhesive golf club grip tape tape strips that are easy-to-peel and won’t bunch up during installation."
            }
          ],
          aplusLabel: "A+ Content",
          aplus: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d3aef0bb4f6ccf1f0a2fe_wedge-guys-amazon-a-plus-content.webp",
          didLabel: "What we did:",
          did: "The title lists everything in the kit, each bullet covers one tool, and the A+ Content shows the regrip in five steps. Every main image change was tested in Manage Your Experiments first.",
          resultBig: "+391%",
          resultText: "Amazon sales",
          caseTo: "#",
          caseLabel: "Case study"
        },
        {
          brand: "Coat Defense",
          cat: "Pet care",
          live: "https://www.amazon.com/dp/B0FDGQ3CCW",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d34df009a77930fe28b47_coat-defense-preventative-powder.webp",
          titleLabel: "Title",
          title: "COAT DEFENSE Daily Preventative Powder | Made in USA | 9oz Precision Point Waterless Dog Shampoo & Pet Deodorizer for Smelly Dogs | Provides Anti Itch Relief | Dog Shampoo for Dry Itchy Skin",
          bulletsLabel: "Bullet points",
          bullets: [
            {
              b: "Supports Healthy Skin",
              text: "this Coat Defense powder helps soothe sensitive or irritated skin, keeping the coat clean, dry, and comfortable. Helps maintain a healthy coat and prevents buildup"
            },
            {
              b: "Natural Moisture Control",
              text: "absorbs sweat and excess moisture to reduce odor and maintain a fresh coat. Helps prevent irritation from dampness"
            },
            {
              b: "Non-Toxic, Talc-Free",
              text: "lightweight, safe formula that conditions the coat between baths. Ideal for regular use to keep your dog’s skin and coat balanced and healthy"
            }
          ],
          aplusLabel: "A+ Content",
          aplus: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d3af026db867334aeaee9_coat-defense-amazon-a-plus-content.webp",
          didLabel: "What we did:",
          did: "Listings and A+ Content rebuilt around the symptoms owners want solved: itch, yeast, odor and irritation. Each bullet opens with one benefit.",
          resultBig: "16.4% → 11.9%",
          resultText: "Amazon TACoS since March 2026",
          caseTo: "#",
          caseLabel: "Case study"
        },
        {
          brand: "Bullstrap",
          cat: "Phone cases",
          live: "https://www.amazon.com/dp/B0CRML549Z",
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d379a56c7579f39d77ff1_bullstrap-leather-iphone-case.webp",
          titleLabel: "Title",
          title: "Bullstrap Minimalist Open Bottom Leather Case for iPhone 15 Pro Max",
          bulletsLabel: "Bullet points",
          bullets: [
            {
              b: "Unmatched Leather iPhone 15 Pro Max Case",
              text: "Every Bullstrap case is meticulously handcrafted from the finest full-grain leather, offering a flawless, precise fit that hugs your iPhone without unnecessary bulk. Designed with both aesthetics and functionality in mind, it features precisely engineered cutouts for effortless access to all buttons and ports. The addition of a raised bezel provides extra screen protection, ensuring that premium craftsmanship never comes at the cost of durability."
            },
            {
              b: "Seamless MagSafe Integration",
              text: "Built with precisely aligned magnets, our iPhone 15 Pro Max leather case MagSafe compatible ensures a strong, reliable MagSafe connection for effortless charging and seamless accessory compatibility. The ultra-slim, no-bulk design maintains your iPhone’s sleek profile while offering enhanced functionality. Thoughtfully placed cutouts provide instant access to ports and controls, ensuring an intuitive and refined user experience."
            },
            {
              b: "Elevated Aesthetics, Unrivaled Feel",
              text: "The rich texture of our premium leather not only enhances your iPhone’s sleek design but also brings an unmistakable sense of refinement to your everyday carry. As it ages, the leather softens and deepens in character, creating a stunning patina that reflects your lifestyle. Every leather iPhone case is crafted with micro-precision cutting technology for a flawless, no-gap fit—because premium design should be as functional as it is beautiful."
            }
          ],
          aplusLabel: "A+ Content",
          aplus: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1d3af234511a218181d4ee_bullstrap-amazon-a-plus-content.webp",
          didLabel: "What we did:",
          did: "Titles, bullets and backend keywords rebuilt to rank for the searches shoppers use, in the brand voice from its own store.",
          resultBig: "+85%",
          resultText: "monthly Amazon revenue in 6 months",
          caseTo: "#",
          caseLabel: "Case study"
        }
      ],
      note: "Text and images as they appear on each product page today."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three reasons Amazon listings do not convert",
      text: "How we fix each problem, from keyword research to A/B tests.",
      rows: [
        {
          title: "Keywords that Amazon never indexed",
          bad: {
            label: "What holds brands back",
            lead: "Your listing only appears for searches Amazon has indexed it for. Many listings miss searches their shoppers use every day.",
            body: "The same keyword is repeated in the title and bullets, while the terms that bring sales are missing from the copy and the backend fields."
          },
          good: {
            label: "How we fix it",
            lead: "Keywords taken from your own search data.",
            body: [
              "We take keywords from your Search Query Performance and Brand Analytics reports, give each one a place in the title, bullets or backend, and check that Amazon has indexed it. For ",
              {
                t: "a",
                label: "Onsen Secret",
                to: "#"
              },
              ", this data showed “cuticle oil” searches losing money, so the listing moved to “cuticle cream” terms."
            ]
          },
          card: {
            label: "Where each keyword goes",
            tag: "Keyword plan",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Keyword type",
                  "Where it goes"
                ],
                rows: [
                  {
                    n: "Main keyword",
                    a: "Title, at the start",
                    top: false
                  },
                  {
                    n: "Features and benefits",
                    a: "Bullet points",
                    top: false
                  },
                  {
                    n: "Synonyms and spelling variants",
                    a: "Backend search terms",
                    top: false
                  },
                  {
                    n: "Questions shoppers ask",
                    a: "A+ Content and images",
                    top: false
                  },
                  {
                    n: "Terms that lose money",
                    a: "Removed",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Each keyword is checked for indexing after the update."
              }
            ],
            foot: {
              bold: "Every keyword has one place.",
              text: [
                "How we rank listings. ",
                {
                  t: "a",
                  label: "See Amazon SEO",
                  to: "/amazon-services/seo"
                }
              ]
            }
          }
        },
        {
          title: "Copy that lists features and skips the questions",
          bad: {
            label: "What holds brands back",
            lead: "Bullets written from the spec sheet say what the product is made of. They do not say whether it solves the shopper’s problem.",
            body: "The doubts that stop an order are in your reviews, customer questions and return reasons, and the copy never mentions them."
          },
          good: {
            label: "How we fix it",
            lead: "Copy written from your reviews.",
            body: [
              "We read your reviews and your competitors’ reviews, list the questions shoppers ask before buying and answer each one in a bullet, an image or an A+ module. ",
              {
                t: "a",
                label: "Elite Jumps",
                to: "#"
              },
              " lifted its conversion rate by 51% across the listings we optimized."
            ]
          },
          card: {
            label: "The same bullet, written twice",
            tag: "Example",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "Written from the spec sheet",
                    lines: [
                      "Lists materials and sizes",
                      "Same claims as every competitor",
                      "Doubts left unanswered"
                    ],
                    result: "Shopper keeps comparing"
                  },
                  {
                    tone: "ok",
                    title: "Written from reviews",
                    lines: [
                      "Opens with the benefit",
                      "Answers the top review questions",
                      "Proof next to each claim"
                    ],
                    result: "Shopper adds to cart"
                  }
                ]
              },
              {
                kind: "note",
                text: "The questions come from your reviews, customer questions and return reasons."
              }
            ],
            foot: {
              bold: "Each bullet answers one question.",
              text: [
                "Conversion rates by category. ",
                {
                  t: "a",
                  label: "Read our conversion research",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Changes that go live without a test",
          bad: {
            label: "What holds brands back",
            lead: "A new title or main image goes live and nobody measures what it did.",
            body: "A change can lower conversion as easily as lift it. Without a test, you find out when sales drop."
          },
          good: {
            label: "How we fix it",
            lead: "Every change tested with Amazon experiments.",
            body: [
              "We run the new version against the current one in Manage Your Experiments and keep the one that converts better. ",
              {
                t: "a",
                label: "Eleva Nutrition",
                to: "#"
              },
              " ran 12 of these tests after we rebuilt its listing, and its ad conversion rate went from 6.8% to 12.9%."
            ]
          },
          card: {
            label: "What we test and measure",
            tag: "Manage Your Experiments",
            blocks: [
              {
                kind: "table2",
                head: [
                  "What we test",
                  "What we measure"
                ],
                rows: [
                  {
                    n: "Main image",
                    a: "Click-through rate",
                    top: false
                  },
                  {
                    n: "Title",
                    a: "Clicks and conversion",
                    top: false
                  },
                  {
                    n: "Bullet points",
                    a: "Conversion rate",
                    top: false
                  },
                  {
                    n: "A+ Content",
                    a: "Conversion rate",
                    top: false
                  },
                  {
                    n: "Winning version",
                    a: "Kept on the listing",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "After each test we also check sales and keyword rank."
              }
            ],
            foot: {
              bold: "The better version stays."
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "An Amazon listing optimization agency that owns the work"
      ],
      text: "We agree the priorities with you, make the changes and report every week on conversion, sales and keyword visibility.",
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
      eyebrow: "What we optimize",
      title: "Every part of your listing has one job",
      text: "We write or design each part for where it works: in search, on the product page or behind the listing.",
      type: "parts",
      cards: [
        {
          n: "01",
          tag: "In search",
          title: "Title",
          text: "Tells Amazon and the shopper what the product is. The main keyword comes first, then the details that win the click."
        },
        {
          n: "02",
          tag: "In search",
          title: "Main image",
          text: "Wins the click in the search results. We test it against the current image with Amazon experiments."
        },
        {
          n: "03",
          tag: "On the product page",
          title: "Bullet points",
          text: "Answer the questions shoppers ask most, in the order your reviews raise them."
        },
        {
          n: "04",
          tag: "On the product page",
          title: "Image gallery",
          text: [
            "Each image answers one question a shopper has before buying. ",
            {
              t: "a",
              label: "See Photo and Video",
              to: "/creative-studio/product-photo-video"
            }
          ]
        },
        {
          n: "05",
          tag: "On the product page",
          title: "A+ Content",
          text: "Explains the product in depth and compares it with the rest of your range."
        },
        {
          n: "06",
          tag: "On the product page",
          title: "Brand Story",
          text: "Introduces your brand and links to your other products."
        },
        {
          n: "07",
          tag: "Behind the listing",
          title: "Backend search terms",
          text: "Hold the keywords that do not fit the copy, such as synonyms and spelling variants."
        },
        {
          n: "08",
          tag: "Behind the listing",
          title: "Variations",
          text: "Put sizes and colors on one page, so their reviews and sales count together."
        }
      ]
    },
    {
      type: "timeline",
      eyebrow: "Our process",
      title: "How we optimize your Amazon listings",
      text: "Research first, fix what needs work, then measure every change.",
      steps: [
        {
          n: "1",
          title: "Research & audit",
          text: "We review keywords, competing listings, search data and customer feedback to find the gaps that matter for each product."
        },
        {
          n: "2",
          title: "Strategy & copy",
          text: "We agree the priorities with you, keep strong content and write clear titles, bullets, descriptions and backend search terms."
        },
        {
          n: "3",
          title: "Visual & A+ design",
          text: "We create images and A+ Content around product use, buyer questions and your brand. Video and Brand Store work can be added to your plan."
        },
        {
          n: "4",
          title: "Tracking & monitoring",
          text: "We run Amazon experiments, check indexing, keyword visibility and conversion, and report every week on what changed."
        }
      ]
    },
    {
      type: "team",
      eyebrow: "Your team",
      title: "Meet your dedicated Amazon listing team",
      text: "Four specialists work on your listings, with one main point of contact.",
      cards: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Account manager",
          text: "Owns your plan and targets. Your main point of contact, reachable any day in Slack or on a call."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          title: "Listing and SEO specialist",
          text: "Researches keywords and buyer questions, writes listing copy and checks relevance and indexing, product by product."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          title: "Creative specialist",
          text: "Plans images, video and A+ design around how shoppers use the product and prepares the content tests."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          title: "Catalog manager",
          text: "Fixes catalog structure, variation and listing issues and follows each Seller Central case until it is closed."
        }
      ]
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Amazon listing optimization",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Listings tested on Amazon",
          text: "We test images, titles, bullets and A+ Content with Amazon’s Manage Your Experiments and keep the version that converts better."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Copy built from shopper reviews",
          text: "We read your reviews and customer questions, and your competitors’, to find what shoppers need to know before they buy."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Listings and ads, planned together",
          text: "Your listing specialist works with your PPC specialist, so the keywords and messages in your ads match what your listing says."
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
      text: "Founders on working with Olifant Digital. Each result comes from full Amazon management.",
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
      title: "How Amazon listing optimization starts",
      text: "You see the plan before you pay us anything.",
      steps: [
        {
          n: "1",
          title: "Tell us about your listings",
          text: "Share your brand, your main products and where conversion is weak. We tell you whether we can help."
        },
        {
          n: "2",
          title: "Get your listing plan",
          text: "You get the listings we would fix first, the scope of work, the team and the monthly fee."
        },
        {
          n: "3",
          title: "Meet your listing specialist",
          text: "Talk to the specialist and account manager who would run the work before you sign. Once you agree, we start with the listing audit."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair listing optimization with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "PPC, listings, catalog and account health run by your dedicated Amazon team.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP, managed around your agreed goals.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/seo",
          title: "Amazon SEO",
          text: "Keyword research, listing relevance and organic visibility, coordinated with your PPC strategy.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/product-launch",
          title: "Product Launch",
          text: "New ASIN launches with a coordinated listing, advertising and inventory plan.",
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
          q: "We’ve already optimized our listings. Can you still help?",
          a: "Yes. We review your search data, copy, images and customer feedback first. What performs well stays, and the plan covers only the gaps."
        },
        {
          q: "How long does it take to optimize a listing?",
          a: "It depends on the number of products, the research and creative work, and your approvals. We agree the delivery schedule in your plan. A/B tests need extra time and enough traffic to show a clear result."
        },
        {
          q: "Will optimizing my listing hurt my current rankings?",
          a: "We protect them. We review your current search data, keep the keywords that already bring sales and check indexing, keyword visibility and sales after every change. Where Amazon allows an experiment, we test the new content before rolling it out."
        },
        {
          q: "What results should I expect from listing optimization?",
          a: "A clearer, more relevant listing that turns more visitors into buyers. We measure conversion, sales and keyword visibility after every change. Results also depend on your price, reviews, competition, traffic and stock."
        },
        {
          q: "What do your Amazon listing optimization services include?",
          a: "Keyword research, titles, bullets, descriptions and backend search terms, image briefs and A+ Content, plus A/B tests with Amazon’s Manage Your Experiments. Every change is guided by your search term and sales data, and we track conversion, organic rank and sales after each update."
        },
        {
          q: "How much does Amazon listing optimization cost?",
          a: [
            "Listing optimization is included in our full-service Amazon account management. Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. If performance does not improve in 60 days, we refund our management fees. ",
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
        "See what better listings could add to your profit"
      ],
      text: "Get your free marketing plan, with the listing priorities, scope and cost.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonListingOptimization = () => (
  <AmazonPage data={AMAZON_LISTING_OPTIMIZATION_DATA} pageClass="az-listing-optimization" />
);

export default AmazonListingOptimization;