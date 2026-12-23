import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-inventory-management.css';

/* ==========================================================
   amazon-inventory-management.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_INVENTORY_MANAGEMENT_DATA = {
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
        label: "Inventory Management"
      }
    ],
    titleLines: [
      "Amazon Inventory Management",
      "That Keeps Best Sellers in Stock"
    ],
    subtitle: "Stock planned per ASIN, inbound shipments, FBA capacity and AWD watched, lost units claimed back, and your ads run around the stock you have.",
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
      title: "Stock-aware ad plan, reviewed every week",
      badge: "Demo",
      cols: [
        "Product",
        "Days of stock",
        "Inbound",
        "Ads"
      ],
      rows: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff63a09f7ab963b7d83089_cs-b52afd193920.webp",
          title: "Dog shampoo",
          sub: "Best seller",
          cells: [
            {
              k: "bar",
              pct: 12.0,
              tone: "bad",
              text: "11 days"
            },
            {
              k: "text",
              text: "Arriving in 9 days"
            },
            {
              k: "pill",
              text: "Cut bids until stock lands",
              tone: "cut"
            }
          ]
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff639f6c898923ffc72c35_cs-d751d7cbc429.webp",
          title: "Golf wedge",
          sub: "Hero product",
          cells: [
            {
              k: "bar",
              pct: 71.0,
              tone: "",
              text: "64 days"
            },
            {
              k: "text",
              text: "None needed"
            },
            {
              k: "pill",
              text: "Push: raise budget",
              tone: "push"
            }
          ]
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff639cb056bfc01257eaff_cs-f68c9ad808f7.webp",
          title: "Wallet",
          sub: "Core variation",
          cells: [
            {
              k: "bar",
              pct: 42.0,
              tone: "",
              text: "38 days"
            },
            {
              k: "text",
              text: "Order due in 2 weeks"
            },
            {
              k: "pill",
              text: "Keep at current level",
              tone: "keep"
            }
          ]
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff639e0aace46604a2ed41_cs-1275a28bdcb8.webp",
          title: "Nail care",
          sub: "New launch",
          cells: [
            {
              k: "bar",
              pct: 100.0,
              tone: "hi",
              text: "190 days"
            },
            {
              k: "text",
              text: "Over six months"
            },
            {
              k: "pill",
              text: "Coupon to clear excess",
              tone: "keep"
            }
          ]
        }
      ],
      side: [
        {
          small: "Our data, October 2026",
          big: "29%",
          text: "of the seller accounts we manage had at least one of their five best sellers close to running out",
          light: false
        },
        {
          small: "",
          big: "Weekly",
          text: "a push, keep or cut decision for every product, from its days of stock and inbound units",
          light: true
        }
      ]
    }
  },
  sections: [
    {
      type: "cards8",
      eyebrow: "What we manage",
      title: "Eight parts of Amazon inventory we run for you",
      text: "Inventory sits inside your Amazon account plan, next to ads, listings and account health, so stock and spend never pull in different directions.",
      cards: [
        {
          n: "01",
          title: "Stock cover per ASIN",
          text: "Days of stock for every product from its own sales speed."
        },
        {
          n: "02",
          title: "Replenishment priorities",
          text: "Which products to reorder first and by when, based on sales speed and your lead times. You keep control of purchasing."
        },
        {
          n: "03",
          title: "Ads that follow stock",
          text: "A push, keep or cut plan per product, so ads never spend on a product that is about to run out."
        },
        {
          n: "04",
          title: "Inbound shipments",
          text: "Shipments watched from your warehouse to FBA. When receiving slows down, we open the case with Seller Support."
        },
        {
          n: "05",
          title: "FBA capacity and AWD",
          text: "Monthly capacity limits and AWD allocation planned before the order ships, so stock is not left waiting."
        },
        {
          n: "06",
          title: "Excess and aged stock",
          text: "Slow products found before storage and aged inventory fees grow, then cleared with coupons, deals or a removal plan."
        },
        {
          n: "07",
          title: "Deals and Q4 stock",
          text: "Every Lightning Deal, Best Deal and Prime event checked against the units you will have that week."
        },
        {
          n: "08",
          title: "SKUs and catalog",
          text: "SKU, variation and marketplace setup that keeps Amazon's stock count right when stock sits in more than one warehouse."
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
      eyebrow: "Our inventory data",
      title: "What one day of stock data across our accounts showed",
      text: "On one day in October 2026 we checked 322 products in the seller accounts we manage against their sales from the previous 60 days.",
      stats: [
        {
          big: "322",
          text: "products checked against 60 days of sales"
        },
        {
          big: "12%",
          text: "had less than two weeks of stock left, even counting units already on their way to Amazon"
        },
        {
          big: "20%",
          text: "had more than six months of stock and were building up storage fees"
        }
      ],
      lessonsTitle: "Four lessons from the stock we manage",
      lessons: [
        {
          tag: "Capacity",
          title: "AWD limits can arrive mid-season",
          text: "One brand we manage was at 224% of its AWD allocation when a large order was due. We moved the priority products straight to FBA and kept the rest for AWD."
        },
        {
          tag: "Catalog",
          title: "One SKU in two warehouses breaks the stock count",
          text: "A brand using the same SKU for US and Canadian stock saw Amazon override its quantities. A separate SKU per region fixed the sync."
        },
        {
          tag: "Deals",
          title: "Check the deal against the stock",
          text: "Before a Best Deal, one product had about 573 units for 500 committed and about 60 regular sales: a 13-unit buffer. We watched the inbound and planned a Seller Support case if receiving slipped."
        },
        {
          tag: "Ads",
          title: "Ads follow the stock, product by product",
          text: "For a brand waiting on new stock, we built a plan per product: push what has stock, keep the middle, cut or pause what would run out before the shipment lands."
        }
      ],
      note: "Both problems cost money: too little stock loses sales and rank, too much stock pays storage fees every month."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three inventory problems that cost Amazon brands sales",
      text: "Each problem comes with the way we handle it, from ads that follow stock to replenishment priorities per product.",
      rows: [
        {
          title: "Ads keep spending on a product that is about to run out",
          bad: {
            label: "What holds brands back",
            lead: "The best seller has ten days of stock left, and the campaigns are still scaling it. Then it goes out of stock and the rank goes with it.",
            body: "When ads and inventory sit with different people, nobody lowers the bids in time. After a stockout, organic rank and the ad history take weeks to come back."
          },
          good: {
            label: "How we fix it",
            lead: "Ads follow your stock, product by product.",
            body: "Every week each product gets a push, keep or cut decision based on its days of stock and the next shipment. Budget moves to products that can sell, before anything runs out."
          },
          card: {
            label: "Push, keep or cut",
            tag: "Stock-aware PPC",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Product",
                  "Ads this week"
                ],
                rows: [
                  {
                    n: "Best seller, 11 days of stock",
                    a: "Cut until stock lands",
                    top: false
                  },
                  {
                    n: "Hero product, 64 days",
                    a: "Push: raise budget",
                    top: false
                  },
                  {
                    n: "Core variation, 38 days",
                    a: "Keep at current level",
                    top: false
                  },
                  {
                    n: "Slow seller, 190 days",
                    a: "Coupon to clear excess",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Example plan. Every product gets its own decision, reviewed every week."
              }
            ],
            foot: {
              bold: "No budget for products that cannot ship.",
              text: [
                "Ads run by the same team. ",
                {
                  t: "a",
                  label: "See Amazon PPC Management",
                  to: "/amazon-advertising/ppc"
                }
              ]
            }
          }
        },
        {
          title: "One reorder rule for the whole catalog",
          bad: {
            label: "What holds brands back",
            lead: "Everything is reordered on the same schedule. Fast sellers run out while slow ones fill the warehouse.",
            body: "Sales speed, seasonality and lead times differ by product. A single reorder point means some ASINs are always short and others pay storage fees every month."
          },
          good: {
            label: "How we fix it",
            lead: "Replenishment priorities per ASIN.",
            body: "We calculate days of stock per product from its own sales speed and your lead times, and tell you what to reorder first and by when. You keep control of purchasing."
          },
          card: {
            label: "Two ways to reorder",
            tag: "Replenishment",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "One rule for every product",
                    lines: [
                      "Same reorder date for the catalog",
                      "No lead time per supplier",
                      "Seasonality ignored"
                    ],
                    result: "Short and overstocked at once"
                  },
                  {
                    tone: "ok",
                    title: "Priorities per ASIN",
                    lines: [
                      "Days of stock from each product's sales",
                      "Your lead times built in",
                      "Peaks planned ahead"
                    ],
                    result: "The right units, on time"
                  }
                ]
              },
              {
                kind: "note",
                text: "You place the orders with your manufacturer. We tell you what to order first and by when."
              }
            ],
            foot: {
              bold: "Fast sellers first, slow sellers held back.",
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
        },
        {
          title: "Stock that is stuck instead of selling",
          bad: {
            label: "What holds brands back",
            lead: "Units sit in an inbound shipment that has not been received, over a capacity limit, or in aged stock nobody is clearing.",
            body: "FBA capacity limits, AWD allocation, receiving delays and aged inventory fees all cut into profit when nobody checks them."
          },
          good: {
            label: "How we fix it",
            lead: "We watch inbound, capacity and aged stock.",
            body: "Shipments are tracked to receiving, capacity is planned before the order ships, and slow stock is cleared with coupons, deals or a removal plan before fees grow."
          },
          card: {
            label: "Stock that should be selling",
            tag: "Inbound, capacity, aged stock",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Where stock gets stuck",
                  "What we do"
                ],
                rows: [
                  {
                    n: "Inbound not received",
                    a: "Seller Support case opened",
                    top: false
                  },
                  {
                    n: "FBA capacity limit",
                    a: "Shipments sized to the limit",
                    top: false
                  },
                  {
                    n: "AWD allocation full",
                    a: "Priority products sent to FBA",
                    top: false
                  },
                  {
                    n: "Aged stock",
                    a: "Coupon, deal or removal plan",
                    top: false
                  },
                  {
                    n: "Stranded units",
                    a: "Listing fixed and relisted",
                    top: false
                  },
                  {
                    n: "Lost or damaged units",
                    a: "Reimbursement claim filed",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Checked every week, so stuck units are found while they can still sell."
              }
            ],
            foot: {
              bold: "Stock checked from inbound to aged.",
              text: [
                "Read how we think about IPI. ",
                {
                  t: "a",
                  label: "Amazon IPI score explained",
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
        "Inventory planning from the team that also runs your ads and listings"
      ],
      text: "Stock decides what your ads can sell. When the same team plans both, budget never runs ahead of the units you have.",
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
      title: "How we manage your Amazon inventory",
      text: "We plan stock per product, set your reorder priorities, keep shipments moving and run your ads around what is in stock.",
      setupTag: "First: audit and stock plan",
      setup: [
        {
          n: "1",
          title: "Inventory audit",
          text: "We pull stock, inbound shipments, sales speed, capacity limits and aged stock for every ASIN in your account.",
          incLabel: "What’s included:",
          bullets: [
            "Days of stock per ASIN",
            "Inbound and stranded units",
            "Aged stock and fees"
          ]
        },
        {
          n: "2",
          title: "Stock plan per ASIN",
          text: "Each product gets a target range of days of stock, based on its sales speed, your lead times and the season.",
          incLabel: "What’s included:",
          bullets: [
            "Target days of stock",
            "Lead times per supplier",
            "Peaks and events planned"
          ]
        }
      ],
      loopTag: "Then: reorder, ads, inbound and review",
      loop: [
        {
          n: "3",
          title: "Replenishment priorities",
          text: "We tell you what to reorder first, how much and by when. You place the orders with your manufacturer.",
          incLabel: "What’s included:",
          bullets: [
            "Reorder list by priority",
            "Shipment sizes to capacity",
            "FBA or AWD route"
          ]
        },
        {
          n: "4",
          title: "Ads by stock",
          text: "Every week each product gets a push, keep or cut decision, so budget follows the units that can sell.",
          incLabel: "What’s included:",
          bullets: [
            "Push, keep or cut per ASIN",
            "Budget moved to in-stock products",
            "Deal stock checked"
          ]
        },
        {
          n: "5",
          title: "Inbound and reimbursements",
          text: "Shipments are followed to receiving, lost or damaged units are claimed back from Amazon, and capacity and AWD are checked before the next order ships.",
          incLabel: "What’s included:",
          bullets: [
            "Receiving tracked",
            "Reimbursement claims filed",
            "Capacity planned ahead"
          ]
        },
        {
          n: "6",
          title: "Monthly review",
          text: "Every month we review stock health, storage fees, aged stock and the products close to running out with you.",
          incLabel: "What’s included:",
          bullets: [
            "Stock health report",
            "Aged stock cleared",
            "Next quarter planned"
          ]
        }
      ],
      pills: [
        "Stock plan",
        "Reorder list",
        "Weekly ads plan",
        "Monthly review"
      ],
      hub: "Growth Engine"
    },
    {
      type: "tech",
      eyebrow: "Olifant AI",
      title: "Every stock decision is backed by data and made by a specialist",
      text: "Olifant AI monitors your stock levels and sales for every product, every day. It flags products that are selling faster than their stock allows and products that are sitting still, and your account manager sets the reorder priorities and moves ad budget to match.",
      images: [
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp"
      ],
      topLabel: "Tech",
      topText: "Stock and sales data per ASIN",
      youText: "You are here!",
      youArrow: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
      bottomLabel: "Talent",
      bottomText: "Ads planned around stock",
      mobile: [
        {
          title: "Tech",
          text: "Stock and sales data per ASIN",
          you: false
        },
        {
          title: "You are here",
          text: "Your brand, your goals and your data",
          you: true
        },
        {
          title: "Talent",
          text: "Ads planned around stock",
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
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Amazon inventory management",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Stock and ads together",
          text: "The team that plans your stock also runs your ads, so spend never outruns supply."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "A plan per product",
          text: "Days of stock, reorder dates and ad decisions set for each ASIN."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Problems found early",
          text: "Inbound delays, capacity limits and aged stock checked every week."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "You keep purchasing",
          text: "We give you the priorities and dates. You stay in control of orders and suppliers."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "Inventory software",
          "Doing it yourself"
        ],
        rows: [
          {
            label: "Days of stock",
            cells: [
              "Per ASIN, from each product's own sales",
              "Per ASIN, from the tool's forecast",
              "A spreadsheet, when there is time"
            ]
          },
          {
            label: "Reorder priorities",
            cells: [
              "Sent to you, with dates and quantities",
              "Suggested in the tool",
              "Your own judgment"
            ]
          },
          {
            label: "Ads",
            cells: [
              "Push, keep or cut per product every week",
              "Not connected",
              "Changed after the stockout"
            ]
          },
          {
            label: "Inbound and reimbursements",
            cells: [
              "Tracked to receiving, lost units claimed back",
              "Status only",
              "Checked when sales drop"
            ]
          },
          {
            label: "FBA capacity and AWD",
            cells: [
              "Planned before the order ships",
              "Shown in the tool",
              "Found out at shipping"
            ]
          },
          {
            label: "Aged and excess stock",
            cells: [
              "Cleared with coupons, deals or removals",
              "Flagged",
              "Checked when fees appear"
            ]
          },
          {
            label: "Deals and Q4",
            cells: [
              "Checked against real stock",
              "No",
              "Rarely"
            ]
          },
          {
            label: "Who runs it",
            cells: [
              "Amazon specialists with 7+ years on Amazon",
              "Your team",
              "You"
            ]
          }
        ]
      }
    },
    {
      type: "cta",
      title: "How your inventory management starts",
      text: "Before you commit, you see which products are close to running out, which ones are building fees, and what we would change first.",
      steps: [
        {
          n: "1",
          title: "Tell us about your stock",
          text: "Share your brand, your best sellers, your lead times and any recent stockouts or storage fee problems."
        },
        {
          n: "2",
          title: "Get your stock plan",
          text: "You get the products at risk, the excess stock and the first reorder priorities, plus the team who would run it."
        },
        {
          n: "3",
          title: "Meet your team",
          text: "Meet the account manager and specialists who would run your stock and ads, then agree the first steps."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair inventory management with the rest of your Amazon account",
      cards: [
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC Management",
          text: "Campaigns that push products with stock and pull back before a stockout.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Ads, listings, stock and account health run by one dedicated team.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/seo",
          title: "Amazon SEO",
          text: "Organic rank that is not lost to stockouts, because stock is planned ahead.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/product-launch",
          title: "Amazon Product Launch",
          text: "Launch stock sized to the plan, so a new product does not sell out in week two.",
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
          q: "What does Amazon inventory management include?",
          a: "Days of stock per ASIN, replenishment priorities, inbound shipment tracking, FBA reimbursements, FBA capacity and AWD planning, excess and aged stock, deal and Q4 stock checks, SKU and catalog setup, and ads planned around your stock. We run it as part of your Amazon account management."
        },
        {
          q: "Do you place purchase orders with my manufacturer?",
          a: "No. You keep control of purchasing and suppliers. We send you the reorder priorities: which products, how many units and by when, based on each product's sales speed and your lead times."
        },
        {
          q: "How do you keep my best sellers in stock?",
          a: "We track days of stock for every product and compare it with your lead time. When a best seller gets close to its reorder point, it goes to the top of your reorder list, and its ads are adjusted so it does not sell out before the next shipment arrives."
        },
        {
          q: "What happens to my ads when stock runs low?",
          a: "Each product gets a push, keep or cut decision every week. Products with healthy stock get more budget, while products close to running out get lower bids until new stock lands. The budget goes where it can turn into sales."
        },
        {
          q: "Why does running out of stock hurt my organic rank?",
          a: "Amazon ranks products partly on recent sales. When a product is out of stock it stops selling, its ads stop, and competitors take the sales and the rank. It can take weeks of sales to win the position back, which is why we plan stock before it runs out."
        },
        {
          q: "How do you handle FBA capacity limits and AWD?",
          a: "We check your capacity limits and AWD allocation before each order ships and size the shipments to fit. When a limit is full, priority products go straight to FBA so the products closest to running out are received first."
        },
        {
          q: "How do you reduce storage and aged inventory fees?",
          a: "We flag products with more stock than their sales need, then clear them with coupons, deals, bundles or a removal plan, and lower the next order. Read more in our guide to the Amazon IPI score."
        },
        {
          q: "Do you handle FBA reimbursements?",
          a: "Yes, reimbursements are part of inventory management. We compare your shipments, inventory adjustments and customer returns with what Amazon received and paid, file claims for units that were lost, damaged or never returned, and follow each case until Amazon pays it or closes it."
        },
        {
          q: "Is inventory management a separate service?",
          a: "It is part of our Amazon account management, because stock, ads and listings work best when they are planned together. Your account manager reviews your stock plan with you every month."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Ready to stop losing sales to stockouts?",
        text: "Work with a team that plans your stock and runs your ads around it.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "See which of your Amazon products are about to run out"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonInventoryManagement = () => (
  <AmazonPage data={AMAZON_INVENTORY_MANAGEMENT_DATA} pageClass="az-inventory-management" />
);

export default AmazonInventoryManagement;