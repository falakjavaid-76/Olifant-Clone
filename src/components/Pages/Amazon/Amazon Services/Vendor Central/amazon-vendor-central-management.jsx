import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-vendor-central-management.css';

/* ==========================================================
   amazon-vendor-central-management.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_VENDOR_CENTRAL_MANAGEMENT_DATA = {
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
        label: "Vendor Central"
      }
    ],
    titleLines: [
      "Amazon Vendor Central Management",
      "for Brands That Sell to Amazon"
    ],
    subtitle: "Advertising, content, catalog and deals for Vendor Central and hybrid brands, with a weekly report on sales, Amazon's stock and what we change next.",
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
      title: "Weekly vendor report",
      badge: "Demo",
      cols: [
        "Product",
        "Sales to shoppers",
        "Ads",
        "What we do"
      ],
      rows: [
        {
          icon: "1P",
          title: "Best seller",
          sub: "Multipack",
          cells: [
            {
              k: "text",
              bold: "412 units",
              text: "1.5 weeks of Amazon stock"
            },
            {
              k: "pill",
              text: "Hold",
              tone: "keep"
            },
            {
              k: "text",
              text: "PO pending, bids lowered"
            }
          ]
        },
        {
          icon: "1P",
          title: "Core product",
          sub: "Single",
          cells: [
            {
              k: "text",
              bold: "1,060 units",
              text: "6 weeks of Amazon stock"
            },
            {
              k: "pill",
              text: "Push",
              tone: "push"
            },
            {
              k: "text",
              text: "Budget raised"
            }
          ]
        },
        {
          icon: "1P",
          title: "Gift set",
          sub: "Bundle",
          cells: [
            {
              k: "text",
              bold: "0 units",
              text: "Suppressed"
            },
            {
              k: "pill",
              text: "Fix",
              tone: "cut"
            },
            {
              k: "text",
              text: "Price issue raised, ads paused"
            }
          ]
        },
        {
          icon: "1P",
          title: "Slow seller",
          sub: "Single",
          cells: [
            {
              k: "text",
              bold: "35 units",
              text: "20 weeks of Amazon stock"
            },
            {
              k: "pill",
              text: "Cut",
              tone: "cut"
            },
            {
              k: "text",
              text: "Deal proposed to clear stock"
            }
          ]
        }
      ],
      side: [
        {
          small: "Dreamfarm",
          big: "1P + 3P",
          text: "Vendor Central in Australia, Seller Central in the US and the UK, run by the same specialists",
          light: false
        },
        {
          small: "",
          big: "Weekly",
          text: "sales, stock and ad results from your vendor reports, with the next steps",
          light: true
        }
      ]
    }
  },
  sections: [
    {
      type: "cards8",
      eyebrow: "What we manage",
      title: "Eight parts of Vendor Central we run for you",
      text: "Your team or your vendor partner keeps purchase orders, shipments and invoices. We run the ads, content and catalog that drive shopper sales.",
      cards: [
        {
          n: "01",
          title: "Advertising on the vendor side",
          text: "Sponsored Products, Sponsored Brands and Sponsored Display run on your vendor ad account, with budgets set per product."
        },
        {
          n: "02",
          title: "Sales to shoppers",
          text: "We track what shoppers buy, as well as what Amazon orders, using Retail Analytics and Brand Analytics every week."
        },
        {
          n: "03",
          title: "Content, A+ and images",
          text: "Titles, bullets, images, A+ Content and your Brand Store kept up to date and tested for conversion."
        },
        {
          n: "04",
          title: "Catalog and variations",
          text: "Variation families, duplicate products and listing data fixed through the vendor catalog tools and cases."
        },
        {
          n: "05",
          title: "Availability",
          text: "Suppressed and unavailable products found every week, with the cause split into stock, price or listing problems."
        },
        {
          n: "06",
          title: "Deals and events",
          text: "Deals planned around margin, past results and stock for Prime Day, Black Friday and the rest of the calendar."
        },
        {
          n: "07",
          title: "Vendor and Seller together",
          text: "For brands on both, a plan for which products sell where, who wins the Buy Box and where each ad dollar goes."
        },
        {
          n: "08",
          title: "Reporting",
          text: "One weekly report with sales to shoppers, Amazon stock, ad results and what we are changing next."
        }
      ],
      quote: {
        text: "“They're always optimizing for the bottom line, which is something that other agencies don't do, and they're incentivized properly around that.”",
        img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp",
        name: "Claudio Conte",
        role: "Co-Founder & CEO at Bullstrap",
        link: {
          label: "Case study",
          to: "#"
        }
      }
    },
    {
      type: "lessons",
      eyebrow: "From our accounts",
      title: "What running Vendor Central accounts taught us",
      text: "Real situations from the vendor and hybrid accounts we manage, with most brand names left out.",
      stats: [],
      lessonsTitle: "Four lessons from Vendor Central",
      lessons: [
        {
          tag: "Budget",
          title: "Split your budget by results",
          text: "A brand on both Vendor and Seller Central had one budget. We kept vendor campaigns that earned a high return, cut the weak ones and moved that money to in-stock products on Seller Central."
        },
        {
          tag: "Ads account",
          title: "Make sure your brand owns its ad account",
          text: "One beverage brand came to us with all its campaigns inside a previous agency's multi-brand account. Nothing could be moved, so we built a new account owned by the brand and started over."
        },
        {
          tag: "Availability",
          title: "Check why a product is unavailable before adding budget",
          text: "For a vendor brand, most unavailable products had stock. Amazon's price was the issue, so we sorted stockouts from price problems in a weekly report and fixed the right one first."
        },
        {
          tag: "Plan B",
          title: "Keep a Seller Central route ready",
          text: "When Amazon stopped buying one of a client's brands, we moved it to Seller Central so its products kept selling while the rest stayed with Vendor Central."
        }
      ],
      note: "In Vendor Central, Amazon decides what it buys. What shoppers buy decides what it orders next."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three Vendor Central problems that cost brands sales",
      text: "Each problem comes with the way we handle it, from weekly sales data to the fix in the catalog.",
      rows: [
        {
          title: "Amazon orders the stock, but nobody drives the sales",
          bad: {
            label: "What holds brands back",
            lead: "Purchase orders come in, the products sit on Amazon's shelves and nobody is running ads or content against what shoppers buy.",
            body: "When products sell slowly, Amazon orders less next time. Weak sales to shoppers turn into smaller purchase orders."
          },
          good: {
            label: "How we fix it",
            lead: "Ads and content run on sales to shoppers.",
            body: "We read Retail Analytics every week and put ads, content and deals behind the products shoppers buy, so sell-through supports the next order."
          },
          card: {
            label: "Sales to shoppers, every week",
            tag: "Retail Analytics",
            blocks: [
              {
                kind: "table2",
                head: [
                  "What Retail Analytics shows",
                  "What we do"
                ],
                rows: [
                  {
                    n: "Sales to shoppers falling",
                    a: "Ads and content checked first",
                    top: false
                  },
                  {
                    n: "Weeks of Amazon stock low",
                    a: "Bids lowered until the PO lands",
                    top: false
                  },
                  {
                    n: "Glance views up, sales flat",
                    a: "Images, price and A+ reviewed",
                    top: false
                  },
                  {
                    n: "High returns on a product",
                    a: "Listing and reviews checked",
                    top: false
                  },
                  {
                    n: "Deal coming up",
                    a: "Stock and margin checked",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Read every week, next to your ad results."
              }
            ],
            foot: {
              bold: "Ads that follow what shoppers buy.",
              text: [
                "The two models explained. ",
                {
                  t: "a",
                  label: "Seller Central vs Vendor Central",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Vendor and Seller Central working against each other",
          bad: {
            label: "What holds brands back",
            lead: "The same products show up on both accounts, the Buy Box goes to the wrong offer and the budget is split by habit.",
            body: "Two accounts that compete with each other waste ad spend and confuse shoppers with different prices and content."
          },
          good: {
            label: "How we fix it",
            lead: "One plan across both accounts.",
            body: "We decide which products sell through which account, keep content the same and move budget to the account where each product earns more."
          },
          card: {
            label: "Two ways to run Vendor and Seller Central",
            tag: "1P + 3P",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "Two separate accounts",
                    lines: [
                      "Same products on both",
                      "Budget split by habit",
                      "Different content and prices"
                    ],
                    result: "Accounts compete"
                  },
                  {
                    tone: "ok",
                    title: "One plan for both",
                    lines: [
                      "Each product on one route",
                      "Budget moved by results",
                      "Same content everywhere"
                    ],
                    result: "Both accounts grow"
                  }
                ]
              },
              {
                kind: "note",
                text: "Based on real hybrid accounts we manage."
              }
            ],
            foot: {
              bold: "Each product sold through the account that earns more.",
              text: [
                "The same team runs both. ",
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
          title: "Unavailable products and changes that never go live",
          bad: {
            label: "What holds brands back",
            lead: "Products show as unavailable, content updates get rejected and variation families stay broken for months.",
            body: "In Vendor Central you cannot close and reopen a listing. Every fix needs the right tool or the right case."
          },
          good: {
            label: "How we fix it",
            lead: "Causes found and fixed through the right route.",
            body: "We separate stock, price and listing problems every week, fix catalog data through the vendor tools and follow each case until the change is live."
          },
          card: {
            label: "Why a product is unavailable",
            tag: "Availability and catalog",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Why it is unavailable",
                  "How we fix it"
                ],
                rows: [
                  {
                    n: "Amazon is out of stock",
                    a: "Ads lowered, PO timing checked",
                    top: false
                  },
                  {
                    n: "Price lower on another site",
                    a: "Price issue raised with your team",
                    top: false
                  },
                  {
                    n: "Listing data missing",
                    a: "Fixed through the vendor tools",
                    top: false
                  },
                  {
                    n: "Broken variation family",
                    a: "Rebuilt, duplicates checked first",
                    top: false
                  },
                  {
                    n: "Change rejected",
                    a: "Case opened and followed",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Checked every week, so the right problem gets fixed first."
              }
            ],
            foot: {
              bold: "Fixes matched to the cause.",
              text: [
                "Fixing listings. ",
                {
                  t: "a",
                  label: "Suppressed and merged listings",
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
        "Vendor Central run by the team that also runs Seller Central accounts"
      ],
      text: "Ads, content and catalog work the same way on both models. What changes is who sets the price and who holds the stock, and we plan around both.",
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
      title: "How we manage your Amazon Vendor Central account",
      text: "We audit the account, set a plan per product, run ads and content, then report every week on what shoppers buy.",
      setupTag: "First: audit and plan",
      setup: [
        {
          n: "1",
          title: "Vendor audit",
          text: "We review your vendor ad account, Retail Analytics, catalog, content and any Seller Central account you also run.",
          incLabel: "What’s included:",
          bullets: [
            "Sales to shoppers per product",
            "Ads and search terms",
            "Catalog and content gaps"
          ]
        },
        {
          n: "2",
          title: "Plan per product",
          text: "Each product gets a goal: grow, hold or sell through, with a budget and a target return.",
          incLabel: "What’s included:",
          bullets: [
            "Goal per product",
            "Budget and target",
            "Vendor or Seller route"
          ]
        }
      ],
      loopTag: "Then: ads, content, reports and deals",
      loop: [
        {
          n: "3",
          title: "Ad account setup",
          text: "Campaigns are built in an ad account your brand owns, so the history stays with you.",
          incLabel: "What’s included:",
          bullets: [
            "Brand-owned account",
            "Campaigns per goal",
            "Search terms mined"
          ]
        },
        {
          n: "4",
          title: "Content and catalog",
          text: "Titles, images, A+ and variations fixed through the vendor tools, with cases followed until live.",
          incLabel: "What’s included:",
          bullets: [
            "Content updated",
            "Variations fixed",
            "Cases followed"
          ]
        },
        {
          n: "5",
          title: "Weekly report",
          text: "Sales to shoppers, Amazon stock, ad results and availability, with what we change next.",
          incLabel: "What’s included:",
          bullets: [
            "Sales and stock",
            "Ad results",
            "Next changes"
          ]
        },
        {
          n: "6",
          title: "Deals and review",
          text: "Deals planned around margin and stock, and the plan reviewed with you every month.",
          incLabel: "What’s included:",
          bullets: [
            "Deal plan",
            "Monthly review",
            "Next quarter planned"
          ]
        }
      ],
      pills: [
        "Vendor audit",
        "Plan per product",
        "Weekly report",
        "Monthly review"
      ],
      hub: "Growth Engine"
    },
    {
      type: "tech",
      eyebrow: "Olifant AI",
      title: "Every campaign decision is backed by data and made by a specialist",
      text: "For vendor accounts, our specialists read your advertising data every day and Retail Analytics every week, and decide where budget, content and deals should go.",
      images: [
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp"
      ],
      topLabel: "Tech",
      topText: "Sales to shoppers read weekly",
      youText: "You are here!",
      youArrow: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
      bottomLabel: "Talent",
      bottomText: "Budget moved to what sells",
      mobile: [
        {
          title: "Tech",
          text: "Sales to shoppers read weekly",
          you: false
        },
        {
          title: "You are here",
          text: "Your brand, your goals and your data",
          you: true
        },
        {
          title: "Talent",
          text: "Budget moved to what sells",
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
      title: "Meet your Amazon Vendor Central team",
      text: "Your vendor account gets the full team, from the account manager to ads, content, creative and catalog specialists, led by people with 7+ years on Amazon.",
      cards: [
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Account manager",
          text: "Owns your vendor account, reviews sales to shoppers with you on our calls and keeps one plan across Vendor and Seller Central."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          title: "PPC specialist",
          text: "Runs your vendor ads every day and matches budgets to purchase orders and stock."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          title: "Listing specialist",
          text: "Updates titles, bullets and content through the vendor tools."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          title: "Designer",
          text: "Creates images, A+ and Brand Store pages for your vendor catalog."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          title: "Video editor",
          text: "Edits product and demo videos for listings and Sponsored Brands."
        },
        {
          img: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          title: "Catalog specialist",
          text: "Fixes catalog problems and follows vendor cases until they are closed."
        }
      ]
    },
    {
      type: "why",
      eyebrow: "Why us",
      title: "Why brands choose Olifant Digital for Vendor Central",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Driven by sales to shoppers",
          text: "Ads, content and deals follow what shoppers buy, which shapes what Amazon orders next."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "1P and 3P together",
          text: "The same team and one plan for brands on Vendor Central, Seller Central or both."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "Your ad account",
          text: "Campaigns are built in an account your brand owns, so the history stays with you."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Weekly clarity",
          text: "One report with sales, Amazon stock, ad results and the next changes."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "General agency",
          "Doing it yourself"
        ],
        rows: [
          {
            label: "Sales to shoppers",
            cells: [
              "Read weekly in Retail Analytics",
              "Checked when orders drop",
              "Not tracked"
            ]
          },
          {
            label: "Advertising",
            cells: [
              "Brand-owned account, budget per product",
              "Basic campaigns",
              "None or ad hoc"
            ]
          },
          {
            label: "Content and A+",
            cells: [
              "Updated and tested",
              "Updated on request",
              "Rarely"
            ]
          },
          {
            label: "Catalog problems",
            cells: [
              "Fixed and followed to live",
              "Case opened",
              "Waiting on Amazon"
            ]
          },
          {
            label: "Unavailable products",
            cells: [
              "Cause found: stock, price or listing",
              "Flagged",
              "Found by chance"
            ]
          },
          {
            label: "Vendor and Seller Central",
            cells: [
              "One plan for both",
              "Run separately",
              "Run separately"
            ]
          },
          {
            label: "Deals",
            cells: [
              "Planned on margin and stock",
              "Booked as offered",
              "Missed"
            ]
          },
          {
            label: "Who runs it",
            cells: [
              "Amazon specialists with 7+ years",
              "A generalist",
              "You"
            ]
          }
        ],
        sub: "How we compare with a general agency and with running Vendor Central yourself.",
        dark: true
      }
    },
    {
      type: "cta",
      title: "How your Vendor Central management starts",
      text: "Before you commit, you see where your vendor account loses sales and what we would change first.",
      steps: [
        {
          n: "1",
          title: "Tell us about your account",
          text: "Share your brand, your products and whether you sell through Vendor Central, Seller Central or both."
        },
        {
          n: "2",
          title: "Get your marketing plan",
          text: "You get where sales are lost, what we would change first and the team who would run it."
        },
        {
          n: "3",
          title: "Meet your team",
          text: "Meet the account manager and specialists who would run your vendor account, then agree the first steps."
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "Pair Vendor Central with the rest of your Amazon channel",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Your Seller Central account run by the same team, on your revenue and profit goals.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC Management",
          text: "Sponsored ads run daily by a PPC specialist, on targets set per product.",
          more: "Learn more"
        },
        {
          to: "/creative-studio/a-plus-content",
          title: "Amazon A+ Content",
          text: "A+ and Premium A+ that tell your story and lift conversion.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/international-expansion",
          title: "International Expansion",
          text: "New Amazon marketplaces opened with listings, ads and stock planned.",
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
          q: "What does Amazon Vendor Central management include?",
          a: "Advertising on your vendor ad account, content, A+ and images, catalog and variation fixes, availability checks, deal planning and a weekly report on sales to shoppers, Amazon stock and ad results."
        },
        {
          q: "Do you handle purchase orders and chargebacks?",
          a: "No. Your team or your vendor partner keeps purchase orders, shipments and invoices. We use your PO and sales data to plan ads and deals, and we flag anything that puts availability at risk."
        },
        {
          q: "What is the difference between Vendor Central and Seller Central?",
          a: "In Vendor Central you sell to Amazon and Amazon sells to shoppers, setting the retail price. In Seller Central you sell directly to shoppers and set your own price. Read more in our guide to Seller Central vs Vendor Central."
        },
        {
          q: "Do you work with brands on both Vendor and Seller Central?",
          a: "Yes. We plan which products sell through which account, keep content the same on both and move budget to where each product earns more."
        },
        {
          q: "Can you run ads on Vendor Central?",
          a: "Yes. We run Sponsored Products, Sponsored Brands and Sponsored Display on your vendor ad account, with a budget and target per product."
        },
        {
          q: "Who should own the advertising account?",
          a: "Your brand. We build campaigns in an ad account your brand owns, so the campaign history stays with you if anything changes."
        },
        {
          q: "Why is my product unavailable when Amazon has stock?",
          a: "Often because of price or listing problems. Amazon can suppress a product when it finds a lower price elsewhere or when listing data is missing. We check the cause every week and fix the right one."
        },
        {
          q: "Which reports do you use?",
          a: "Retail Analytics for sales to shoppers, traffic and stock, Brand Analytics for search terms, and your ad reports. We combine them in one weekly report."
        },
        {
          q: "Do you manage Vendor Central outside the US?",
          a: "Yes. We manage Amazon accounts in the US, Canada, the UK, Europe and Australia, including vendor and hybrid accounts."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Want more from your vendor account?",
        text: "Work with a team that runs your vendor ads, content and catalog around what shoppers buy.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "Grow your sales through Vendor Central"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonVendorCentralManagement = () => (
  <AmazonPage data={AMAZON_VENDOR_CENTRAL_MANAGEMENT_DATA} pageClass="az-vendor-central-management" />
);

export default AmazonVendorCentralManagement;