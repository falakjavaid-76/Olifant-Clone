import React from 'react';
import AmazonPage from '../../AmazonSections';
import './amazon-consulting.css';

/* ==========================================================
   amazon-consulting.jsx
   Page content only. Layout and styles live in
   AmazonSections.jsx and amazon-shared.css
   ========================================================== */

const AMAZON_CONSULTING_DATA = {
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
        label: "Consulting"
      }
    ],
    titleLines: [
      "Amazon Consulting Services",
      "for Brands With Their Own Team"
    ],
    subtitle: "Amazon specialists review your account, answer your team's questions on PPC, launches, listings and inventory, and leave you with a written plan your team can run.",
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
      title: "Your consulting plan",
      badge: "Demo",
      cols: [
        "Topic",
        "When",
        "What your team gets"
      ],
      rows: [
        {
          icon: "1",
          title: "PPC structure",
          sub: "Campaigns, search terms, budgets",
          cells: [
            {
              k: "pill",
              text: "Plan",
              tone: "push"
            },
            {
              k: "text",
              text: "New campaign structure and negative list"
            }
          ]
        },
        {
          icon: "2",
          title: "Ad budget",
          sub: "Margins and ACoS targets",
          cells: [
            {
              k: "pill",
              text: "Plan",
              tone: "push"
            },
            {
              k: "text",
              text: "Budget and ACoS target per product"
            }
          ]
        },
        {
          icon: "3",
          title: "Launch",
          sub: "SKU count, stock, keywords",
          cells: [
            {
              k: "pill",
              text: "Next session",
              tone: "keep"
            },
            {
              k: "text",
              text: "90-day launch plan"
            }
          ]
        },
        {
          icon: "4",
          title: "Main image and A+",
          sub: "Click-through and conversion",
          cells: [
            {
              k: "pill",
              text: "Next session",
              tone: "keep"
            },
            {
              k: "text",
              text: "Test order for images and A+"
            }
          ]
        }
      ],
      side: [
        {
          small: "Who answers",
          big: "50+",
          text: "Amazon accounts run by the specialists who answer your questions",
          light: false
        },
        {
          small: "",
          big: "Your pace",
          text: "as many sessions as your brand needs, each one ending with a written plan",
          light: true
        }
      ]
    }
  },
  sections: [
    {
      type: "cards8",
      eyebrow: "What we cover",
      title: "Eight Amazon topics your team can bring to a session",
      text: "Bring the questions your team is stuck on. Our specialists look at your account, answer them and turn the answers into a plan your team can run.",
      cards: [
        {
          n: "01",
          title: "PPC and account strategy",
          text: "Campaign structure, bids, budgets and search terms reviewed in your account, with the changes your team should make first."
        },
        {
          n: "02",
          title: "Ad budget and targets",
          text: "How much to spend, where and at what ACoS or TACoS, worked out from each product's margin."
        },
        {
          n: "03",
          title: "Product launches",
          text: "How many products to launch with, how much stock to send, which keywords to rank for and what the first 90 days should cost."
        },
        {
          n: "04",
          title: "Listings, A+ and conversion",
          text: "Titles, images, A+ Content and pricing reviewed against what shoppers compare, with a clear order of what to test."
        },
        {
          n: "05",
          title: "Inventory and pricing",
          text: "Stock levels, reorder timing, coupons and deals planned around your margins and your sales calendar."
        },
        {
          n: "06",
          title: "Amazon SEO and keywords",
          text: "Keyword research, indexing and organic rank, and how your ads should support the keywords you want to rank for."
        },
        {
          n: "07",
          title: "New marketplaces",
          text: "Which Amazon marketplace to open next and what to prepare first, from listings and translations to stock."
        },
        {
          n: "08",
          title: "Reading your numbers",
          text: "Which reports matter, how to read ACoS, TACoS and profit per product, and what a good week looks like for your brand."
        }
      ],
      quote: {
        text: "“They have a full team, and everyone knows their role and responsibility. They're active in the latest technology and look to streamline their operations as well as our own.”",
        img: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68ac2a5d8e7f54640cf923aa_image.avif",
        name: "Brian Dalton",
        role: "Owner at Wedge Guys",
        link: {
          label: "Case study",
          to: "#"
        }
      }
    },
    {
      type: "lessons",
      eyebrow: "From our consulting calls",
      title: "What Amazon brands ask us before they hire anyone",
      text: "Every week we talk to brands about their Amazon channel. These are the questions we hear most.",
      stats: [
        {
          big: "Weekly",
          text: "consulting calls with Amazon brands, from July to November 2026"
        },
        {
          big: "75%",
          text: "of the brands we spoke to asked for a clear strategy and plan"
        },
        {
          big: "21%",
          text: "had not launched on Amazon yet when we spoke"
        },
        {
          big: "50+",
          text: "Amazon accounts managed by the specialists who consult"
        }
      ],
      lessonsTitle: "Four questions and how we answer them",
      lessons: [
        {
          tag: "Budget",
          title: "“What budget should I set?”",
          text: "A brand about to launch asked us to name the ad budget instead of guessing. We start from the product margin, set the ACoS each product can afford, and size the first 90 days of spend from there."
        },
        {
          tag: "Forecast",
          title: "“What return can we expect?”",
          text: "A skincare brand wanted a projection before committing a budget. We build it from search demand, price and a realistic conversion rate, and we say clearly which numbers are still unknown."
        },
        {
          tag: "Launch",
          title: "“How many products should we start with?”",
          text: "A toy brand needed the right starting product count and stock. We advise fewer products with enough stock to stay available, because running out in the first weeks costs the rank you paid for."
        },
        {
          tag: "Data",
          title: "“We cannot read these numbers.”",
          text: "A baby products brand had reports but no one to read them. We show which few reports matter, what each number means and which ones should change the decisions your team makes every week."
        }
      ],
      note: "Good consulting turns these questions into numbers your team can act on."
    },
    {
      type: "strategy",
      eyebrow: "Our approach",
      title: "Three reasons Amazon brands with their own team bring in a consultant",
      text: "Each one comes with how our consulting handles it, from the first answer to the plan your team runs.",
      rows: [
        {
          title: "Your team runs Amazon without a view of other accounts",
          bad: {
            label: "What holds brands back",
            lead: "Your people are capable, but every new problem is a first for them: a stuck launch, a jump in ACoS, a listing that stops converting.",
            body: "Trial and error costs you ad spend and lost rank, and the same mistakes can repeat for months."
          },
          good: {
            label: "How we fix it",
            lead: "Answers from specialists who see these problems every week.",
            body: "Our consultants run Amazon accounts every day, so they can tell your team what works, what to skip and what to do first."
          },
          card: {
            label: "From question to plan",
            tag: "Consulting session",
            blocks: [
              {
                kind: "table2",
                head: [
                  "Your question",
                  "What you leave with"
                ],
                rows: [
                  {
                    n: "Why did ACoS jump?",
                    a: "The cause and the fix, in order",
                    top: false
                  },
                  {
                    n: "How much should we spend?",
                    a: "Budget and ACoS target per product",
                    top: false
                  },
                  {
                    n: "Which products to launch first?",
                    a: "Launch list, stock and 90-day plan",
                    top: false
                  },
                  {
                    n: "Why is conversion low?",
                    a: "What to test, starting with images",
                    top: false
                  },
                  {
                    n: "What should we track?",
                    a: "The few numbers that matter weekly",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Examples of questions brands bring. Your session follows your account."
              }
            ],
            foot: {
              bold: "Every answer comes with a next step.",
              text: [
                {
                  t: "a",
                  label: "Read our Amazon advertising strategy guide",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Budgets and targets set by guesswork",
          bad: {
            label: "What holds brands back",
            lead: "Ad budgets are copied from last year, ACoS targets are the same for every product and nobody is sure what a good result looks like.",
            body: "Without targets per product, the account either overspends on products that cannot afford it or holds back the ones that could grow."
          },
          good: {
            label: "How we fix it",
            lead: "Targets built from your margins.",
            body: "We work out what each product can afford to spend, set ACoS or TACoS targets per product and size the budget from there."
          },
          card: {
            label: "Two ways to set an Amazon ad budget",
            tag: "Budget and targets",
            blocks: [
              {
                kind: "ex",
                items: [
                  {
                    tone: "bad",
                    title: "Set by guess",
                    lines: [
                      "Last year's budget copied",
                      "One ACoS target for all products",
                      "Cut when sales look slow"
                    ],
                    result: "Spend without a reason"
                  },
                  {
                    tone: "ok",
                    title: "Set from margins",
                    lines: [
                      "Break-even ACoS per product",
                      "Target per product and goal",
                      "Budget sized to stock and season"
                    ],
                    result: "Spend each product can afford"
                  }
                ]
              },
              {
                kind: "note",
                text: "The same method we use in the accounts we manage."
              }
            ],
            foot: {
              bold: "A budget set from each product's margin.",
              text: [
                "Where the budget should go. ",
                {
                  t: "a",
                  label: "Amazon PPC budget allocation",
                  to: "#"
                }
              ]
            }
          }
        },
        {
          title: "Advice that never turns into action",
          bad: {
            label: "What holds brands back",
            lead: "A call full of ideas, a long audit PDF, and two weeks later nothing in the account has changed.",
            body: "Advice without an order of work, owners and a way to check the result rarely survives a busy month."
          },
          good: {
            label: "How we fix it",
            lead: "A written plan and follow-up sessions.",
            body: "Every session ends with a plan in order of impact. In the next session we look at what changed in the numbers and adjust it."
          },
          card: {
            label: "The written plan",
            tag: "Follow-up",
            blocks: [
              {
                kind: "table2",
                head: [
                  "After each session",
                  "What your team gets"
                ],
                rows: [
                  {
                    n: "Plan in order of impact",
                    a: "What to do first, second, third",
                    top: false
                  },
                  {
                    n: "Owner per task",
                    a: "Who on your team does what",
                    top: false
                  },
                  {
                    n: "Numbers to watch",
                    a: "How you will know it worked",
                    top: false
                  },
                  {
                    n: "Next session",
                    a: "Results reviewed, plan adjusted",
                    top: false
                  },
                  {
                    n: "Questions between sessions",
                    a: "Answered by the same specialist",
                    top: false
                  }
                ]
              },
              {
                kind: "note",
                text: "Written down, so your team can follow it in a busy month."
              }
            ],
            foot: {
              bold: "Advice that turns into changes in your account.",
              text: [
                "What to report on. ",
                {
                  t: "a",
                  label: "Amazon PPC reporting",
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
        "Consulting from the team that runs 50+ Amazon accounts every day"
      ],
      text: "The advice your team gets comes from specialists who manage Amazon accounts every day.",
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
      title: "How our Amazon consulting works",
      text: "We learn your goals, review your account, work through your questions with your team and leave a written plan.",
      setupTag: "First: questions and account review",
      setup: [
        {
          n: "1",
          title: "Your questions",
          text: "You tell us what your team is stuck on and what you want to reach, from a launch date to a profit goal.",
          incLabel: "What’s included:",
          bullets: [
            "Goals and deadlines",
            "Open questions",
            "Who is on your team"
          ]
        },
        {
          n: "2",
          title: "Account review",
          text: "Before the first session, your specialist reviews your account data, so the answers fit your numbers.",
          incLabel: "What’s included:",
          bullets: [
            "Ads and search terms",
            "Listings and conversion",
            "Stock and pricing"
          ]
        }
      ],
      loopTag: "Then: sessions, plan and follow-up",
      loop: [
        {
          n: "3",
          title: "Working session",
          text: "A working session with your team: answers, examples from similar accounts and the decisions to make.",
          incLabel: "What’s included:",
          bullets: [
            "Answers with reasons",
            "Examples that apply",
            "Decisions agreed"
          ]
        },
        {
          n: "4",
          title: "Written plan",
          text: "Every session ends with a plan in order of impact, with an owner for each step and the numbers to watch.",
          incLabel: "What’s included:",
          bullets: [
            "Order of work",
            "Owner per step",
            "Numbers to watch"
          ]
        },
        {
          n: "5",
          title: "Your team runs it",
          text: "Your team makes the changes. Questions in between go to the same specialist.",
          incLabel: "What’s included:",
          bullets: [
            "Your team in control",
            "Questions answered",
            "No handover needed"
          ]
        },
        {
          n: "6",
          title: "Follow-up session",
          text: "We look at what changed in the numbers and adjust the plan.",
          incLabel: "What’s included:",
          bullets: [
            "Results reviewed",
            "Plan adjusted",
            "Next steps set"
          ]
        }
      ],
      pills: [
        "Account review",
        "Session",
        "Written plan",
        "Follow-up"
      ],
      hub: "Growth Engine"
    },
    {
      type: "founders",
      eyebrow: "Client success stories",
      title: "Hear it from the founders",
      text: "Brand owners on working with our Amazon specialists.",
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
      title: "Why brands choose Olifant Digital for Amazon consulting",
      text: "What you get when we work together.",
      cards: [
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          title: "Answers from practice",
          text: "Our consultants run Amazon accounts every day, so the advice reflects what works now."
        },
        {
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          title: "Built on your numbers",
          text: "Your account data is reviewed before you meet, so the plan fits your margins and stock."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          title: "A written plan for your team",
          text: "Every session ends with a written plan, owners and the numbers to watch."
        },
        {
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          title: "Room to grow",
          text: "If you later want us to run PPC or the whole account, the same team already knows it."
        }
      ],
      compare: {
        title: "How Olifant Digital compares",
        cols: [
          "",
          "Olifant Digital",
          "Freelance consultant",
          "Learning it yourself"
        ],
        rows: [
          {
            label: "Who answers",
            cells: [
              "Specialists who run 50+ Amazon accounts",
              "One person",
              "Videos and forums"
            ]
          },
          {
            label: "Your account",
            cells: [
              "Reviewed before the session",
              "Sometimes",
              "Not at all"
            ]
          },
          {
            label: "Topics",
            cells: [
              "PPC, listings, launches, stock, SEO",
              "Usually one area",
              "Found online"
            ]
          },
          {
            label: "What you get",
            cells: [
              "A written plan in order of impact",
              "Call notes",
              "Generic checklists"
            ]
          },
          {
            label: "Follow-up",
            cells: [
              "Results reviewed, plan adjusted",
              "Depends on the person",
              "None"
            ]
          },
          {
            label: "Questions in between",
            cells: [
              "Same specialist answers",
              "When available",
              "Forums"
            ]
          },
          {
            label: "If you want help running it",
            cells: [
              "Same team can take over PPC or the account",
              "Find someone new",
              "Hire or learn"
            ]
          },
          {
            label: "Where the advice comes from",
            cells: [
              "Daily work in live Amazon accounts",
              "Past experience",
              "Other sellers' stories"
            ]
          }
        ]
      }
    },
    {
      type: "cta",
      title: "How your Amazon consulting starts",
      text: "Tell us what your team is stuck on. Before you book a session, you see what we would look at first in your account.",
      steps: [
        {
          n: "1",
          title: "Tell us your questions",
          text: "Share your brand, your goals and the questions your team needs answered."
        },
        {
          n: "2",
          title: "Get your marketing plan",
          text: "You get what we would look at first and the ways we can work together, consulting included."
        },
        {
          n: "3",
          title: "Meet your consultant",
          text: "Meet the specialist who would lead your sessions, then agree the first topics."
        }
      ],
      guarantee: "Book as many sessions as your team needs."
    },
    {
      type: "related",
      eyebrow: "Related services",
      title: "When you want us to run it for you",
      cards: [
        {
          to: "/amazon-services/account-management",
          title: "Amazon Account Management",
          text: "Your whole Amazon account, managed by a dedicated team around your revenue and profit goals.",
          more: "Learn more"
        },
        {
          to: "/amazon-advertising/ppc",
          title: "Amazon PPC Management",
          text: "Your Sponsored Ads, managed daily by a PPC specialist against targets set per product.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/account-audit",
          title: "Amazon Account Audit",
          text: "A free review of where your account loses profit, before any session.",
          more: "Learn more"
        },
        {
          to: "/amazon-services/product-launch",
          title: "Amazon Product Launch",
          text: "A launch plan for rank, reviews and sales, run by our team.",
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
          q: "What is Amazon consulting?",
          a: "Our Amazon specialists work with your team on the questions you bring: PPC, ad budgets, launches, listings, inventory, pricing and strategy. They review your account, answer your questions and leave a written plan. Your team makes the changes."
        },
        {
          q: "Who is Amazon consulting for?",
          a: "Brands with their own team that want expert guidance, and brands preparing to launch on Amazon. For brands selling under $20,000 a month on Amazon, consulting is the best place to start."
        },
        {
          q: "Do you offer Amazon PPC and Amazon SEO consulting?",
          a: "Yes. PPC structure, bids, budgets and search terms, and keyword research, indexing and organic rank are among the most common topics in our sessions."
        },
        {
          q: "How many sessions do I need?",
          a: "As many as your brand needs. Some brands book a few sessions around a launch or a problem, others keep regular sessions to review results and adjust the plan."
        },
        {
          q: "Do you need access to my Amazon account?",
          a: "It helps. With access to Seller Central and your ad account, your specialist reviews your data before the session, so the answers fit your numbers instead of averages."
        },
        {
          q: "Will you make the changes in my account?",
          a: "In consulting, your team makes the changes and we guide them. If you would rather have us run it, Amazon PPC management or full account management are the next step."
        },
        {
          q: "Can you help us plan an Amazon launch?",
          a: "Yes. We help you choose how many products to start with, how much stock to send, which keywords to target and what the first 90 days of ads should cost."
        },
        {
          q: "Can consulting turn into full management later?",
          a: "Yes. Many brands start with consulting. If you later want us to run PPC or the whole account, the same team already knows your brand and numbers."
        },
        {
          q: "How do I get started?",
          a: "Answer a few questions for your free marketing plan. It shows what we would look at first in your account and the ways we can work together, consulting included."
        }
      ],
      side: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        title: "Need answers for your Amazon team?",
        text: "Work with specialists who run Amazon accounts every day and leave your team with a plan it can run.",
        button: {
          label: "Get your free marketing plan",
          to: "/resources/free-marketing-plan"
        }
      }
    },
    {
      type: "final",
      titleLines: [
        "Give your Amazon team a clear plan"
      ],
      text: "Answer a few questions and get your free marketing plan.",
      button: {
        label: "Get your free marketing plan",
        to: "/resources/free-marketing-plan"
      }
    }
  ]
};

const AmazonConsulting = () => (
  <AmazonPage data={AMAZON_CONSULTING_DATA} pageClass="az-consulting" />
);

export default AmazonConsulting;