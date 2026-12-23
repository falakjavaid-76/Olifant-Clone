import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-account-health.css';

/* ==========================================================
   amazon-account-health
   Page content. The layout lives in AmazonSections.jsx and
   amazon-shared.css, so this file only holds the text, the
   links and the image urls.
   ========================================================== */
const AMAZON_ACCOUNT_HEALTH_DATA = {
  sections: [
    {
      type: "cards8",
      eyebrow: "What we watch",
      title: "Eight parts of Amazon account health we keep in check",
      text: "Account health is part of how we manage your Amazon account, so warnings are fixed by the same team that runs your ads, listings and stock.",
      cards: [
        {
          n: "01",
          title: "Account Health Rating",
          text: "Your rating and every policy item behind it, checked every week so nothing drifts toward the limit."
        },
        {
          n: "02",
          title: "Order defects",
          text: "Negative feedback, A-to-z claims and chargebacks reviewed, answered and traced back to the product or process."
        },
        {
          n: "03",
          title: "Customer complaints",
          text: "Product quality complaints, returns reasons and Voice of the Customer flags traced to the listing or the product and fixed at the cause."
        },
        {
          n: "04",
          title: "Policy violations",
          text: "Restricted claims, product safety and listing policy violations fixed in the listing before they turn into deactivations."
        },
        {
          n: "05",
          title: "IP complaints",
          text: "Complaints against your listings reviewed and answered quickly, with your trademark records and product documentation."
        },
        {
          n: "06",
          title: "Suppressed and stranded listings",
          text: "Listings that disappear from search for price, missing data or a broken offer found and brought back."
        },
        {
          n: "07",
          title: "Catalog and variations",
          text: "Duplicate ASINs, broken variation families and wrong attributes fixed with flat files and catalog cases."
        },
        {
          n: "08",
          title: "Seller Central cases",
          text: "Cases opened, followed and escalated with Seller Support until the problem is solved."
        }
      ],
      quote: {
        text: "“Olifant Digital has our Amazon account in great hands. Our ACoS came down month after month while we spent less, and their team catches listing, inventory and catalog issues before we have to ask.”",
        img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a02068dc474c5beb336c4d7_vince_polentes_coat_defence_3x.webp",
        name: "Vince Polentes",
        role: "CEO at Coat Defense",
        link: {
          label: "Case study",
          to: "#"
        }
      }
    },
    {
      type: "lessons",
      eyebrow: "From our accounts",
      title: "What managing account health has taught us",
      text: "Real situations from the Amazon accounts we manage.",
      stats: [
        {
          big: "0",
          text: "account suspensions across all the brands we manage"
        },
        {
          big: "50+",
          text: "Amazon seller and vendor accounts managed by our team"
        },
        {
          big: "Weekly",
          text: "Account Health page check in every account we manage"
        },
        {
          big: "8",
          text: "parts of account health watched, from order defects to catalog"
        }
      ],
      lessonsTitle: "Four lessons from Seller Central",
      lessons: [
        {
          tag: "Shipping",
          title: "Judge a shipping fix on the new orders.",
          text: "A brand's on-time delivery rate was below target. We changed its shipping template, then judged the fix only on orders placed after the change, because the late orders in the score came before it."
        },
        {
          tag: "Suppressions",
          title: "Not every unavailable listing is a stockout.",
          text: "For one brand, most best sellers marked unavailable had stock. They were suppressed for price because of a cheaper offer on another retailer. The weekly report now separates stockouts from suppressions."
        },
        {
          tag: "Catalog",
          title: "Check duplicates before changing variations.",
          text: "Before restructuring a variation family, we checked which ASINs were real duplicates and which carried older review history, so a merge would not lose reviews."
        },
        {
          tag: "Setup",
          title: "Some account data is locked for good.",
          text: "A brand wanted to change the entity and country details on a live account with stock in FBA. Amazon locks some of this at registration, so we planned around it instead of risking the account."
        }
      ],
      note: "Most account problems start small. Checking every week is what keeps them small."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three account health problems that quietly cost Amazon brands sales",
      text: "Each problem comes with the way we handle it, from the weekly check to the fix in Seller Central.",
      rows: [
        {
          title: "Nobody checks the Account Health page",
          bad: {
            label: "What holds brands back",
            lead: "Policy violations and customer complaints pile up for weeks because everyone is busy with ads and launches.",
            body: "Amazon warns before it acts. When the page is only opened after sales drop, the warning has already become a deactivation."
          },
          good: {
            label: "How we fix it",
            lead: "A weekly check, owned by your account team.",
            body: "Your account manager reviews the Account Health page every week, next to ads and stock, and every open item gets an owner and a next step."
          },
          card: {
            label: "The weekly check",
            tag: "Account Health page",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Signal",
                  "What we check"
                ],
                rows: [
                  {
                    n: "Account Health Rating",
                    a: "Every policy item behind it",
                    top: false
                  },
                  {
                    n: "Order defect rate",
                    a: "Feedback, A-to-z claims, chargebacks",
                    top: false
                  },
                  {
                    n: "Customer complaints",
                    a: "Voice of the Customer, quality complaints",
                    top: false
                  },
                  {
                    n: "Policy compliance",
                    a: "Claims, safety and IP complaints",
                    top: false
                  },
                  {
                    n: "Listing status",
                    a: "Suppressed and stranded listings",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Reviewed every week, with an owner and a next step for each open item."
              }
            ],
            foot: {
              bold: "Zero account suspensions across the brands we manage.",
              text: [
                "What the rating means. ",
                {
                  t: "a",
                  label: "Amazon Account Health Rating explained",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Policy violations and complaints left open",
          bad: {
            label: "What holds brands back",
            lead: "A restricted claim in a bullet, a product safety request or a run of quality complaints sits unanswered while the rating slowly drops.",
            body: "Policy violations and customer complaints decide whether you can keep selling. A few unanswered items can put the whole account at risk."
          },
          good: {
            label: "How we fix it",
            lead: "Every violation and complaint traced to its cause.",
            body: "We find which listing, claim or product caused it, fix the cause in the listing or with your team, answer Amazon with the evidence and watch the next weeks."
          },
          card: {
            label: "Two ways to fix a shipping metric",
            tag: "Shipping performance",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "One quick fix",
                    lines: [
                      "Template changed",
                      "Old late orders still in the score",
                      "Change undone too early"
                    ],
                    result: "Same metric next month"
                  },
                  {
                    tone: "ok",
                    title: "Fix and measure",
                    lines: [
                      "Handling time and template fixed",
                      "Only new orders judged",
                      "Carrier and tracking checked"
                    ],
                    result: "The real effect, in weeks"
                  }
                ]
              },
              {
                kind: "note",
                text: "Based on a real case in an account we manage."
              }
            ],
            foot: {
              bold: "A shipping fix judged on the orders it can affect.",
              text: [
                "Ads and stock run by the same team. ",
                {
                  t: "a",
                  label: "See Account Management",
                  to: "/amazon-services/account-management"
                }
              ]
            }
          }
        },
        {
          title: "Catalog and Seller Central problems that never get solved",
          bad: {
            label: "What holds brands back",
            lead: "Duplicate ASINs, broken variations, suppressed listings and open cases that bounce between Seller Support agents.",
            body: "Each problem costs sales quietly: a suppressed best seller, a split review history, a variation that shows the wrong price."
          },
          good: {
            label: "How we fix it",
            lead: "Fixed with flat files and followed cases.",
            body: "Our catalog specialists fix the listing data directly, open the right case with Seller Support and escalate it until the problem is solved."
          },
          card: {
            label: "Seller Central troubleshooting",
            tag: "Catalog and cases",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Seller Central problem",
                  "How we fix it"
                ],
                rows: [
                  {
                    n: "Duplicate ASINs",
                    a: "Checked, then merged",
                    top: false
                  },
                  {
                    n: "Broken variation family",
                    a: "Rebuilt with a flat file",
                    top: false
                  },
                  {
                    n: "Suppressed listing",
                    a: "Missing data or price fixed",
                    top: false
                  },
                  {
                    n: "Stranded inventory",
                    a: "Offer fixed and relisted",
                    top: false
                  },
                  {
                    n: "Case going in circles",
                    a: "Escalated with the right evidence",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Handled by catalog specialists who work in Seller Central every day."
              }
            ],
            foot: {
              bold: "Problems followed until they are solved.",
              text: [
                "How to open a case. ",
                {
                  t: "a",
                  label: "Opening a case in Seller Central",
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
        "Account health from the team that also runs your ads, listings and stock"
      ],
      text: "Most account problems start in listings, shipping or stock. We run all three for you, so the fix happens where the problem started.",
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
      title: "How we manage your Amazon account health",
      text: "We audit the account, clear the backlog, then check account health every week and fix problems where they start.",
      setupTag: "First: audit and backlog",
      setup: [
        {
          n: "1",
          title: "Health audit",
          text: "We go through your Account Health page, open cases, suppressed listings and catalog errors when we start.",
          incLabel: "What’s included:",
          bullets: [
            "Rating and policy items",
            "Open cases and warnings",
            "Suppressed and stranded listings"
          ]
        },
        {
          n: "2",
          title: "Fix the backlog",
          text: "Open warnings, catalog errors and old cases are fixed first, starting with what blocks sales today.",
          incLabel: "What’s included:",
          bullets: [
            "Warnings fixed",
            "Catalog errors corrected",
            "Old cases closed"
          ]
        }
      ],
      loopTag: "Then: weekly check, fixes and review",
      loop: [
        {
          n: "3",
          title: "Weekly check",
          text: "Every week your account manager reviews the Account Health page next to ads and stock.",
          incLabel: "What’s included:",
          bullets: [
            "Metrics against targets",
            "New warnings and complaints",
            "Owner and next step"
          ]
        },
        {
          n: "4",
          title: "Violations and complaints",
          text: "Policy violations and customer complaints traced to the listing or product that caused them and fixed there.",
          incLabel: "What’s included:",
          bullets: [
            "Policy violations",
            "Customer complaints",
            "Order defects"
          ]
        },
        {
          n: "5",
          title: "Catalog and cases",
          text: "Listing data, variations and duplicates fixed with flat files, and cases followed with Seller Support.",
          incLabel: "What’s included:",
          bullets: [
            "Flat file fixes",
            "Variation and duplicate checks",
            "Cases escalated"
          ]
        },
        {
          n: "6",
          title: "Monthly review",
          text: "Account health is part of your monthly review, with what changed, what was fixed and what we are watching.",
          incLabel: "What’s included:",
          bullets: [
            "Health summary",
            "Fixes made",
            "Risks to watch"
          ]
        }
      ],
      pills: [
        "Health audit",
        "Weekly check",
        "Case log",
        "Monthly review"
      ],
      hub: "Account Health"
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands trust Olifant Digital with their Amazon account health",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Checked every week",
          text: "Your Account Health page is part of the weekly account work."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Fixed where it starts",
          text: "The team that runs your listings, shipping settings and stock fixes the cause directly."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Cases followed to the end",
          text: "Seller Support cases are followed and escalated until the problem is solved."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Zero suspensions so far",
          text: "Across all the brands we manage, there have been no account suspensions."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "Virtual assistant",
          "Doing it yourself"
        ],
        rows: [
          {
            label: "Account Health page",
            cells: [
              "Checked every week",
              "Checked when you remember",
              "Opened after sales drop"
            ]
          },
          {
            label: "Warnings",
            cells: [
              "Fixed in the listing or process",
              "Forwarded to you",
              "Found late"
            ]
          },
          {
            label: "Shipping metrics",
            cells: [
              "Handling times, templates, carriers fixed",
              "Not covered",
              "Fixed after a warning"
            ]
          },
          {
            label: "Catalog and variations",
            cells: [
              "Fixed with flat files",
              "Basic edits",
              "Trial and error"
            ]
          },
          {
            label: "Seller Central cases",
            cells: [
              "Followed and escalated",
              "Opened, rarely followed",
              "Repeated with new agents"
            ]
          },
          {
            label: "Suppressed listings",
            cells: [
              "Found and brought back",
              "Not tracked",
              "Found when sales drop"
            ]
          },
          {
            label: "Ads during a problem",
            cells: [
              "Adjusted by the same team",
              "Not connected",
              "Keep spending"
            ]
          },
          {
            label: "Who runs it",
            cells: [
              "Amazon specialists with 7+ years",
              "A virtual assistant",
              "You"
            ]
          }
        ]
      }
    },
    {
      type: "cta",
      title: "How your account health work starts",
      text: "Account health is part of how we manage Amazon accounts. Before you commit, you see what we would fix first in yours.",
      steps: [
        {
          n: "1",
          title: "Tell us about your account",
          text: "Share your brand, your best sellers and any open warnings, violations or cases on your Account Health page."
        },
        {
          n: "2",
          title: "Get your marketing plan",
          text: "You get what we would fix first, account health included, plus the team who would run your account."
        },
        {
          n: "3",
          title: "Meet your team",
          text: "Meet the account manager and specialists who would run your account, then agree the first steps."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair account health with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Ads, listings, stock and account health run by one dedicated team.",
          more: "Learn more"
        },
        {
          to: "/amazon-recovery/account-reinstatement",
          title: "Suspension & Reinstatement",
          text: "Appeals and plans of action when Amazon deactivates a listing or account.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/inventory-management",
          title: "Amazon Inventory Management",
          text: "Stock, inbound shipments and FBA capacity planned ahead.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Amazon Listing Optimization",
          text: "Listings written to Amazon policy, so they stay live and convert.",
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
          q: "What does Amazon account health management include?",
          a: "A weekly check of your Account Health page, policy violations, customer complaints, order defects, IP complaints, suppressed and stranded listings, catalog and variation fixes, and follow-up on Seller Central cases."
        },
        {
          q: "What is the Amazon Account Health Rating?",
          a: "It is Amazon's score for how well your account follows its selling policies. Warnings and violations lower it, and a low rating can lead to deactivation. Read more in our guide to the Amazon Account Health Rating."
        },
        {
          q: "Which metrics do you watch?",
          a: "Policy violations, customer complaints and Voice of the Customer flags, order defect rate, IP complaints and listing status. For seller-fulfilled (FBM) orders we also watch late shipment rate, valid tracking and on-time delivery."
        },
        {
          q: "How often do you check account health?",
          a: "Every week, as part of the account work, next to ads and stock. Urgent warnings are handled as soon as they appear."
        },
        {
          q: "Do you fix catalog and variation problems?",
          a: "Yes. Our catalog specialists fix listing data, broken variation families, duplicate ASINs and suppressed listings, using flat files where needed, and open cases with Seller Support when Amazon has to make the change."
        },
        {
          q: "What happens if a listing or account gets deactivated?",
          a: "We find the root cause, fix it and write the appeal with the evidence Amazon asks for. See our suspension and reinstatement service for how we handle it."
        },
        {
          q: "Do you work with seller-fulfilled (FBM) accounts?",
          a: "Yes. For seller-fulfilled orders we keep handling times, shipping templates and carrier setup in line with Amazon's targets, so late shipment and tracking metrics stay healthy."
        },
        {
          q: "Do you take on accounts that only need account health help?",
          a: "Account health is part of our Amazon account management, so we handle it for the brands whose Amazon accounts we run, together with ads, listings and stock."
        },
        {
          q: "How do you keep accounts from being suspended?",
          a: "By catching problems while they are still warnings: weekly checks, fixes made where the problem starts, and cases followed to the end. Across all the brands we manage, there have been no account suspensions."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Want a healthier Amazon account?",
        text: "Work with a team that checks your account health every week and fixes problems where they start.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "Keep your Amazon account healthy and selling"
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
        label: "Account Health"
      }
    ],
    titleLines: [
      "Amazon Account Health Management",
      "With Weekly Checks"
    ],
    subtitle: "We check your Account Health page every week, fix violations, complaints and order defects, and follow every case with Amazon before it can lead to deactivation.",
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
    box: {
      title: "Weekly account health check",
      badge: "Example",
      cols: [
        "Signal",
        "This week",
        "Status",
        "What we do"
      ],
      rows: [
        {
          icon: "✓",
          title: "Order defect rate",
          sub: "Target under 1%",
          a: "0.4%",
          status: "OK",
          tone: "push",
          next: "No action"
        },
        {
          icon: "!",
          title: "Policy violations",
          sub: "Listings and claims",
          a: "2 open",
          status: "Watch",
          tone: "cut",
          next: "Claims removed, case opened"
        },
        {
          icon: "!",
          title: "Customer complaints",
          sub: "Voice of the Customer",
          a: "3 new",
          status: "Watch",
          tone: "keep",
          next: "Listing details corrected"
        },
        {
          icon: "✓",
          title: "Listing status",
          sub: "Suppressed and stranded",
          a: "0",
          status: "OK",
          tone: "push",
          next: "No action"
        }
      ],
      side: [
        {
          small: "Across our accounts",
          big: "0",
          text: "account suspensions across all the brands we manage",
          light: false
        },
        {
          small: "",
          big: "Weekly",
          text: "account health check in every account we manage, next to ads, listings and stock",
          light: true
        }
      ]
    }
  }
};

const AmazonAccountHealth = () => (
  <AmazonPage data={AMAZON_ACCOUNT_HEALTH_DATA} pageClass="az-account-health" />
);

export default AmazonAccountHealth;