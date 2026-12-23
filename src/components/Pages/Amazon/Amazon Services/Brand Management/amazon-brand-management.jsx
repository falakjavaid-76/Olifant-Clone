import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-brand-management.css';

/* ==========================================================
   amazon-brand-management.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_BRAND_MANAGEMENT_DATA = {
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
        label: "Brand Management"
      }
    ],
    titleLines: [
      "Amazon Brand Management Services That Protect Your Brand and Grow Sales"
    ],
    subtitle: "Your specialists run your Brand Store, A+ Content, catalog and Amazon case support, so your brand looks the same everywhere shoppers find it.",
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
    footNote: "Results from full Amazon management, including brand work.",
    cases: [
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
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three problems that cost brands sales on Amazon",
      text: "Next to each problem you see how we fix it.",
      rows: [
        {
          title: "Other sellers on your listings",
          bad: {
            label: "What holds brands back",
            lead: "Other sellers on your listings can win the Featured Offer (the Buy Box), undercut your price and leave shoppers unsure who sells the real product.",
            body: "Without records and the right Amazon report, the same offers keep coming back."
          },
          good: {
            label: "OUR APPROACH",
            lead: "Every offer checked, every real violation reported with evidence.",
            body: "We check the sellers on your listings and the evidence behind each offer. When there is a counterfeit, trademark or listing policy violation, we build the case with your records, file it through Brand Registry and follow it up until Amazon responds."
          },
          card: {
            label: "OFFER REVIEW",
            tag: "EXAMPLE",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "OFFER",
                  "OBSERVATION",
                  "NEXT STEP"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Your offer"
                    },
                    {
                      k: "pill",
                      text: "Holds the Featured Offer",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Monitor"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Unknown seller"
                    },
                    {
                      k: "pill",
                      text: "Same ASIN, lower price",
                      tone: "no"
                    },
                    {
                      k: "bold",
                      text: "Check the offer"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Counterfeit found"
                    },
                    {
                      k: "pill",
                      text: "Evidence collected",
                      tone: "no"
                    },
                    {
                      k: "bold",
                      text: "Report a Violation"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "Amazon makes the final call, so every report is built on evidence."
            }
          }
        },
        {
          title: "Listing changes you did not make",
          bad: {
            label: "What holds brands back",
            lead: "Titles, images or variations on your listings change without your approval, often after another seller or a catalog update edits them.",
            body: "Shoppers then see the wrong product details, and sales drop before anyone notices."
          },
          good: {
            label: "OUR APPROACH",
            lead: "Your approved content restored through catalog cases.",
            body: "We compare each listing with your approved content and product records. Your specialist corrects what can be fixed in Seller Central, opens a catalog case for the rest and tracks it until the listing is right again."
          },
          card: {
            label: "LISTING REVIEW",
            tag: "EXAMPLE",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "FIELD",
                  "CONCERN",
                  "NEXT STEP"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Title"
                    },
                    {
                      k: "pill",
                      text: "Content differs",
                      tone: "no"
                    },
                    {
                      k: "bold",
                      text: "Restore approved title"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Main image"
                    },
                    {
                      k: "pill",
                      text: "Unexpected image",
                      tone: "no"
                    },
                    {
                      k: "bold",
                      text: "Re-upload approved image"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Variation"
                    },
                    {
                      k: "pill",
                      text: "Relationship unclear",
                      tone: "no"
                    },
                    {
                      k: "bold",
                      text: "Open catalog case"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "Every correction is backed by your approved content and product records."
            }
          }
        },
        {
          title: "A brand that looks different on every page",
          bad: {
            label: "What holds brands back",
            lead: "Your Brand Store, A+ Content and images were made at different times, by different people, in different styles.",
            body: "A shopper who moves from search to your listing and your store sees three different brands, and trust drops."
          },
          good: {
            label: "OUR APPROACH",
            lead: "One brand guide for your store, A+ and images.",
            body: [
              "Our creative team sets your brand rules once, then rebuilds your Brand Store, A+ Content and Brand Story so every page looks like the same brand. See ",
              {
                t: "a",
                label: "Brand Guidelines",
                to: "/amazon-services/brand-management"
              },
              "."
            ]
          },
          card: {
            label: "BRAND CONSISTENCY CHECK",
            tag: "EXAMPLE",
            blocks: [
              {
                kind: "svtable",
                head: [
                  "PAGE",
                  "WHAT WE FIND",
                  "NEXT STEP"
                ],
                rows: [
                  [
                    {
                      k: "text",
                      text: "Brand Store"
                    },
                    {
                      k: "pill",
                      text: "Old banner style",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Redesign to brand guide"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "A+ Content"
                    },
                    {
                      k: "pill",
                      text: "Different fonts and colors",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Rebuild the modules"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Main images"
                    },
                    {
                      k: "pill",
                      text: "Mixed backgrounds",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "One image standard"
                    }
                  ],
                  [
                    {
                      k: "text",
                      text: "Brand Story"
                    },
                    {
                      k: "pill",
                      text: "Missing on most ASINs",
                      tone: "ok"
                    },
                    {
                      k: "bold",
                      text: "Add to every ASIN"
                    }
                  ]
                ]
              }
            ],
            foot: {
              bold: "One set of brand rules for every page shoppers see."
            }
          }
        }
      ]
    },
    {
      type: "metrics",
      titleLines: [
        "An Amazon brand management agency that owns the work"
      ],
      text: "We agree the priorities with you, run the brand and case work, and report every week on what changed.",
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
          label: "Years of specialist experience"
        },
        {
          value: "98%",
          label: "Client retention rate"
        }
      ]
    },
    {
      type: "services",
      eyebrow: "WHAT WE DO",
      titleLines: [
        "What's included in our Amazon brand management services"
      ],
      text: "Brand Registry, catalog and seller checks, Amazon cases, Brand Store and A+ Content, run by dedicated specialists.",
      cards: [
        {
          tag: "REGISTRY",
          title: "Brand Registry support",
          text: "We check eligibility, prepare the enrollment details and work with the roles your brand gives us. The trademark owner enrolls the brand, and we take it from there."
        },
        {
          tag: "CATALOG",
          title: "Catalog and offer review",
          text: "We check the sellers on your listings, your brand details and variations, and compare them with your records to find what changed and why."
        },
        {
          tag: "SUPPORT",
          title: "Amazon cases with evidence",
          text: "We organize your product records and evidence and file each case through the right Amazon process, including Report a Violation for counterfeit and trademark issues."
        },
        {
          tag: "ACCOUNT HEALTH",
          title: "Account health support",
          text: "We review Amazon notices with you and coordinate the fixes. Suspensions and deeper account health work go to our Account Health team."
        },
        {
          tag: "BRAND STORE",
          title: "Brand Store design and updates",
          text: "We design and update your Brand Store with clear navigation, consistent imagery and pages for the products and promotions in your plan. We review available Store analytics and mobile presentation to guide further changes."
        },
        {
          tag: "CONTENT",
          title: "A+ Content and Brand Story",
          text: "Where eligible, we create A+ Content and Brand Story modules with consistent design, accurate copy, lifestyle imagery and clear comparisons."
        }
      ],
      icons: false
    },
    {
      type: "process",
      eyebrow: "Our process",
      title: "How we protect and grow your brand",
      text: "We keep what works, fix the gaps and make sure every open issue has an owner and a next step.",
      setupTag: "START WITH A BRAND REVIEW",
      setup: [
        {
          n: "1",
          title: "Brand review and priorities",
          text: "We review your Brand Registry access, the sellers and changes on your listings, your Brand Store, A+ Content and any Amazon notices, then set priorities around your products and goals.",
          incLabel: "What’s included:",
          bullets: [
            "Content and catalog gaps",
            "Brand Registry access checked",
            "Priorities agreed before you sign"
          ]
        },
        {
          n: "2",
          title: "Build on what works",
          text: "We keep the Store and A+ content that works, line up your brand assets and set up the access we need. Where your brand qualifies, we prepare Transparency or Project Zero applications with you.",
          incLabel: "What’s included:",
          bullets: [
            "Strong content kept",
            "Roles and access set up",
            "Product and brand records organized"
          ]
        }
      ],
      loopTag: "ONGOING REVIEW AND WEEKLY UPDATES",
      loop: [
        {
          n: "3",
          title: "Listing and seller checks",
          text: "Your specialists check your listings, sellers and catalog on a set schedule and decide the next action for every issue they find.",
          incLabel: "What’s included:",
          bullets: [
            "Offers and content reviewed",
            "Issues prioritized",
            "An owner and next step for each issue"
          ]
        },
        {
          n: "4",
          title: "Cases with evidence",
          text: "We collect the records for each case, file it through the right Amazon process and follow it up until Amazon responds.",
          incLabel: "What’s included:",
          bullets: [
            "Evidence organized",
            "Right Amazon process chosen",
            "Case status tracked"
          ]
        },
        {
          n: "5",
          title: "Brand Store and A+ updates",
          text: "We update your Store, A+ and Brand Story for product priorities, launches and promotions, with stock and margins in mind, and test A+ where Amazon allows it.",
          incLabel: "What’s included:",
          bullets: [
            "Content and promotion updates",
            "A+ tests",
            "Coordinated with your PPC specialist"
          ]
        },
        {
          n: "6",
          title: "Weekly brand report",
          text: "Every week you see what changed, which cases are open, what needs your decision and how sales and conversion are moving.",
          incLabel: "What’s included:",
          bullets: [
            "Completed work and open cases",
            "Sales and conversion by product",
            "Next priorities on Slack or email"
          ]
        }
      ],
      pills: [
        "Review findings",
        "Case evidence",
        "Content updates",
        "Next priorities"
      ],
      hub: "Brand Management"
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Amazon brand management",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "One team for brand, ads and listings",
          text: "The specialists who protect your brand also run your PPC and listings, so a new seller or a catalog change is caught where it hits sales."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Store and A+ made in-house",
          text: "Your Brand Store, A+ Content and Brand Story are designed by our own creative team, on one brand guide."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Clear case ownership",
          text: "Every case has an owner, the evidence behind it and a next step, and you see its status in your weekly report."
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
      text: "Founders on working with Olifant Digital. Each result comes from full Amazon management, and each card links to its case study.",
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
      title: "How Amazon brand management starts",
      text: "Before you pay anything, you see what we would fix first on your brand, who would do the work and what it costs.",
      steps: [
        {
          n: "1",
          title: "Tell us about your brand",
          text: "Share your brand, your main products and what worries you on Amazon. We tell you whether we can help."
        },
        {
          n: "2",
          title: "Get your brand plan",
          text: "You get the listings, sellers and content we would fix first, the scope of work, the team and the monthly fee."
        },
        {
          n: "3",
          title: "Meet your brand specialist",
          text: "Talk to the specialist and account manager who would run the work before you sign. Once you agree, we start with the brand review."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair brand management with the rest of your account",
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
          text: "Titles, copy, images and A+ Content refined around relevant searches and shopper questions.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP, managed around your agreed goals.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/-seo",
          title: "Amazon SEO",
          text: "Keyword research, listing relevance and organic visibility, coordinated with your PPC strategy.",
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
          q: "What do your Amazon brand management services include?",
          a: "We run your Brand Store and A+ Content, catalog accuracy, seller checks and Amazon cases within your plan. Brand Registry support depends on your eligibility and the roles your brand gives us. Brand management is part of our full-service Amazon account management."
        },
        {
          q: "Is the brand audit really free?",
          a: "Yes, with no obligation. We review your brand presence, content and any account concerns, then show you the priorities, the scope and the monthly fee in your free marketing plan."
        },
        {
          q: "Do I need Brand Registry to work with you?",
          a: "No. You can start before you enroll, but some brand tools need Brand Registry. We check the requirements and prepare the details, then the trademark owner enrolls the brand and gives us access. Trademark filing and legal advice stay with your lawyer."
        },
        {
          q: "Can you remove unauthorized sellers from my listings?",
          a: "Where a seller breaks Amazon’s rules, we build the case to have them removed. Being unauthorized or cheaper is not enough on its own, so we check for counterfeit, trademark or listing policy violations, collect your evidence and file the report. Amazon makes the final decision."
        },
        {
          q: "Do you work with both Seller Central and Vendor Central?",
          a: [
            "Yes. We set the brand management scope for your Seller Central or ",
            {
              t: "a",
              label: "Vendor Central",
              to: "/amazon-services/vendor-central-management"
            },
            " account, taking each one’s tools, access and processes into account."
          ]
        },
        {
          q: "Can you help if my account is already suspended?",
          a: "No. We handle suspensions for the brands whose accounts we already manage. If your account is active, a free marketing plan is the place to start."
        },
        {
          q: "How is your pricing structured?",
          a: [
            "Brand management is included in our full-service Amazon account management. Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. If performance does not improve in 60 days, we refund our management fees. ",
            {
              t: "a",
              label: "See full pricing",
              to: "/pricing"
            },
            "."
          ]
        },
        {
          q: "Do you handle international Amazon marketplaces?",
          a: "Yes. We manage brands on Amazon in the US, UK, Europe, Canada and Australia. Brand Registry roles, catalog rules and protection tools differ by marketplace, so we set the scope for each one in your plan."
        },
        {
          q: "What is Amazon brand management?",
          a: "Amazon brand management is the work of controlling how your brand looks and sells on Amazon: Brand Registry, catalog accuracy, A+ Content and the Brand Store, and documented cases with Amazon when sellers or listing changes hurt the brand. Done well, it is coordinated with ads and inventory, so protecting the brand also grows its sales."
        },
        {
          q: "Do you set up Transparency and Project Zero?",
          a: "Yes, where your brand qualifies. We check eligibility and prepare the Transparency or Project Zero application with you. Both are Amazon programs with their own requirements, and Amazon decides who gets access."
        }
      ]
    },
    {
      type: "final",
      titleLines: [
        "Get a clear plan for your brand on Amazon"
      ],
      text: "Get your free marketing plan, with the priorities, scope and cost.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonBrandManagement = () => (
  <AmazonPage data={AMAZON_BRAND_MANAGEMENT_DATA} pageClass="az-brand-management" />
);

export default AmazonBrandManagement;