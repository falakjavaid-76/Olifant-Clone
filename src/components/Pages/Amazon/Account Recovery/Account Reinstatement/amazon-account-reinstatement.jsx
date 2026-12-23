import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-account-reinstatement.css';

/* ==========================================================
   amazon-account-reinstatement
   Page content. The layout lives in AmazonSections.jsx and
   amazon-shared.css, so this file only holds the text, the
   links and the image urls.
   ========================================================== */
const AMAZON_ACCOUNT_REINSTATEMENT_DATA = {
  sections: [
    {
      type: "cards8",
      eyebrow: "What we handle",
      title: "Eight kinds of Amazon account problems we fix for you",
      text: "Suspension and reinstatement work is part of how we manage your Amazon account, so the team that writes the appeal already knows your listings, stock and history.",
      cards: [
        {
          n: "01",
          title: "Account suspension appeals",
          text: "If Amazon deactivates an account we manage, we find the root cause in your Account Health data and write the appeal around it."
        },
        {
          n: "02",
          title: "Plans of action",
          text: "Root cause, the fix already made and the steps that stop it happening again, each backed by evidence Amazon can check."
        },
        {
          n: "03",
          title: "Deactivated listings",
          text: "Listings taken down for a claim, a missing document or a safety review, fixed in every field Amazon flagged and resubmitted."
        },
        {
          n: "04",
          title: "Restricted and prohibited claims",
          text: "Copy checked for drug, pathogen and health claims Amazon does not allow, before it gets a listing removed."
        },
        {
          n: "05",
          title: "IP and copyright complaints",
          text: "Complaints against your listings reviewed, answered with your trademark and product proof, or resolved with the rights owner."
        },
        {
          n: "06",
          title: "Fair Pricing deactivations",
          text: "Offers flagged for pricing checked against Amazon's own reference prices, then repriced or appealed with evidence."
        },
        {
          n: "07",
          title: "Documents Amazon asks for",
          text: "Invoices, label images, safety and compliance documents gathered and sent in the form Amazon requests."
        },
        {
          n: "08",
          title: "Case follow-up",
          text: "Every case logged and followed with Seller Support and Account Health until Amazon gives a final answer."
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
      eyebrow: "From our cases",
      title: "What reinstatement cases in our accounts taught us",
      text: "Real cases from the Amazon accounts we manage, with brand names left out.",
      stats: [
        {
          big: "0",
          text: "account suspensions across all the brands we manage"
        },
        {
          big: "Weekly",
          text: "account health check in every account, next to ads and listings"
        },
        {
          big: "8",
          text: "kinds of account and listing problems handled inside your account plan"
        },
        {
          big: "Every",
          text: "case logged and followed until Amazon gives a final answer"
        }
      ],
      lessonsTitle: "Four lessons from real cases",
      lessons: [
        {
          tag: "Pricing",
          title: "Check Amazon's own prices before you cut yours.",
          text: "Four offers of a brand we manage were deactivated under Fair Pricing. Two prices matched Amazon's own reference prices and a same-price offer was still live, so we appealed with that evidence instead of lowering the price."
        },
        {
          tag: "Claims",
          title: "Fix every field in the listing",
          text: "A listing was deactivated for a pathogen claim. Amazon refused the first fix because the claim was still in a second description field and label images were missing. Both had to be fixed before resubmitting."
        },
        {
          tag: "IP",
          title: "Never acknowledge a violation you did not commit.",
          text: "For a copyright complaint against product images, acknowledging the violation would have given up the listing. We appealed with the brand's trademark and real product photos instead."
        },
        {
          tag: "Shipping",
          title: "Fix the process, then ask for reinstatement.",
          text: "A brand's seller-fulfilled offers were deactivated after a shipping performance problem. Once the shipping setup was fixed, it was reinstated, and we relaunched its listings across its marketplaces."
        }
      ],
      note: "Amazon makes the final decision on every appeal. Our job is to give it the right root cause, the right fix and the right evidence the first time."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three reasons Amazon appeals fail, and how we handle them",
      text: "Each problem comes with the way we handle it, from the root cause in your data to the case follow-up with Amazon.",
      rows: [
        {
          title: "Appeals that guess the root cause",
          bad: {
            label: "What holds brands back",
            lead: "A listing or account is deactivated, and the first appeal is written in a hurry, without reading what Amazon flagged.",
            body: "Amazon rejects appeals that do not match the violation. Every rejected round means more days without sales."
          },
          good: {
            label: "How we fix it",
            lead: "We fix the root cause before the appeal.",
            body: "We read the notification and your Account Health data, find what triggered it, fix that first, then write the appeal around the fix and the evidence."
          },
          card: {
            label: "What an appeal needs",
            tag: "Plan of action",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Plan of action",
                  "What goes in"
                ],
                rows: [
                  {
                    n: "Root cause",
                    a: "The exact trigger, from your data",
                    top: false
                  },
                  {
                    n: "Fix already made",
                    a: "What changed, with proof",
                    top: false
                  },
                  {
                    n: "Prevention",
                    a: "The process that stops it happening again",
                    top: false
                  },
                  {
                    n: "Evidence",
                    a: "Invoices, images, documents Amazon named",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Written in past tense for what is already fixed, with evidence for every statement."
              }
            ],
            foot: {
              bold: "Written around your account and the violation.",
              text: [
                "Read the step-by-step guide. ",
                {
                  t: "a",
                  label: "Amazon account suspended?",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Fixing one field when Amazon flagged three",
          bad: {
            label: "What holds brands back",
            lead: "The claim is removed from the bullet points, but it is still in the description, and the label images Amazon asked for are missing.",
            body: "Amazon checks every attribute and every document it named. A partial fix gets the same rejection and starts the wait again."
          },
          good: {
            label: "How we fix it",
            lead: "We fix every flagged field and document at once.",
            body: "We check every attribute, image and document named in Amazon's message, fix all of them, then resubmit once with everything Amazon needs."
          },
          card: {
            label: "Two ways to fix a deactivated listing",
            tag: "Listing reinstatement",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "Fix what you noticed",
                    lines: [
                      "Claim removed from the bullets",
                      "Description left as it was",
                      "No label images sent"
                    ],
                    result: "Rejected again"
                  },
                  {
                    tone: "ok",
                    title: "Fix everything Amazon named",
                    lines: [
                      "Claim removed from every attribute",
                      "Label images on all sides added",
                      "Resubmitted once, complete"
                    ],
                    result: "Ready for review"
                  }
                ]
              },
              {
                kind: "note",
                text: "Based on a real case in an account we manage. Amazon makes the final decision."
              }
            ],
            foot: {
              bold: "One complete resubmission instead of three partial ones.",
              text: [
                "Listings written to Amazon policy from the start. ",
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
          title: "Account health that nobody watches",
          bad: {
            label: "What holds brands back",
            lead: "Late shipment rate, policy warnings and complaints build up quietly until a warning turns into a deactivation.",
            body: "Most suspensions start as a warning on the Account Health page. When nobody checks it every week, the warning becomes a problem that stops sales."
          },
          good: {
            label: "How we fix it",
            lead: "Account health checked as part of the weekly work.",
            body: "Because we already run your ads and listings, we check your Account Health page every week and act on warnings before they turn into deactivations."
          },
          card: {
            label: "Warnings before they become suspensions",
            tag: "Account health",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Account Health signal",
                  "What we do"
                ],
                rows: [
                  {
                    n: "Late shipment or OTDR warning",
                    a: "Handling time and templates fixed",
                    top: false
                  },
                  {
                    n: "Policy warning on a listing",
                    a: "Copy and images corrected",
                    top: false
                  },
                  {
                    n: "IP or copyright complaint",
                    a: "Appeal or contact the rights owner",
                    top: false
                  },
                  {
                    n: "Pricing deactivation",
                    a: "Reprice or appeal with evidence",
                    top: false
                  },
                  {
                    n: "Document request",
                    a: "Documents gathered and sent",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Checked every week, so warnings are handled while they are still warnings."
              }
            ],
            foot: {
              bold: "Account health is part of the weekly account work.",
              text: [
                "Part of your Amazon account plan. ",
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
        "Reinstatement from the team that already runs your Amazon account"
      ],
      text: "The people writing your appeal already know your listings, stock and history, so the root cause is found faster and fixed in the account.",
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
      title: "How we handle a suspension or deactivated listing",
      text: "We read the notice, find and fix the real cause, write the appeal with evidence and follow the case until Amazon decides.",
      setupTag: "First: notice, root cause and fix",
      setup: [
        {
          n: "1",
          title: "Read the notice",
          text: "We read Amazon's message and your Account Health page to see exactly which policy, ASIN and document is involved.",
          incLabel: "What’s included:",
          bullets: [
            "Policy and ASINs named",
            "Deadline noted",
            "Funds and stock impact checked"
          ]
        },
        {
          n: "2",
          title: "Find the root cause",
          text: "We go through your listings, orders, shipping data and past cases to find what triggered it.",
          incLabel: "What’s included:",
          bullets: [
            "Listing and order data",
            "Shipping performance",
            "Past cases and warnings"
          ]
        }
      ],
      loopTag: "Then: appeal, follow-up and prevention",
      loop: [
        {
          n: "3",
          title: "Fix the problem",
          text: "The real issue is fixed first: copy, images, prices, shipping settings or the process behind it.",
          incLabel: "What’s included:",
          bullets: [
            "Every flagged field fixed",
            "Process changed",
            "Proof of the fix saved"
          ]
        },
        {
          n: "4",
          title: "Write the appeal",
          text: "A plan of action with the root cause, the fix already made and the steps that prevent it, plus the evidence.",
          incLabel: "What’s included:",
          bullets: [
            "Root cause and fix",
            "Prevention steps",
            "Invoices, images, documents"
          ]
        },
        {
          n: "5",
          title: "Follow the case",
          text: "We follow the case with Seller Support and Account Health and answer every reply with exactly what Amazon asks for.",
          incLabel: "What’s included:",
          bullets: [
            "Case logged",
            "Every reply answered",
            "Escalated to Account Health"
          ]
        },
        {
          n: "6",
          title: "Prevent the next one",
          text: "After the decision, the cause goes into your weekly account health check so it does not come back.",
          incLabel: "What’s included:",
          bullets: [
            "Weekly health check",
            "Listing policy review",
            "Shipping and stock watched"
          ]
        }
      ],
      pills: [
        "Root cause",
        "Plan of action",
        "Case log",
        "Weekly health check"
      ],
      hub: "Reinstatement"
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands rely on Olifant Digital when Amazon flags their account",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "We already know your account",
          text: "The team writing the appeal runs your listings and ads, so the root cause is found in your real data."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Fix first, then appeal",
          text: "The problem is fixed in the account before anything is sent, so the appeal describes a real change."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Every reply answered",
          text: "Cases are followed with Seller Support and Account Health until Amazon gives a final answer."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Warnings caught early",
          text: "Account health is checked every week, so warnings are fixed before they turn into suspensions."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "Appeal-writing service",
          "Doing it yourself"
        ],
        rows: [
          {
            label: "Who writes the appeal",
            cells: [
              "The team that already runs your account",
              "A writer new to your account",
              "You, between other work"
            ]
          },
          {
            label: "Root cause",
            cells: [
              "Found in your listing, order and shipping data",
              "Based on the notice you forward",
              "Your own reading of the notice"
            ]
          },
          {
            label: "The fix",
            cells: [
              "Made in the account before the appeal",
              "Left to you",
              "Partial"
            ]
          },
          {
            label: "Evidence",
            cells: [
              "Gathered from your account and suppliers",
              "Requested from you",
              "What you can find"
            ]
          },
          {
            label: "Case follow-up",
            cells: [
              "Every reply answered until a decision",
              "One submission",
              "When there is time"
            ]
          },
          {
            label: "Prevention",
            cells: [
              "Weekly account health check",
              "Not included",
              "Not planned"
            ]
          },
          {
            label: "Ads and stock during the case",
            cells: [
              "Adjusted by the same team",
              "Not included",
              "Paused"
            ]
          },
          {
            label: "Who it is for",
            cells: [
              "Brands whose Amazon account we manage",
              "Any seller",
              "You"
            ]
          }
        ]
      }
    },
    {
      type: "cta",
      title: "How working with us starts",
      text: "Suspension and reinstatement work is included for the brands whose Amazon accounts we manage. It starts with a free marketing plan for your account.",
      steps: [
        {
          n: "1",
          title: "Tell us about your account",
          text: "Share your brand, your best sellers and any warnings or deactivated listings on your Account Health page."
        },
        {
          n: "2",
          title: "Get your marketing plan",
          text: "You get what we would fix first in your account, account health included, plus the team who would run it."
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
      title: "Pair reinstatement with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Ads, listings, stock and account health run on profit.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/listing-optimization",
          title: "Amazon Listing Optimization",
          text: "Titles, bullets and images written to Amazon policy, so listings stay live.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/brand-management",
          title: "Amazon Brand Management",
          text: "Brand Registry, brand protection and a consistent catalog across your listings.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/inventory-management",
          title: "Amazon Inventory Management",
          text: "Stock, inbound shipments and FBA capacity planned, so cases do not stop sales.",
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
          q: "Do you take on sellers whose Amazon account is already suspended?",
          a: "No. Suspension and reinstatement work is part of how we manage Amazon accounts, so we handle it for the brands whose accounts we already run. If your account is active, a free marketing plan is the place to start."
        },
        {
          q: "What is included in your suspension and reinstatement work?",
          a: "Account suspension appeals, plans of action, deactivated listings, restricted and prohibited claims, IP and copyright complaints, Fair Pricing deactivations, the documents Amazon asks for, and follow-up on every case until Amazon decides."
        },
        {
          q: "What is a plan of action?",
          a: "A plan of action is the appeal Amazon asks for after a suspension or serious violation. It explains the root cause, the fix already made and the steps that stop it happening again, with evidence for each point."
        },
        {
          q: "Can you guarantee that Amazon will reinstate my account or listing?",
          a: "No one can. Amazon makes the final decision on every appeal. What we control is finding the real root cause, fixing it in the account and sending a complete appeal with the evidence Amazon asks for."
        },
        {
          q: "Why do Amazon appeals get rejected?",
          a: "The most common reasons are a wrong root cause, a fix that covers only part of what Amazon flagged, missing documents, and promises about the future instead of changes already made. We check each of these before anything is sent."
        },
        {
          q: "What should I do first when a listing is deactivated?",
          a: "Read the message on your Account Health page and note every field, image and document it names. Fix all of them before you resubmit. A partial fix brings the same answer back."
        },
        {
          q: "How do you handle IP and copyright complaints?",
          a: "We check whether the complaint is valid. If the content is yours, we appeal with your trademark, product photos and other proof. If it is not, we replace the content and resolve it with the rights owner. We never acknowledge a violation that did not happen."
        },
        {
          q: "How do you prevent suspensions?",
          a: "We check your Account Health page every week as part of managing your account, and act on late shipment rates, policy warnings, complaints and document requests while they are still warnings. The brands we manage have had zero account suspensions."
        },
        {
          q: "Is this a separate service?",
          a: "It is part of our Amazon account management, because the team that runs your listings, ads and stock is best placed to find and fix what Amazon flagged."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Want an Amazon account that stays healthy?",
        text: "Work with a team that watches your account health every week and handles every case with Amazon.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "Keep your Amazon account healthy, selling and growing"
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
        label: "Suspension & Reinstatement"
      }
    ],
    titleLines: [
      "Amazon Account Suspension",
      "and Listing Reinstatement"
    ],
    subtitle: "For brands we manage, we handle suspensions, deactivated listings, IP complaints and policy warnings, from the root cause and appeal until Amazon decides.",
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
      title: "Account health cases, followed until Amazon decides",
      badge: "Example",
      cols: [
        "Issue",
        "Policy",
        "Status",
        "Next step"
      ],
      rows: [
        {
          icon: "!",
          title: "Offer deactivated",
          sub: "Tooth powder, UK",
          a: "Marketplace Fair Pricing",
          status: "Evidence sent",
          tone: "keep",
          next: "Same-price offer and reference prices attached"
        },
        {
          icon: "!",
          title: "Listing deactivated",
          sub: "Mouthwash, US",
          a: "Prohibited claim",
          status: "Fixed, resubmitted",
          tone: "push",
          next: "Claim removed from every attribute, label images added"
        },
        {
          icon: "!",
          title: "IP complaint",
          sub: "Sports shorts, US",
          a: "Copyrighted image",
          status: "Appeal filed",
          tone: "keep",
          next: "Trademark and real product photos ready"
        },
        {
          icon: "!",
          title: "Late shipment warning",
          sub: "Gift set, US",
          a: "Shipping performance",
          status: "Action needed",
          tone: "cut",
          next: "Handling time and shipping template changed"
        }
      ],
      side: [
        {
          small: "Across our accounts",
          big: "0",
          text: "account suspensions across all the brands we manage, because account health is checked as part of the weekly account work",
          light: false
        },
        {
          small: "",
          big: "50+",
          text: "Amazon seller and vendor accounts managed by our team",
          light: true
        }
      ]
    }
  }
};

const AmazonAccountReinstatement = () => (
  <AmazonPage data={AMAZON_ACCOUNT_REINSTATEMENT_DATA} pageClass="az-account-reinstatement" />
);

export default AmazonAccountReinstatement;