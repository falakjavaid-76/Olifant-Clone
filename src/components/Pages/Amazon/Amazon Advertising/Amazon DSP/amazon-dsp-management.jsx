import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-dsp-management.css';

/* ==========================================================
   amazon-dsp-management
   Page content. The layout lives in AmazonSections.jsx and
   amazon-shared.css, so this file only holds the text, the
   links and the image urls.
   ========================================================== */
const AMAZON_DSP_MANAGEMENT_DATA = {
  sections: [
    {
      type: "strategy",
      eyebrow: "Our strategy",
      title: "Three reasons Amazon DSP loses money",
      text: "Next to each problem you see how we fix it.",
      rows: [
        {
          title: "Retargeting that pays for sales you already had",
          bad: {
            label: "What holds brands back",
            lead: "Retargeting reports a high ROAS and total sales stay flat.",
            body: "The ads reach shoppers who bought last week or were about to buy anyway, so the budget pays for orders you already had."
          },
          good: {
            label: "How we fix it",
            lead: "Audiences built around who has not bought yet.",
            body: "We exclude recent buyers, cap how often each shopper sees the ad and judge retargeting on new-to-brand orders and total sales."
          },
          card: {
            label: "Retargeting audience",
            tag: "",
            blocks: [
              {
                kind: "vs",
                items: [
                  {
                    tone: "off",
                    title: "Before",
                    items: [
                      "All visitors in one audience",
                      "Recent buyers included",
                      "No frequency cap"
                    ]
                  },
                  {
                    tone: "on",
                    title: "With us",
                    items: [
                      "Audiences split by product",
                      "Recent buyers excluded",
                      "Frequency capped"
                    ]
                  }
                ]
              }
            ],
            foot: {
              bold: "Retargeting is judged on new-to-brand orders and total sales."
            }
          }
        },
        {
          title: "DSP launched before the listing converts",
          bad: {
            label: "What holds brands back",
            lead: "DSP sends new shoppers to a product page that does not convert.",
            body: "Display traffic is colder than search traffic. Weak images, few reviews or low stock turn the media budget into visits without orders."
          },
          good: {
            label: "How we fix it",
            lead: "A readiness check before the first impression.",
            body: "We check conversion rate, reviews, stock and Sponsored Ads coverage first. DSP starts on the products that are ready."
          },
          card: {
            label: "Before DSP starts",
            tag: "",
            blocks: [
              {
                kind: "checklist",
                items: [
                  {
                    t: "The product page converts",
                    s: "Images, A+ Content and reviews are in place"
                  },
                  {
                    t: "Stock covers the campaign",
                    s: "No stockouts while the ads run"
                  },
                  {
                    t: "Sponsored Ads cover your main searches",
                    s: "Shoppers who search for you find you"
                  }
                ]
              },
              {
                kind: "arrow",
                text: "Then DSP starts, from $10,000 a month in media spend"
              }
            ]
          }
        },
        {
          title: "DSP and Sponsored Ads run by different teams",
          bad: {
            label: "What holds brands back",
            lead: "Two teams bid for the same shopper and both report the sale.",
            body: "Each report looks profitable on its own, and nobody checks what total ad spend does to profit."
          },
          good: {
            label: "How we fix it",
            lead: "One plan, one budget, one TACoS target.",
            body: "Your DSP specialist works next to your PPC specialist. Together they move budget to where the next order costs least."
          },
          card: {
            label: "Who runs your ads",
            tag: "",
            blocks: [
              {
                kind: "vs",
                items: [
                  {
                    tone: "off",
                    title: "Before",
                    items: [
                      "A separate DSP agency",
                      "The same sale in two reports",
                      "ROAS per channel"
                    ]
                  },
                  {
                    tone: "on",
                    title: "With us",
                    items: [
                      "DSP and PPC run together",
                      "One report",
                      "TACoS across the account"
                    ]
                  }
                ]
              }
            ],
            foot: {
              bold: "One budget moves to where the next order costs least."
            }
          }
        }
      ]
    },
    {
      type: "process",
      eyebrow: "Our process",
      title: "How we manage your Amazon DSP",
      text: "Your DSP specialist owns the plan, the setup and every campaign decision.",
      setupTag: "Plan and prepare",
      setup: [
        {
          n: "1",
          title: "Campaign plan",
          text: "We set the goal of each campaign, new customers or returning shoppers, and its budget against your revenue or profit target.",
          incLabel: "",
          bullets: []
        },
        {
          n: "2",
          title: "Audiences",
          text: "We build audiences from Amazon shopping signals: shoppers who viewed your products, viewed competitors or buy in your category.",
          incLabel: "",
          bullets: []
        }
      ],
      loopTag: "Manage and learn",
      loop: [
        {
          n: "3",
          title: "Display and video",
          text: "We brief the display and video creative for each audience and placement, and our creative team produces what is missing.",
          incLabel: "",
          bullets: []
        },
        {
          n: "4",
          title: "Campaign setup",
          text: "We build the campaigns, exclusions, frequency caps and placements in your Amazon Ads account.",
          incLabel: "",
          bullets: []
        },
        {
          n: "5",
          title: "Ongoing optimization",
          text: "We move budget to the audiences and creative that bring new-to-brand orders, and cut the rest.",
          incLabel: "",
          bullets: []
        },
        {
          n: "6",
          title: "Reporting and coordination",
          text: "You see what ran, what changed and what we test next, in one report with your Sponsored Ads.",
          incLabel: "",
          bullets: []
        }
      ],
      pills: [
        "Creative requirements",
        "Campaign delivery",
        "Review results",
        "Next test"
      ],
      hub: "DSP Management"
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Amazon DSP",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Ready before we spend",
          text: "We check your listings, reviews, stock and Sponsored Ads first, and start DSP when they turn traffic into orders."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "A DSP specialist on your account",
          text: "Your DSP specialist works with your PPC specialist, to one budget and one target."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Judged on profit",
          text: "We measure DSP on new-to-brand orders and on TACoS across your whole account."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Month to month",
          text: "No long contract. If performance does not improve in 60 days, we refund our management fees."
        }
      ],
      compare: {
        title: "How Amazon DSP compares with Sponsored Ads",
        cols: [
          "Compared on",
          "Amazon DSP",
          "Sponsored Ads"
        ],
        rows: [
          {
            label: "Where ads show",
            cells: [
              "On Amazon, Prime Video, Twitch, Fire TV and third-party sites and apps.",
              "Mainly in Amazon search results and on product pages."
            ]
          },
          {
            label: "Who sees them",
            cells: [
              "Audiences built from Amazon shopping signals.",
              "Shoppers searching a keyword or viewing a product."
            ]
          },
          {
            label: "How you pay",
            cells: [
              "Per thousand impressions.",
              "Per click."
            ]
          },
          {
            label: "Best for",
            cells: [
              "Reaching new shoppers and bringing back those who did not buy.",
              "Winning shoppers who are ready to buy."
            ]
          },
          {
            label: "Media budget",
            cells: [
              "We recommend from $10,000 a month.",
              "No minimum."
            ]
          }
        ]
      }
    },
    {
      type: "why",
      eyebrow: "Measurement",
      title: "How we measure your DSP campaigns",
      text: "",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Reach and frequency",
          text: "How many shoppers saw your ads and how often, for each audience and placement."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "New-to-brand orders",
          text: "Orders from shoppers who had not bought from your brand in the previous 12 months."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Total sales and TACoS",
          text: "What DSP adds to your total sales and what it does to ad cost across the whole account."
        }
      ]
    },
    {
      type: "results",
      title: "Results from Amazon accounts we manage",
      text: "",
      cases: [
        {
          to: "#",
          logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg",
          alt: "Wedge Guys logo",
          value: "$305,771",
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
          caption: [
            "Increase in Yearly",
            "Amazon Profit"
          ]
        },
        {
          to: "#",
          logo: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204ca9d1ead9c0cd79f7_matchabar.svg",
          alt: "MatchaBar logo",
          value: "$114,305",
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
          caption: [
            "Increase in Monthly",
            "Amazon Revenue"
          ]
        }
      ],
      more: {
        label: "See more case studies",
        to: "/case-studies"
      }
    },
    {
      type: "cta",
      title: "How your Amazon DSP management starts",
      text: "Three steps from your first message to live campaigns.",
      steps: [
        {
          n: "1",
          title: "Get your free marketing plan",
          text: "Tell us about your products, goals and current ads. Your plan shows where DSP fits and what it should deliver."
        },
        {
          n: "2",
          title: "Agree the plan",
          text: "We agree the audiences, creative, media budget and management fee."
        },
        {
          n: "3",
          title: "Launch",
          text: "Your DSP specialist builds and launches the campaigns, and reports the results next to your Sponsored Ads."
        }
      ],
      guarantee: "",
      extra: [
        "Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Advertising spend is separate. ",
        {
          t: "a",
          label: "See full pricing",
          to: "/pricing"
        },
        "."
      ]
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair DSP with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "PPC, listings, catalog and inventory run to one profit plan.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC",
          text: "Sponsored Products, Brands and Display run to the same budget and target as your DSP.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Listing Optimization",
          text: "Listings that convert the traffic DSP sends.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/account-audit",
          title: "Amazon Account Audit",
          text: "A free review of your ads, listings and catalog before you add DSP.",
          more: "Learn more"
        }
      ]
    },
    {
      type: "faq",
      title: "Questions about Amazon DSP management",
      text: "Don’t see your question? We’ll cover it during your free Amazon marketing plan.",
      items: [
        {
          q: "How is DSP different from Sponsored Ads?",
          a: "Sponsored Ads reach shoppers who search a keyword or view a product on Amazon, and you pay per click. DSP reaches audiences built from Amazon shopping signals, on Amazon and on other sites, apps and streaming TV, and you pay per thousand impressions. We run both to one budget."
        },
        {
          q: "Is DSP right for every Amazon brand?",
          a: "No. DSP works when your listings convert, your stock is steady and Sponsored Ads already cover your main searches. We recommend it from $10,000 a month in media spend. Below that, the budget returns more in Sponsored Ads."
        },
        {
          q: "Do you manage prospecting and retargeting?",
          a: "Yes. We run prospecting to shoppers who view competing products or buy in your category, and retargeting to shoppers who viewed your products and did not buy."
        },
        {
          q: "Which formats do you manage?",
          a: "Display and video campaigns. Our creative team produces the assets you are missing."
        },
        {
          q: "How much does DSP management cost?",
          a: "Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. Advertising spend is paid to Amazon and is separate. If performance does not improve in 60 days, we refund our management fees."
        },
        {
          q: "Can DSP be part of PPC or full-service management?",
          a: "Yes. Your DSP specialist works with your PPC specialist, inside Amazon PPC management or full account management."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "See where DSP fits in your Amazon plan",
        text: "Get your free marketing plan, with the scope and the price.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      },
      openAll: true
    },
    {
      type: "final",
      titleLines: [
        "See where DSP fits in your Amazon plan"
      ],
      text: "Get your free marketing plan, with the scope and the price.",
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
        label: "Amazon DSP"
      }
    ],
    titleLines: [
      "Amazon DSP Management Services That Reach Shoppers Beyond Search"
    ],
    subtitle: "Olifant Digital is a full-service Amazon agency. Your DSP specialist runs display and video campaigns that reach new shoppers and bring back those who viewed your product without buying.",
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
    footNote: [
      "Amazon DSP is now part of Amazon Ads Agent, where its campaigns run as Display, Video and Audio (DVA+). ",
      {
        t: "a",
        label: "See Amazon’s update",
        to: "https://advertising.amazon.com/solutions/products/amazon-dsp"
      },
      "."
    ]
  }
};

const AmazonDspManagement = () => (
  <AmazonPage data={AMAZON_DSP_MANAGEMENT_DATA} pageClass="az-dsp-management" />
);

export default AmazonDspManagement;