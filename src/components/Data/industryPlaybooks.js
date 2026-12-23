export const INDUSTRY_PLAYBOOKS = {
  supplements: {
    // Section 1 :- Hero 
    slug: 'supplements',
    categoryName: 'Supplements & Health',
    hero: {
      title: 'Amazon Agency for Supplement and Health Brands',
      subtitle:
        'Olifant Digital runs Amazon for supplement and health brands: strategy, PPC, listings, Subscribe & Save, stock and account health. Claims stay within Amazon’s rules, and every plan is built on margin and subscribers, worth about 4x a one-time buyer.',
      ctaTo: '/resources/free-marketing-plan?industry=supplements',
      guaranteeText:
        'If performance does not improve in 60 days, we refund our management fees',
    },
    // Section 2 :-  Operations
operations: {
      barTitle: 'Your supplement account, run day to day',
      marketplace: 'amazon.com',
      leftLabel: 'What we run for your supplement brand',
      capabilities: [
        { id: 'ppc', title: 'PPC', description: 'High-CPC keywords run daily' },
        { id: 'listings', title: 'Listings', description: "Claims within Amazon's rules" },
        { id: 'compliance', title: 'Compliance', description: 'Requests tracked' },
        { id: 'subscribe-save', title: 'Subscribe & Save', description: 'Repeat orders planned' },
        { id: 'stock', title: 'Stock', description: 'Shelf life planned' },
        { id: 'reporting', title: 'Reporting', description: 'TACoS per ASIN' },
      ],
      footprintLabel: 'Our footprint',
      footprintSubtext: 'Supplement and health brands we run on Amazon',
      footprintTags: [
        'Joint health',
        'Digestion',
        'Protein',
        'Sleep',
        'Daily wellness',
      ],
      brandsLabel: 'Brands include',
      brands: [
        { id: 'eleva', name: 'Eleva Nutrition' },
        { id: 'hakalife', name: 'HakaLife' },
        { id: 'king-protein', name: 'KING Protein' },
      ],
      resultsLinkText: 'See their results',
      resultsLinkTo: '#brands',
      rightCard: {
        dateLabel: 'Eleva Nutrition, June to September 2026',
        statValue: '48%',
        statCaption:
          'ACoS, down from 89% when we took over, with Amazon revenue up 20% year over year',
        listingsTitle: 'Live listings of brands we manage',
        listings: [
          {
            id: 'eleva-bergamot',
            name: 'Eleva Nutrition',
            title:
              'Citrus Bergamot Extract 1000mg, 25:1, 50% Polyphenols, 180 Capsules',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f74ac0557aac61a318_cs-c049f2d74e8f.webp',
            imgAlt: 'Eleva Nutrition listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B094DVDWW2',
          },
          {
            id: 'hakalife-glx3',
            name: 'HakaLife',
            title:
              'GLX3 Green Lipped Mussel Oil Capsules for Joint and Muscle Support',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b01ed0951c692cbe6af4a4c_cs-c2e4b589bfca.webp',
            imgAlt: 'HakaLife listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B06ZYHZNHR',
          },
          {
            id: 'king-protein-whey',
            name: 'KING Protein',
            title:
              'Whey Isolate Protein Powder, Unflavored, 30 Servings',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b01ed088c9b17d6e49b9bf1_cs-f8419ffc19f5.webp',
            imgAlt: 'KING Protein listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B0CJ2KX7DL',
          },
        ],
      },
    },

    // Section 3 :- Key Facts   
    keyFacts: {
      heading: 'Key facts for supplement and health brands',
      updatedLabel: 'Updated November 2026',
      reviewerName: 'Alex Stoykov',
      reviewerTitle: 'CEO of Olifant Digital',
      // Update this route if your Alex Stoykov / team / about route uses a different path:
      reviewerTo: '/about/alex-stoykov',
      stats: [
        {
          id: 'median-acos',
          value: '33.5%',
          descriptionParts: [
            'median ACoS on supplement accounts (all our accounts: 34.8%)',
          ],
        },
        {
          id: 'median-cpc',
          value: '$2.33',
          descriptionParts: [
            'median cost per click on supplement accounts (all our accounts: $1.80)',
          ],
        },
        {
          id: 'ad-conversion',
          value: '12.0%',
          descriptionParts: [
            'of supplement ad clicks turned into orders, median (all our accounts: 8.2%)',
          ],
        },
        {
          id: 'eleva-case',
          value: '89% to 48%',
          descriptionParts: [
            'ACoS for ',
            {
              label: 'Eleva Nutrition',
              to: '/case-studies/eleva-nutrition-amazon',
            },
            ' since June 2026, with Amazon revenue up 20% in August and September',
          ],
        },
        {
          id: 'experience',
          value: '7+ years',
          descriptionParts: [
            'of Amazon experience for each specialist on supplement accounts, at an Amazon Ads Partner with 50+ accounts',
          ],
        },
      ],
      sourceText:
        'Source: the supplement accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies.',
    },
    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: 'SELLING SUPPLEMENTS ON AMAZON',
      heading: 'What is different about selling supplements on Amazon',
      subtext:
        'Supplements are one of the strictest categories on Amazon. Testing, claims and shelf life each have their own rules, and one missed request can take a best seller offline. We plan each one before ads scale.',
      cards: [
        {
          id: 'testing-documents',
          badge: 'TIC',
          title: 'Testing and documents',
          points: [
            'Amazon requires supplements to be verified through an approved testing, inspection and certification (TIC) company',
            'Certificates of analysis go to Amazon directly from the TIC',
            'We watch for compliance requests and their deadlines with your account health',
          ],
        },
        {
          id: 'listing-claims',
          badge: 'CLM',
          title: 'Listing claims',
          points: [
            'No disease claims and no "FDA approved" in titles, bullets or images',
            'Benefits written as structure and function claims, with the FDA disclaimer',
            'A Supplement Facts panel image on every listing',
          ],
        },
        {
          id: 'shelf-life-fba',
          badge: 'EXP',
          title: 'Shelf life and FBA',
          points: [
            'At check-in, FBA needs enough shelf life to finish the product plus 90 days',
            "Amazon's example: a 240-serving bottle needs 330 days left",
            'Production and shipment dates planned with the restock plan',
          ],
        },
        {
          id: 'repeat-orders',
          badge: 'S&S',
          title: 'Repeat orders',
          points: [
            'Subscribe & Save on products taken every day',
            'Bundles and multi-packs that lift order value',
            'Retargeting for shoppers who viewed and did not buy',
          ],
        },
        {
          id: 'search-ads',
          badge: 'KW',
          title: 'Search and ads',
          points: [
            'Clicks cost more than in any other category we manage',
            'Ingredient and benefit keywords researched per product',
            'Products judged on TACoS and total profit',
          ],
        },
      ],
      ctaCard: {
        badge: 'PLAN',
        title: 'Want a free marketing plan?',
        description:
          'Send us your products. We review your listings, ads, claims and stock, and show you how we would grow revenue and profit.',
        linkText: 'Get your free marketing plan',
        linkTo: '/resources/free-marketing-plan?industry=supplements',
      },
      bottomNote:
        'Rules on this page follow Amazon and FDA guidelines. Our compliance team checks every listing and claim against them before it goes live.',
    },
    // Section 5 :- Supplement Data
    supplementData: {
      eyebrow: 'OUR SUPPLEMENT DATA',
      heading: 'What our supplement accounts on Amazon show',
      subtext:
        'Median results per account from the Amazon.com accounts we manage, September 2026. Supplement clicks cost more than in any other category we run, and they convert better than most.',
      tableHeaders: {
        category: 'CATEGORY',
        acos: 'MEDIAN ACOS',
        conversion: 'MEDIAN AD CONVERSION',
      },
      rows: [
        {
          id: 'supplements-row',
          category: 'Supplement and health brands',
          acosValue: '33.5%',
          acosBarPercent: 68,
          conversionValue: '12.0%',
          conversionBarPercent: 48,
          highlighted: false,
        },
        {
          id: 'all-accounts-row',
          category: 'All categories we manage',
          acosValue: '34.8%',
          acosBarPercent: 72,
          conversionValue: '8.2%',
          conversionBarPercent: 32,
          highlighted: false,
        },
      ],
      footnote: 'Conversion is orders per ad click, on Amazon’s 7-day window.',
      fourThingsHeading: 'Four things we see in supplement accounts',
      cards: [
        {
          id: 'clicks',
          tag: 'CLICKS',
          title: 'Supplement clicks cost the most.',
          description:
            'A median CPC of $2.33 on our supplement accounts, against $1.80 across all the categories we manage. Every wasted click costs more here.',
        },
        {
          id: 'conversion',
          tag: 'CONVERSION',
          title: 'Conversion is well above average.',
          description:
            '12.0% of supplement ad clicks became orders, against 8.2% across all our accounts. A strong listing does more of the work than in most categories.',
        },
        {
          id: 'order-value',
          tag: 'ORDER VALUE',
          title: 'Orders are bigger than average.',
          description:
            'A median order of $56.60 against $45.52. A higher CPC still pays back when the listing converts and the basket is bigger.',
        },
        {
          id: 'repeat-orders',
          tag: 'REPEAT ORDERS',
          title: 'Profit comes from repeat orders.',
          description:
            'Supplements are bought every month, so we judge a product on TACoS over its first quarter, counting Subscribe & Save and repeat buyers.',
        },
      ],
      fourThingsNote:
        'Supplement ACoS looks high next to other categories. The profit comes from margin and the second order.',
    },
    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: 'SUPPLEMENT RESULTS',
      heading: 'Supplement brands we run on Amazon',
      subtext:
        'A clean supplement brand whose ads cost more than they brought in, and a premium joint supplement losing ground to cheaper products.',
      featuredCards: [
        {
          id: 'eleva-nutrition-result',
          name: 'Eleva Nutrition',
          subtitle: 'Clean supplements · made in the USA',
          marketplace: 'US',
          statValue: '89% to 48%',
          statLabel:
            'ACoS since June 2026, with Amazon revenue up 20% in August and September',
          description:
            'Zero-sale search terms cut every week, budget moved to the products and placements that convert, and listings rebuilt. Ad conversion went from 6.8% to 12.9%.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/eleva-nutrition-amazon',
          amazonLabel: 'View on Amazon',
          // Add Eleva Nutrition Amazon store/product URL here:
          amazonUrl: 'https://www.amazon.com/dp/B09G352VH1',
          images: [
            // Add Eleva Nutrition image 1 URL here:
            { id: 'eleva-1', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f84333bd10e534deb6_cs-115275b86aa2.webp', alt: 'Eleva Nutrition 20:1 supplement bottle' },
            // Add Eleva Nutrition image 2 URL here:
            { id: 'eleva-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f33bb02ef3c5954562_cs-f1a106043b8d.webp', alt: 'Eleva Nutrition 1000mg supplement bottle' },
            // Add Eleva Nutrition image 3 URL here:
            { id: 'eleva-3', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0028f100f34b692b94c299_cs-53f141a095b5.webp', alt: 'Eleva Nutrition blue supplement bottle' },
          ],
        },
        {
          id: 'hakalife-result',
          name: 'HakaLife',
          subtitle: 'Joint health · green-lipped mussel oil',
          marketplace: 'US',
          statValue: '$75,216',
          statLabel: 'more monthly Amazon revenue',
          description:
            'A premium supplement losing to cheaper options. Listings rewritten to show why GLX3 is worth more, PPC rebuilt around that value, then Subscribe & Save and retargeting.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/hakalife',
          amazonLabel: 'View on Amazon',
          // Add HakaLife Amazon store/product URL here:
          amazonUrl: 'https://www.amazon.com/stores/GLX3-GREENLIPPEDMUSSELOIL-HAKALIFENUTRITION/page/4523E9CB-8CAA-4E18-A31F-606D3665E2FA',
          images: [
            // Add HakaLife image 1 URL here:
            { id: 'hakalife-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a462edc42af0ab4287fb2b3_Hakalife%20main%20img-p-800.webp', alt: 'HakaLife supplement bottle flatlay' },
            // Add HakaLife image 2 URL here:
            { id: 'hakalife-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353b109229c01aa1264bf_cs-a164a233c289.webp', alt: 'HakaLife GLX3 supplement bottle' },
          ],
        },
      ],
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'launch-stat',
          variant: 'light',
          eyebrow: 'LAUNCH RESULT',
          statValue: '$30K',
          description:
            'a month within 60 days for KING Protein, an international brand entering Amazon US',
        },
        {
          id: 'product-launch-cta',
          variant: 'dark',
          title: 'Launching a new supplement on Amazon?',
          linkText: 'See Product Launch',
          linkTo: '/services/amazon-product-launch',
        },
      ],
      footnote:
        "Product photos from each brand's live Amazon listings. Other images and figures from each brand's published case study.",
    },
    // Section 7 :- Approach
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Four reasons supplement brands stop growing on Amazon',
      subtext: 'The four issues we fix most often, and how we fix them.',
      items: [
        {
          id: 'listing-claims',
          title: 'Claims that get the listing taken down',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A listing goes live with strong benefit claims. Weeks later Amazon suppresses it, and the ads stop with it.',
            body: 'Amazon\'s supplement policy bans disease claims and "FDA approved", and checks titles, bullets and images. One word can take a best seller offline.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: "We write benefit claims that stay within Amazon's rules.",
            body: 'Benefit-led titles, bullets and A+ written as structure and function claims, with the Supplement Facts panel in place, and every listing reviewed before it goes live.',
          },
          card: {
            cardTitle: 'Claim check, line by line',
            badge: 'LISTING COMPLIANCE',
            leftColHeader: 'INSTEAD OF',
            rightColHeader: 'WE WRITE',
            rows: [
              { left: 'Cures joint pain', right: 'Supports joint comfort*' },
              { left: 'Treats insomnia', right: 'Supports restful sleep*' },
              { left: 'Prevents colds', right: 'Supports immune health*' },
              { left: 'Burns fat fast', right: 'Supports healthy metabolism*' },
              { left: 'FDA approved formula', right: 'Third-party tested' },
            ],
            note: '*Structure and function claims carry the FDA disclaimer. Your regulatory advisor signs off the final wording.',
            footer: {
              title: 'Claims that sell and stay live.',
              subtitle: 'Written by our listing team.',
              linkText: 'See Listing Optimization',
              linkTo: '/services/amazon-listing-optimization',
            },
          },
        },
        {
          id: 'search-prices',
          title: 'Top of search prices for clicks that do not buy',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The brand bids on the big generic keywords, like magnesium or protein powder. Spend climbs and ACoS passes 80%.',
            body: 'Supplement clicks are the most expensive in our data, and the biggest brands own the head terms. Broad bids spend money on shoppers who only browse.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We fund the keywords that convert and the ones that build organic rank.',
            body: 'Ingredient and benefit long-tail terms, zero-sale search terms cut every week, and budget moved to the products that sell at a profit. We track which keywords each product ranks for. When we can rank for a strong keyword, we keep it live even at a higher ACoS, because the organic sales it brings pay for it. Eleva ACoS fell from 89% to 48%.',
          },
          card: {
            cardTitle: 'Where the ad money went',
            badge: 'Eleva Nutrition',
            leftColHeader: 'METRIC',
            rightColHeader: 'JUNE 2026 TO NOW',
            rows: [
              { left: 'ACoS', right: '89% to 48%' },
              { left: 'ROAS', right: '1.12x to 2.06x' },
              { left: 'Ad conversion', right: '6.8% to 12.9%' },
              {
                left: 'Spend on zero-sale terms',
                right: '43% in one week, now cut weekly',
              },
              {
                left: 'Amazon revenue',
                right: '+20% in August and September',
              },
            ],
            note: 'From the Eleva Nutrition case study. Revenue compared with the same months of 2025.',
            footer: {
              title: 'Ad spend judged on profit per product.',
              subtitle: 'Clean supplements, made in the USA.',
              linkText: 'Read the case study',
              linkTo: '/case-studies/eleva-nutrition-amazon',
            },
          },
        },
        {
          id: 'repeat-orders',
          title: 'Selling one bottle instead of the next twelve',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Ads bring first orders, but few buyers come back, and every sale costs a new click.',
            body: 'Supplements are bought every month. Without Subscribe & Save, bundles and follow-up, profit depends on paid traffic forever.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We plan the repeat order from day one.',
            body: 'Subscribe & Save on daily-use products, bundles that lift order value and retargeting for shoppers who did not buy, with stock planned so subscribers never hit out of stock.',
          },
          card: {
            cardTitle: 'After the first order',
            badge: 'THE REPEAT-ORDER PLAN',
            leftColHeader: 'LEVER',
            rightColHeader: 'WHAT WE SET UP',
            rows: [
              {
                left: 'Subscribe & Save',
                right: 'On products taken every day',
              },
              {
                left: 'Bundles',
                right: 'Multi-packs that lift order value',
              },
              {
                left: 'Retargeting',
                right: 'Shoppers who viewed and did not buy',
              },
              {
                left: 'Stock',
                right: 'Shelf life plus 90 days planned',
              },
              { left: 'Reviews', right: 'Vine for new products' },
            ],
            note: 'Set up per product once the listing and ads are in order.',
            footer: {
              title: 'Repeat orders planned per product.',
              subtitle: 'Shelf life planned with your restock plan.',
              linkText: 'See Inventory Management',
              linkTo: '/services/amazon-inventory-management',
            },
          },
        },
        {
          id: 'pausing-keywords',
          title: 'Pausing keywords that build rank',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A supplement keyword runs above target ACoS and gets paused. The product drops on that search, and organic orders drop with it.',
            body: 'Supplement clicks cost the most of any category we run, so PPC on its own is rarely very profitable. Ads move a product up for the searches that sell.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We weigh every keyword on profit and organic rank.',
            body: 'Each keyword is judged on the revenue and profit it brings, and rank is tracked per product on its main searches. Keywords that grow organic rank stay live at a higher ACoS, spend is judged on TACoS, and the same terms go into titles, bullets and A+.',
          },
          card: {
            cardTitle: 'Each keyword, judged in the round',
            badge: 'KEEP, LOWER OR PAUSE?',
            leftColHeader: 'SIGNAL',
            rightColHeader: 'WHAT WE CHECK',
            rows: [
              { left: 'Ad ACoS', right: 'Above or below target' },
              { left: 'Organic rank', right: 'Moving up, flat or falling' },
              { left: 'Organic sales', right: 'Orders that come without a click' },
              { left: 'TACoS', right: 'Ad spend against all sales' },
              { left: 'Decision', right: 'Keep, lower the bid or pause' },
            ],
            note: 'Checked every week with rank tracking.',
            footer: {
              title: 'Organic sales on the main searches protect your margin.',
              subtitle: 'Organic rank built on the same keywords as your ads.',
              linkText: 'See Amazon SEO',
              linkTo: '/services/amazon-seo',
            },
          },
        },
      ],
    },
    // Section 8 :- Team Proof
    teamProof: {
      heading:
        'Your supplement brand, run by a team that works in the category every day',
      subtext:
        'We run Amazon for joint health, digestion, protein, sleep and daily wellness brands. Among them: Eleva Nutrition, HakaLife and KING Protein.',
      stats: [
        {
          id: 'client-revenue',
          value: '$100M+',
          label: 'Annual client revenue we manage',
        },
        {
          id: 'accounts-managed',
          value: '50+',
          label: 'Amazon accounts managed',
        },
        {
          id: 'years-experience',
          value: '7+',
          label: 'Years on Amazon, every specialist',
        },
        {
          id: 'client-retention',
          value: '98%',
          label: 'Client retention rate',
        },
      ],
    },
    // Section 9 :- Process
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Your first 90 days with our Amazon team',
      subtext:
        'Compliance first, then listings and ads, then the repeat orders. Budgets rise only when TACoS holds.',
      setupTag: 'FIRST: AUDIT AND SETUP',
      setupSteps: [
        {
          number: '1',
          title: 'Full account audit',
          description:
            'PPC, ACoS, TACoS, profit, stock, listings, claims and open compliance requests reviewed.',
          includedLabel: "What's included:",
          bullets: [
            'PPC and profit',
            'Claim and policy check',
            'Margin after fees',
          ],
        },
        {
          number: '2',
          title: 'Fix compliance first',
          description:
            'Listings at risk of suppression are rewritten, and the documents Amazon asks for are prepared with you before spend goes up.',
          includedLabel: "What's included:",
          bullets: [
            'Claim rewrites',
            'Supplement Facts images',
            'Open requests answered',
          ],
        },
      ],
      loopTag: 'THEN: LISTINGS, ADS, LAUNCH AND SCALE',
      loopSteps: [
        {
          number: '3',
          title: 'Rebuild the listings',
          description:
            'Titles, bullets, images and A+ built around ingredients, benefits and proof, from keyword research per product.',
          includedLabel: "What's included:",
          bullets: [
            'Ingredient and benefit keywords',
            'A+ and images',
            'Amazon experiments',
          ],
        },
        {
          number: '4',
          title: 'Rebuild PPC on profit and organic rank',
          description:
            'Campaigns built around the terms that convert and the terms that grow organic rank, zero-sale terms cut weekly, and budget moved to the products that sell at a profit.',
          includedLabel: "What's included:",
          bullets: [
            'Search term cleanup',
            'Organic rank tracking',
            'Budget per product',
          ],
        },
        {
          number: '5',
          title: 'Build repeat revenue',
          description:
            'Subscribe & Save, bundles and retargeting for shoppers who viewed and did not buy.',
          includedLabel: "What's included:",
          bullets: ['Subscribe & Save', 'Bundles', 'Retargeting'],
        },
        {
          number: '6',
          title: 'Scale',
          description:
            'With TACoS on target, budgets grow, new formulas launch and stock is planned around shelf life.',
          includedLabel: "What's included:",
          bullets: [
            'TACoS per ASIN',
            'New product launches',
            'Shelf-life stock plan',
          ],
        },
      ],
      loopConnectors: {
        top: 'Daily PPC',
        right: 'Organic rank',
        bottom: 'Launch',
        left: 'Weekly profit review',
      },
      growthEngine: {
        title: 'Growth Engine',
        subtitle:
          'Bids, budgets and search terms worked every day for maximum profit',
      },
      dailyPpc: {
        eyebrow: 'DAILY PPC',
        heading: 'How our PPC grows your revenue and profit',
        pillars: [
          {
            number: '1',
            title: 'Goals by product',
            description:
              'We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit.',
          },
          {
            number: '2',
            title: 'Ads that build organic rank',
            description:
              'Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales.',
          },
          {
            number: '3',
            title: 'Worked every day',
            description:
              'A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week.',
          },
          {
            number: '4',
            title: 'Scale profitable products',
            description:
              'Budget moves to the products and keywords with room to grow, and new products launch with ads ready.',
          },
        ],
      },
    },

    // Section 10 :- OLIFANT AI
    olifantAi: {
      lineSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg',
      eyebrow: 'OLIFANT AI',
      heading:
        'Every bid and budget change is backed by data and made by a specialist',
      subtext:
        'Olifant AI compares every costly supplement keyword with its orders each day. Our specialists then set the bids and budgets.',
      topLayer: {
        label: 'Tech',
        description: 'Daily keyword and order data',
        imageSrc:
          'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
        imageAlt: 'Olifant AI block showcase',
      },
      middleLayer: {
        calloutText: 'You are here!',
        arrowSrc:
          'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg',
        imageSrc:
          'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
        imageAlt: 'Client position in Olifant AI process',
      },
      bottomLayer: {
        label: 'Talent',
        description: 'Specialists act the same day',
        imageSrc:
          'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
        imageAlt: 'Olifant team bridging between client and tech',
      },
      mobileRows: [
        {
          id: 'mobile-tech',
          title: 'Tech',
          subtitle: 'Daily keyword and order data',
          imageSrc:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
          imageAlt: 'Olifant AI block showcase',
          highlighted: false,
        },
        {
          id: 'mobile-you',
          title: 'You are here',
          subtitle: 'Your brand, your goals and your data',
          imageSrc:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
          imageAlt: 'Client position in Olifant AI process',
          highlighted: true,
        },
        {
          id: 'mobile-talent',
          title: 'Talent',
          subtitle: 'Specialists act the same day',
          imageSrc:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
          imageAlt: 'Olifant team bridging between client and tech',
          highlighted: false,
        },
      ],
    },

    // Section 11 :- Founders
    founders: {
      eyebrow: 'IN THEIR WORDS',
      heading: 'Hear it from the founders',
      subtext:
        'Owners of supplement brands on working with the team that runs their Amazon accounts.',
      items: [
        {
          id: 'josue-vazquez',
          quote:
            'What has impressed me is their results and communication. Both have significantly exceeded my expectations.',
          name: 'Josue Vazquez',
          role: 'CEO at Eleva Nutrition',
          avatar:
            'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add324cec8be73932175866_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition.webp',
          linkText: 'Read the case study',
          linkTo: '/case-studies/eleva-nutrition-amazon',
        },
        {
          id: 'andrew-casey',
          quote:
            'I keep seeing our sales go up every day! We can’t wait to break our monthly record! Our sales are improving with a better ROI. Keep up the great work!',
          name: 'Andrew Casey',
          role: 'Co-Founder & CEO at HakaLife',
          avatar:
            'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a0209e3b35cecbdb6ad369a_andrew_casey_hakalife__3x.webp',
          linkText: 'Read the case study',
          linkTo: '/case-studies/hakalife',
        },
      ],
    },

    // Section 12 :- Team
    team: {
      eyebrow: 'YOUR TEAM',
      heading: 'Meet our Amazon team',
      subtext:
        'A full Amazon team on your supplement brand, from ads and listings to design, video and compliance, led by specialists with 7+ years on Amazon.',
      members: [
        {
          id: 'account-manager',
          title: 'Account manager',
          description:
            'Owns your plan, reports TACoS per ASIN every month and keeps compliance requests, stock and promotions moving.',
          image:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Account manager illustration',
          flip: false,
        },
        {
          id: 'ppc-specialists',
          title: 'PPC specialists',
          description:
            'Run ingredient and benefit keywords every day and cut high-CPC terms that do not convert.',
          image:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp',
          imageAlt: 'PPC specialists illustration',
          flip: false,
        },
        {
          id: 'listing-specialists',
          title: 'Listing specialists',
          description:
            "Write titles, bullets and backend terms with claims that stay within Amazon's supplement rules.",
          image:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp',
          imageAlt: 'Listing specialists illustration',
          flip: false,
        },
        {
          id: 'designers',
          title: 'Designers',
          description:
            'Build the Supplement Facts image, infographics, A+ and Brand Store pages.',
          image:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp',
          imageAlt: 'Designers illustration',
          flip: false,
        },
        {
          id: 'video-editors',
          title: 'Video editors',
          description:
            'Edit product and creator videos that show how and when to take it.',
          image:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp',
          imageAlt: 'Video editors illustration',
          flip: false,
        },
        {
          id: 'catalog-account-health',
          title: 'Catalog and account health',
          description:
            'Handle compliance requests, test documents, variations and stock against shelf life.',
          image:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Catalog and account health illustration',
          flip: true,
        },
      ],
    },

    // Section 13:- Why US 
    whyUs: {
      eyebrow: 'WHY US',
      heading: 'Why work with Olifant Digital',
      subtext: 'What you get when we work together.',
      pillars: [
        {
          id: 'supplement-results',
          title: 'Supplement results',
          description:
            "Eleva's ACoS fell from 89% to 48% and HakaLife added $75,216 in monthly Amazon revenue.",
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg',
          iconAlt: 'Supplement results icon',
        },
        {
          id: 'claims-stay-live',
          title: 'Claims that stay live',
          description:
            "Titles, bullets and A+ written within Amazon's supplement policy and the FDA's claim rules.",
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: 'Claims compliance icon',
        },
        {
          id: 'profitable-growth',
          title: 'Profitable growth',
          description:
            'Every product judged on TACoS and margin, so each new sale adds profit.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg',
          iconAlt: 'Profitable growth icon',
        },
        {
          id: 'repeat-revenue',
          title: 'Repeat revenue planned',
          description:
            'Subscribe & Save, bundles and retargeting set up for products shoppers buy every month.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg',
          iconAlt: 'Repeat revenue icon',
        },
      ],
      comparison: {
        heading: 'How Olifant Digital compares',
        caption:
          'Olifant Digital vs a general Amazon agency vs doing it yourself',
        swipeHint: 'Swipe to compare →',
        columns: [
          { key: 'olifant', label: 'Olifant Digital', highlight: true },
          { key: 'agency', label: 'A general Amazon agency', highlight: false },
          { key: 'diy', label: 'Doing it yourself', highlight: false },
        ],
        rows: [
          {
            id: 'category-experience',
            feature: 'Category experience',
            values: {
              olifant: 'Supplement and health brands run every day',
              agency: 'Depends on the agency',
              diy: 'Your own brand',
            },
          },
          {
            id: 'listing-claims',
            feature: 'Listing claims',
            values: {
              olifant: 'Written within Amazon and FDA rules',
              agency: 'Depends on the agency',
              diy: 'Fixed after a listing is suppressed',
            },
          },
          {
            id: 'compliance-requests',
            feature: 'Compliance requests',
            values: {
              olifant: 'Watched with your account health',
              agency: 'Often outside scope',
              diy: 'Found when a listing goes down',
            },
          },
          {
            id: 'keywords',
            feature: 'Keywords',
            values: {
              olifant: 'Ingredient and benefit research per product',
              agency: 'Depends on the agency',
              diy: "Amazon's suggestions",
            },
          },
          {
            id: 'ppc',
            feature: 'PPC',
            values: {
              olifant: 'Judged on TACoS and margin',
              agency: 'Often judged on ACoS',
              diy: 'Judged on sales',
            },
          },
          {
            id: 'repeat-orders',
            feature: 'Repeat orders',
            values: {
              olifant: 'Subscribe & Save, bundles, retargeting',
              agency: 'Sometimes',
              diy: 'Added later, if at all',
            },
          },
          {
            id: 'stock',
            feature: 'Stock',
            values: {
              olifant: 'Planned around shelf life',
              agency: 'Depends on the agency',
              diy: 'Reordered when low',
            },
          },
          {
            id: 'who-runs-it',
            feature: 'Who runs it',
            values: {
              olifant: 'Amazon specialists, 7+ years each',
              agency: 'Varies',
              diy: 'Your in-house team',
            },
          },
        ],
      },
    },

    // Section 14 :-  CTA
    cta: {
      heading: 'How working with us starts',
      subtext:
        'You see the listings at risk, the claim fixes and a 90-day plan before signing anything.',
      steps: [
        {
          id: 'step-1',
          number: '1',
          title: 'Send your product list',
          description:
            'Formulas, best sellers, where you sell and your goals. If the margins do not work on Amazon, we say so.',
          badgeImage:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
          badgeAlt: 'step one',
        },
        {
          id: 'step-2',
          number: '2',
          title: 'See the supplement plan',
          description:
            'The audit, the claim and policy check, the ad budget and who would run the account.',
          badgeImage:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
          badgeAlt: 'step two',
        },
        {
          id: 'step-3',
          number: '3',
          title: 'Talk to your specialists',
          description:
            'A call with the people behind the plan, then a start date.',
          badgeImage:
            'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
          badgeAlt: 'step three',
        },
      ],
      guarantee:
        'If performance does not improve in 60 days, we refund our management fees.',
    },

    // Section 15 :- Related
    related: {
      eyebrow: 'RELATED SERVICES',
      servicesHeading: 'Amazon services for supplement brands',
      services: [
        {
          id: 'ppc-management',
          title: 'Amazon PPC Management',
          description:
            'Ads on costly supplement keywords checked against orders every day.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-ppc-management',
        },
        {
          id: 'listing-optimization',
          title: 'Listing Optimization',
          description:
            "Benefit-led copy and images within Amazon's supplement rules.",
          ctaLabel: 'Learn more',
          to: '/services/amazon-listing-optimization',
        },
        {
          id: 'account-health',
          title: 'Amazon Account Health',
          description:
            'Policy warnings, compliance requests and suppressed listings handled before they cost sales.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-account-health',
        },
      ],
      guidesHeading: 'Guides for supplement brands on Amazon',
      guides: [
        {
          id: 'how-to-sell-supplements',
          badge: 'GUIDE',
          title: 'How to sell supplements on Amazon',
          description:
            'Category approval, testing rules, claims to avoid and a PPC plan built for the category.',
          ctaLabel: 'Read the guide',
          to: '/blog/how-to-sell-supplements-on-amazon',
        },
        {
          id: 'subscribe-and-save',
          badge: 'GUIDE',
          title: 'Subscribe & Save for supplement reorders',
          description:
            'Setting the discount on daily-use products and tracking what each subscriber costs in ads.',
          ctaLabel: 'Read the guide',
          to: '/blog/amazon-subscribe-and-save',
        },
        {
          id: 'best-agencies-supplements',
          badge: 'COMPARISON',
          title: 'Best Amazon agencies for supplement brands',
          description:
            'Five agencies compared on compliance, PPC control and pricing.',
          ctaLabel: 'Read the comparison',
          to: '/blog/best-amazon-agencies-for-supplement-brands',
        },
      ],
      otherIndustries: {
        label: 'Other industries we run',
        items: [
          { id: 'baby-kids', label: 'Baby & Kids', to: '/industries/baby-kids' },
          {
            id: 'fashion-accessories',
            label: 'Fashion & Accessories',
            to: '/industries/fashion-accessories',
          },
          {
            id: 'beauty-personal-care',
            label: 'Beauty & Personal Care',
            to: '/industries/beauty-personal-care',
          },
          { id: 'pet', label: 'Pet Products', to: '/industries/pet' },
          {
            id: 'home-kitchen',
            label: 'Home & Kitchen',
            to: '/industries/home-kitchen',
          },
          {
            id: 'food-beverage',
            label: 'Food & Beverage',
            to: '/industries/food-beverage',
          },
          {
            id: 'electronics',
            label: 'Electronics & Tech',
            to: '/industries/electronics',
          },
          {
            id: 'sports-outdoors',
            label: 'Sports & Outdoors',
            to: '/industries/sports-outdoors',
          },
          {
            id: 'all-industries',
            label: 'All industries',
            to: '/industries',
            highlight: true,
          },
        ],
      },
    },
    
    // Section 16 :- FQA
    faq: {
      heading: 'Frequently asked questions',
      subtext:
        "Don’t see your question? We’ll cover it during your free Amazon marketing plan.",
      items: [
        {
          id: 'what-agency-does',
          question: 'What does an Amazon agency for supplement brands do?',
          answer:
            "It runs your Amazon channel with the category's rules in mind: Sponsored Ads, listings and claims, A+ content, Subscribe & Save, stock planned around shelf life and account health. We run all of it, and report TACoS per ASIN monthly.",
        },
        {
          id: 'work-with-supplements-today',
          question: 'Do you work with supplement brands on Amazon today?',
          answer:
            "Yes. We run Amazon for supplement and health brands every day, including Eleva Nutrition and HakaLife. Eleva's ACoS fell from 89% to 48%, and HakaLife added $75,216 in monthly Amazon revenue.",
        },
        {
          id: 'testing-required',
          question: 'What testing does Amazon require for supplements?',
          answer:
            'Amazon requires dietary supplements to be verified through an approved testing, inspection and certification (TIC) company, such as NSF, UL or SGS. The TIC sends the certificates of analysis to Amazon directly. We do not test products; we watch for compliance requests so you can answer them before a listing goes down.',
        },
        {
          id: 'claims-allowed',
          question: 'What claims can I make in a supplement listing on Amazon?',
          answer:
            'Structure and function claims, such as "supports joint comfort", with the FDA disclaimer. Amazon does not allow disease claims, such as cures, treats or prevents a disease, or saying a product is FDA approved, in titles, bullets, descriptions or images.',
        },
        {
          id: 'shelf-life-fba',
          question: 'How much shelf life does FBA need for supplements?',
          answer:
            "At check-in, a product needs enough shelf life to be used up in full plus 90 days. Amazon's own example is a 240-serving bottle, which needs 330 days of shelf life left. We plan production and shipments around that.",
        },
        {
          id: 'ads-so-expensive',
          question: 'Why are supplement ads on Amazon so expensive?',
          answer:
            'In our September 2026 data, supplement clicks cost a median $2.33, the highest of the categories we manage, against $1.80 across all our accounts. They also convert well, 12.0% of clicks against 8.2%, so the answer is fewer, better clicks.',
        },
        {
          id: 'subscribe-and-save',
          question: 'Is Subscribe & Save worth it for supplements?',
          answer:
            'For products taken every day, usually yes. Across the supplement brands we manage, a long-term subscriber was worth 3x to 6x a one-time buyer over two years, about 4x on average. It turns one order into a monthly one, which lowers the ad cost per customer over time. We set it up with stock planned so subscribers do not hit out of stock.',
        },
        {
          id: 'how-long-results',
          question: 'How long until results for a supplement brand on Amazon?',
          answer:
            "For brands already selling, the first changes show in weeks: Eleva's ROAS went from 1.12x to 2.06x within its first months with us. A new supplement needs a month or two of ad data, and organic rank follows over the next quarter.",
        },
        {
          id: 'launch-new-supplement',
          question: 'Can you launch a new supplement on Amazon?',
          answer:
            'Yes. KING Protein, an international brand entering Amazon US, reached $30K a month within 60 days. A launch starts with keyword research, compliant listings, Vine reviews and a launch ad budget agreed up front.',
        },
      ],
      sideCard: {
        avatar:
          'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif',
        name: 'Alex Stoykov',
        role: 'CEO @ Olifant Digital',
        heading: 'Ready to grow your supplement brand on Amazon?',
        description:
          'Work with a team that runs supplement brands on Amazon every day and judges every product on profit.',
        buttonLabel: 'Get your free marketing plan',
        to: '/free-marketing-plan?industry=supplements',
      },
    },
  },
  beautyPersonalCare: {
    // Section 1 :- Hero
    slug: 'beauty-personal-care',
    categoryName: 'Beauty & Personal Care',
    hero: {
      title: 'Amazon Agency for Beauty and Skincare Brands',
      subtitle:
        'Olifant Digital runs Amazon for beauty, skincare and personal care brands: strategy, PPC, listings, A+ content, stock and account health. Every product gets its own goal, based on profit and how often your customers restock.',
      ctaTo: '/resources/free-marketing-plan?industry=beauty-personal-care',
      guaranteeText:
        'If performance does not improve in 60 days, we refund our management fees',
    },

    // Section 2 :- Operations
    operations: {
      barTitle: 'Your beauty account, run day to day',
      marketplace: 'amazon.com',
      leftLabel: 'What we run for your beauty brand',
      capabilities: [
        { id: 'ppc', title: 'PPC', description: 'Bids set for small orders' },
        { id: 'listings', title: 'Listings', description: 'Claims within the rules' },
        { id: 'a-plus-images', title: 'A+ and images', description: 'Tested for click-through' },
        { id: 'variations', title: 'Variations', description: 'Shades and sizes grouped' },
        { id: 'stock', title: 'Stock', description: 'Hazmat and expiry planned' },
        { id: 'reporting', title: 'Reporting', description: 'TACoS per ASIN' },
      ],
      footprintLabel: 'Our footprint',
      footprintSubtext: 'Beauty and personal care brands we run on Amazon',
      footprintTags: ['Skincare', 'Hair care', 'Fragrance', 'Personal care'],
      brandsLabel: 'Brands include',
      brands: [
        { id: 'onsen-secret', name: 'Onsen Secret' },
        { id: 'beauty-by-earth', name: 'Beauty by Earth' },
        { id: 'cocosolis', name: 'COCOSOLIS' },
      ],
      resultsLinkText: 'See their results',
      resultsLinkTo: '#brands',
      rightCard: {
        dateLabel: 'Onsen Secret',
        statValue: '$95,934',
        statCaption:
          'more monthly Amazon revenue, with Amazon profit up 3x across four regions',
        listingsTitle: 'Live listings of brands we manage',
        listings: [
          {
            id: 'onsen-secret-cuticle',
            name: 'Onsen Secret',
            title: 'Nail & Cuticle Cream with Japanese Tsubaki, Jojoba and Lavender Oil',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0228d4b409ad57943a0e76_cs-6b483d56314d.webp',
            imgAlt: 'Onsen Secret listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B08VV26W43?th=1',
          },
          {
            id: 'beauty-by-earth-self-tanner',
            name: 'Beauty by Earth',
            title: 'Self Tanner, USA Made with Natural & Organic Ingredients',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0228d60494a791dfc0052d_cs-8bf69475cff0.webp',
            imgAlt: 'Beauty by Earth listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B00L2PB3BW?th=1',
          },
          {
            id: 'cocosolis-choco',
            name: 'COCOSOLIS',
            title: 'CHOCO Suntan & Body Oil, Organic Tanning Oil for a Deep Tan',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0228d59cd56f2b8be0a2ba_cs-5e46d4f747bd.webp',
            imgAlt: 'COCOSOLIS listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B06X6D51YV',
          },
        ],
      },
    },

    // Section 3 :- Key Facts
    keyFacts: {
      heading: 'Key facts for beauty and personal care brands',
      updatedLabel: 'Updated November 2026',
      reviewerName: 'Alex Stoykov',
      reviewerTitle: 'CEO of Olifant Digital',
      reviewerTo: '/about/alex-stoykov',
      stats: [
        {
          id: 'median-acos',
          value: '58.9%',
          descriptionParts: [
            'median ACoS on beauty accounts (all our accounts: 34.8%)',
          ],
        },
        {
          id: 'median-cpc',
          value: '$1.10',
          descriptionParts: [
            'median cost per click on beauty accounts (all our accounts: $1.80)',
          ],
        },
        {
          id: 'ad-conversion',
          value: '10.0%',
          descriptionParts: [
            'of beauty ad clicks turned into orders, median (all our accounts: 8.2%)',
          ],
        },
        {
          id: 'onsen-case',
          value: '$95,934',
          descriptionParts: [
            'more monthly Amazon revenue for ',
            {
              label: 'Onsen Secret',
              to: '/case-studies/onsen-secret-amazon',
            },
            ', with Amazon profit up 3x',
          ],
        },
        {
          id: 'experience',
          value: '7+ years',
          descriptionParts: [
            'of Amazon experience for each specialist on beauty accounts, at an Amazon Ads Partner with 50+ accounts',
          ],
        },
      ],
      sourceText:
        'Source: the beauty accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies.',
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: 'SELLING BEAUTY ON AMAZON',
      heading: 'What is different about selling beauty on Amazon',
      subtext:
        'Beauty is crowded, visual and has a low order value. Shoppers decide on the main image and the reviews, and the rules on claims, dangerous goods and expiry dates catch brands that plan late.',
      cards: [
        {
          id: 'dangerous-goods',
          badge: 'DG',
          title: 'Dangerous goods',
          points: [
            'Fragrances, aerosols, nail polish and some essential oils go through Amazon’s dangerous goods review',
            'A safety data sheet (SDS) is needed before FBA accepts them',
            'Reviews lined up before the first shipment, so stock is not stuck',
          ],
        },
        {
          id: 'claims',
          badge: 'CLM',
          title: 'Claims',
          points: [
            'Cosmetic claims describe how a product looks, feels or smells',
            'Treating acne or SPF protection makes it an OTC drug, with its own label rules',
            'Titles, bullets and A+ checked before they go live',
          ],
        },
        {
          id: 'cosmetics-rules',
          badge: 'FDA',
          title: 'Cosmetics rules',
          points: [
            'MoCRA asks brands to register facilities and list each cosmetic product with the FDA',
            'Label details checked against the listing',
            'Your regulatory adviser confirms what applies to you',
          ],
        },
        {
          id: 'expiry-stock',
          badge: 'EXP',
          title: 'Expiry and stock',
          points: [
            'Most beauty products are handled as expiration-dated at FBA',
            'Shelf life planned so stock arrives with enough time left',
            'Restock planned per shade and size',
          ],
        },
        {
          id: 'images-aplus',
          badge: 'IMG',
          title: 'Images and A+',
          points: [
            'The main image and reviews decide the click',
            'Texture, results and how-to images within Amazon’s image rules',
            'Variations grouped so reviews add up on one listing',
          ],
        },
      ],
      ctaCard: {
        badge: 'PLAN',
        title: 'Not sure what to fix first?',
        description:
          'Share your best sellers. We score images, A+, reviews and ad cost per sale for each product, and send you the list.',
        linkText: 'Get your free marketing plan',
        linkTo: '/resources/free-marketing-plan?industry=beauty-personal-care',
      },
      bottomNote:
        'Dangerous goods, expiry and FDA rules as published by Amazon and the FDA. Our compliance team checks every listing against them before it goes live.',
    },

    // Section 5 :- Beauty Data (same shape as supplementData)
    beautyData: {
      eyebrow: 'OUR BEAUTY DATA',
      heading: 'What our beauty accounts on Amazon show',
      subtext:
        'Median results per account from the Amazon.com accounts we manage, September 2026. Clicks are cheap and convert well, but the AOV is low, so first-order ACoS is generally higher.',
      tableHeaders: {
        category: 'CATEGORY',
        acos: 'MEDIAN ACOS',
        conversion: 'MEDIAN AD CONVERSION',
      },
      rows: [
        {
          id: 'beauty-row',
          category: 'Beauty and personal care brands',
          acosValue: '58.9%',
          acosBarPercent: 85,
          conversionValue: '10.0%',
          conversionBarPercent: 60,
          highlighted: false,
        },
        {
          id: 'all-accounts-row',
          category: 'All categories we manage',
          acosValue: '34.8%',
          acosBarPercent: 50,
          conversionValue: '8.2%',
          conversionBarPercent: 50,
          highlighted: false,
        },
      ],
      footnote: 'Conversion is orders divided by ad clicks, 7-day attribution.',
      fourThingsHeading: 'Four things we see in beauty accounts',
      cards: [
        {
          id: 'order-value',
          tag: 'ORDER VALUE',
          title: 'The first order rarely pays for the ad.',
          description:
            'A median order of $22.70 against $41.52 across our accounts. Profit comes from the second and third order.',
        },
        {
          id: 'acos',
          tag: 'ACOS',
          title: 'High ACoS is normal on a first sale.',
          description:
            '58.9% median ACoS on our beauty accounts. We judge products on TACoS and repeat orders.',
        },
        {
          id: 'clicks',
          tag: 'CLICKS',
          title: 'Clicks cost less than average.',
          description:
            'A median CPC of $1.10 against $1.80. Lower CPCs help most when the listing converts well.',
        },
        {
          id: 'conversion',
          tag: 'CONVERSION',
          title: 'Good listings convert well.',
          description:
            '10.0% of beauty ad clicks became orders, against 8.2%. Most of that comes from the main image, reviews and A+.',
        },
      ],
      fourThingsNote:
        'In beauty, PPC alone is rarely very profitable, so an organic rank strategy is crucial: ads move products up for the keywords that matter, and organic sales carry the profit.',
    },

    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: 'BEAUTY RESULTS',
      heading: 'Beauty brands we run on Amazon',
      subtext:
        'A premium skincare brand whose margins shrank every time it scaled, and a natural skincare brand moving from founder-run ads to a full catalog plan.',
      featuredCards: [
        {
          id: 'onsen-secret-result',
          name: 'Onsen Secret',
          subtitle: 'Japanese hot spring skincare',
          marketplace: '4 regions',
          statValue: '$95,934',
          statLabel: 'more monthly Amazon revenue, with Amazon profit up 3x',
          description:
            'Every push to scale was shrinking margins. The channel was rebuilt around profit first, then scaled across international markets.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/onsen-secret-amazon',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/OnsenSecret/page/D0E58247-E90A-4D15-BD37-1CF04DD5C655',
          images: [
            { id: 'onsen-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4534d2b07f8f6a5de6a8c6_onsen%20main%20image-p-800.webp', alt: 'Onsen Secret lifestyle image' },
            { id: 'onsen-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353ad9b5012edf670a46f_cs-b6b859afc64a.webp', alt: 'Onsen Secret product' },
          ],
        },
        {
          id: 'beauty-by-earth-result',
          name: 'Beauty by Earth',
          subtitle: 'Natural skincare · 100+ ASINs',
          marketplace: 'US',
          statValue: '+27%',
          statLabel: 'revenue in the first 30 days',
          description:
            'A founder-run ad account restructured across the full catalog, with video ads, competitor and category targeting, and 5 new ASINs launched profitably.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/beauty-by-earth',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/BeautybyEarth/page/337A7055-99EE-449E-BD27-8B8025EDC8C7',
          images: [
            { id: 'bbe-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a45407dd6afa6f00b84e024_beautybyearth%20main%20image-p-800.webp', alt: 'Beauty by Earth lifestyle image' },
            { id: 'bbe-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353b2c786e5d9915fb805_cs-fc2130ea24a4.webp', alt: 'Beauty by Earth self tanner' },
          ],
        },
      ],
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'catalog-stat',
          variant: 'light',
          eyebrow: 'CATALOG SCALE',
          statValue: '100+',
          description: 'ASINs tracked for profit on one beauty catalog, Beauty by Earth',
        },
        {
          id: 'aplus-cta',
          variant: 'dark',
          title: 'Need images and A+ that sell?',
          linkText: 'See A+ Content',
          linkTo: '/services/amazon-a-plus-content',
        },
      ],
      footnote:
        "Product photos from each brand's live Amazon listings. Other images and figures from each brand's published case study.",
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Four problems that hold beauty brands back on Amazon',
      subtext: 'Where brands lose money on Amazon, and what we change in each case.',
      items: [
        {
          id: 'cheap-clicks',
          title: 'Cheap clicks, unprofitable first orders',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Ads bring orders, but at $20 to $25 a basket, ACoS runs past 60% and the account looks like it loses money.',
            body: 'Beauty orders are small. Judging ads on the first sale alone cuts the campaigns that build repeat buyers.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We judge products on TACoS and repeat orders.',
            body: "Bids set by each product's goal, bundles and multi-packs that lift order value, and Subscribe & Save on products used every day.",
          },
          card: {
            cardTitle: 'Why beauty ACoS runs high',
            badge: 'SEPTEMBER 2026',
            leftColHeader: 'METRIC',
            rightColHeader: 'BEAUTY VS ALL ACCOUNTS',
            rows: [
              { left: 'Median order value', right: '$22.70 vs $41.52' },
              { left: 'Median ACoS', right: '58.9% vs 34.8%' },
              { left: 'Median CPC', right: '$1.10 vs $1.80' },
              { left: 'Ad conversion', right: '10.0% vs 8.2%' },
            ],
            note: 'Sponsored Products medians per account on Amazon.com, from the accounts we manage.',
            footer: {
              title: 'Low AOV, judged on repeat orders.',
              subtitle: 'Bids and budgets run by our PPC team.',
              linkText: 'See PPC Management',
              linkTo: '/services/amazon-ppc-management',
            },
          },
        },
        {
          id: 'low-click-through',
          title: 'Low click-through on the main image',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The listing shows up, but shoppers pick the brand next to it. The click is paid for, the order goes elsewhere.',
            body: 'In beauty the main image, the shade or size shown and the review count decide the click before anyone reads the bullets.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We build images and A+ that raise click-through and conversion.',
            body: 'Main images, texture, results and how-to images, and A+ modules, with variations grouped so reviews add up on one listing.',
          },
          card: {
            cardTitle: 'The beauty listing checklist',
            badge: 'PER PRODUCT',
            leftColHeader: 'ELEMENT',
            rightColHeader: 'WHAT WE CHECK',
            rows: [
              { left: 'Main image', right: 'Clear at thumbnail size' },
              { left: 'Images 2 to 7', right: 'Texture, results, ingredients, how to use' },
              { left: 'Variations', right: 'Shades and sizes on one listing' },
              { left: 'A+ content', right: 'Brand story and comparison chart' },
              { left: 'Reviews', right: 'Vine for new products' },
            ],
            note: 'Every element is checked before ads scale.',
            footer: {
              title: 'The click is won before the bullets are read.',
              subtitle: 'Built by our creative team.',
              linkText: 'See A+ Content',
              linkTo: '/services/amazon-a-plus-content',
            },
          },
        },
        {
          id: 'hazmat-review',
          title: 'Stock held in hazmat review',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A new fragrance or aerosol ships to FBA and sits in review, or arrives with too little shelf life and is turned away.',
            body: 'Dangerous goods review needs a safety data sheet, and expiration-dated beauty products need enough shelf life left at check-in.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We plan hazmat and expiry before stock ships.',
            body: 'Safety data sheets and dangerous goods review lined up before the first shipment, expiry dates set on the listing and restock planned per shade and size.',
          },
          card: {
            cardTitle: 'The beauty stock plan',
            badge: 'FOR FBA',
            leftColHeader: 'STEP',
            rightColHeader: 'BEFORE STOCK SHIPS',
            rows: [
              { left: 'Dangerous goods', right: 'SDS sent for review' },
              { left: 'Expiry dates', right: 'Set on the listing' },
              { left: 'Shelf life', right: 'Checked against FBA rules' },
              { left: 'Variations', right: 'Restock per shade and size' },
              { left: 'Launch', right: 'Ads start when stock is live' },
            ],
            note: 'Planned with your team before the first shipment.',
            footer: {
              title: 'Stock live before ads go live.',
              subtitle: 'Stock is planned with your account plan.',
              linkText: 'See Inventory Management',
              linkTo: '/services/amazon-inventory-management',
            },
          },
        },
        {
          id: 'cutting-keywords',
          title: 'Cutting keywords that build rank',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A keyword runs at 70% ACoS, so it gets paused. A few weeks later the product drops on that search, and organic sales fall with it.',
            body: 'In beauty, PPC alone is rarely very profitable. The profit comes from organic sales, and ads are what move a product up for its main keywords.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We connect PPC, profit and organic rank.',
            body: 'We track what each keyword adds to revenue and profit, and where each product ranks for its main keywords. Keywords that grow organic rank stay live even at a higher ACoS, spend is judged on TACoS, and the same keywords go into titles, bullets and A+.',
          },
          card: {
            cardTitle: 'A high-ACoS keyword, checked',
            badge: 'PER KEYWORD',
            leftColHeader: 'BEFORE A PAUSE',
            rightColHeader: 'WHAT WE CHECK',
            rows: [
              { left: 'Ad ACoS', right: 'How far above target' },
              { left: 'Organic rank', right: 'Moving up, flat or falling' },
              { left: 'Organic sales', right: 'Share of sales on that search' },
              { left: 'TACoS', right: 'Ad spend against total sales' },
              { left: 'Decision', right: 'Keep, lower the bid or pause' },
            ],
            note: 'Checked every week with rank tracking.',
            footer: {
              title: 'Ads that build rank, rank that builds profit.',
              subtitle: 'Organic rank built on the same keywords as your ads.',
              linkText: 'See Amazon SEO',
              linkTo: '/services/amazon-seo',
            },
          },
        },
      ],
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading:
        'Skincare, hair care and fragrance brands, run by a team that plans every shade and size',
      subtext:
        'Brands we run include Onsen Secret, sold in the US, Canada, Europe and Japan, and Beauty by Earth, with 100+ ASINs on Amazon.',
      stats: [
        { id: 'client-revenue', value: '$100M+', label: 'Annual client revenue we manage' },
        { id: 'accounts-managed', value: '50+', label: 'Amazon accounts managed' },
        { id: 'years-experience', value: '7+', label: 'Years on Amazon, every specialist' },
        { id: 'client-retention', value: '98%', label: 'Client retention rate' },
      ],
    },

    // Section 9 :- Process
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Your first 90 days with our Amazon team',
      subtext:
        'We audit the whole account first, then fix the listings and images, the PPC, the stock and the repeat orders.',
      setupTag: 'FIRST: AUDIT AND SETUP',
      setupSteps: [
        {
          number: '1',
          title: 'Full account audit',
          description:
            'PPC, ACoS, TACoS, profit per product, stock, images, reviews and rank checked, plus anything held in dangerous goods review.',
          includedLabel: "What's included:",
          bullets: ['PPC and profit', 'Image and A+ scorecard', 'Dangerous goods review'],
        },
        {
          number: '2',
          title: 'Fix the listings',
          description:
            'Main images, titles, bullets and A+ rebuilt, with variations grouped so shades and sizes share their reviews.',
          includedLabel: "What's included:",
          bullets: ['Main image tests', 'A+ modules', 'Variation clean-up'],
        },
      ],
      loopTag: 'THEN: LISTINGS, ADS, LAUNCH AND SCALE',
      loopSteps: [
        {
          number: '3',
          title: 'PPC on margin and organic rank',
          description:
            "Bids set by each product's goal, keywords that grow organic rank kept live, and cheap clicks that never buy cut out.",
          includedLabel: "What's included:",
          bullets: ['Goals per product', 'Organic rank tracking', 'Video and brand ads'],
        },
        {
          number: '4',
          title: 'Plan stock and compliance',
          description:
            'Dangerous goods review, expiry dates and restock per variation planned with your team.',
          includedLabel: "What's included:",
          bullets: ['SDS and hazmat review', 'Expiry dates set', 'Restock per shade'],
        },
        {
          number: '5',
          title: 'Build repeat revenue',
          description: 'Bundles, Subscribe & Save and promotions for past buyers.',
          includedLabel: "What's included:",
          bullets: ['Bundles', 'Subscribe & Save', 'Promotions for past buyers'],
        },
        {
          number: '6',
          title: 'Scale',
          description:
            'Once TACoS holds and organic rank grows, budgets go up, new shades and products launch and Prime Day and holiday promotions are planned months ahead.',
          includedLabel: "What's included:",
          bullets: ['TACoS per ASIN', 'Organic rank per keyword', 'New launches'],
        },
      ],
      loopConnectors: {
        top: 'Daily PPC',
        right: 'Organic rank',
        bottom: 'Launch',
        left: 'Weekly profit review',
      },
      growthEngine: {
        title: 'Growth Engine',
        subtitle: 'Bids, budgets and search terms worked every day for maximum profit',
      },
      dailyPpc: {
        eyebrow: 'DAILY PPC',
        heading: 'How our PPC grows your revenue and profit',
        pillars: [
          {
            number: '1',
            title: 'Goals by product',
            description:
              'We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit.',
          },
          {
            number: '2',
            title: 'Ads that build organic rank',
            description:
              'Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales.',
          },
          {
            number: '3',
            title: 'Worked every day',
            description:
              'A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week.',
          },
          {
            number: '4',
            title: 'Scale profitable products',
            description:
              'Budget moves to the products and keywords with room to grow, and new products launch with ads ready.',
          },
        ],
      },
    },

    // Section 10 :- Olifant AI
    olifantAi: {
      lineSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg',
      eyebrow: 'OLIFANT AI',
      heading: 'Every bid and budget change is backed by data and made by a specialist',
      subtext:
        'Olifant AI reads your beauty ad data every morning and flags the products where small orders no longer cover the click. Our specialists choose what to change and change it the same day.',
      topLayer: {
        label: 'Tech',
        description: 'Daily keyword and order data',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
        imageAlt: 'Olifant AI block showcase',
      },
      middleLayer: {
        calloutText: 'You are here!',
        arrowSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
        imageAlt: 'Client position in Olifant AI process',
      },
      bottomLayer: {
        label: 'Talent',
        description: 'Specialists act the same day',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
        imageAlt: 'Olifant team bridging between client and tech',
      },
      mobileRows: [
        {
          id: 'mobile-tech',
          title: 'Tech',
          subtitle: 'Daily keyword and order data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
          imageAlt: 'Olifant AI block showcase',
          highlighted: false,
        },
        {
          id: 'mobile-you',
          title: 'You are here',
          subtitle: 'Your brand, your goals and your data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
          imageAlt: 'Client position in Olifant AI process',
          highlighted: true,
        },
        {
          id: 'mobile-talent',
          title: 'Talent',
          subtitle: 'Specialists act the same day',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
          imageAlt: 'Olifant team bridging between client and tech',
          highlighted: false,
        },
      ],
    },

    // Section 11 :- Founders
    founders: {
      eyebrow: 'IN THEIR WORDS',
      heading: 'Hear it from the founders',
      subtext:
        'Owners of beauty brands on working with the team that runs their Amazon accounts.',
      items: [
        {
          id: 'doron-santo',
          quote: 'Systematic approach. I see them as business partners and not just an agency.',
          name: 'Doron Santo',
          role: 'Founder & CEO at Onsen Secret',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a453850c1305307e1eec2a1_onsen%20client%20img.webp',
          linkText: 'Read the case study',
          linkTo: '/case-studies/onsen-secret-amazon',
        },
        {
          id: 'prudence-millsap',
          quote: 'Olifant Digital is the best agency I have ever worked with.',
          name: 'Prudence Millsap',
          role: 'Co-Founder at Beauty by Earth',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a0209eebe7180a1786e3748_prudence_millsap_beauty_by_earth_3x.webp',
          linkText: 'Read the case study',
          linkTo: '/case-studies/beauty-by-earth',
        },
      ],
    },

    // Section 12 :- Team
    team: {
      eyebrow: 'YOUR TEAM',
      heading: 'Meet our Amazon team',
      subtext:
        'Your beauty brand gets a full Amazon team for ads, listings, design, video and catalog, led by specialists with 7+ years on Amazon.',
      members: [
        {
          id: 'account-manager',
          title: 'Account manager',
          description:
            'Your main contact. Runs the monthly TACoS review per ASIN and keeps launches, hazmat reviews and promotions on track.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Account manager illustration',
          flip: false,
        },
        {
          id: 'ppc-specialists',
          title: 'PPC specialists',
          description:
            'Set bids for small orders and move budget to the shades and sizes that sell.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp',
          imageAlt: 'PPC specialists illustration',
          flip: false,
        },
        {
          id: 'listing-specialists',
          title: 'Listing specialists',
          description:
            'Map ingredient and skin-concern searches and keep claims within cosmetic rules.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp',
          imageAlt: 'Listing specialists illustration',
          flip: false,
        },
        {
          id: 'designers',
          title: 'Designers',
          description:
            'Create main images, texture shots, A+ and Brand Store pages that show texture, shade and results.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp',
          imageAlt: 'Designers illustration',
          flip: false,
        },
        {
          id: 'video-editors',
          title: 'Video editors',
          description:
            'Cut routine and how-to-use videos for listings and Sponsored Brands.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp',
          imageAlt: 'Video editors illustration',
          flip: false,
        },
        {
          id: 'catalog-account-health',
          title: 'Catalog and account health',
          description:
            'Keep shade and size variations clean, SDS files ready for hazmat review and expiry dates tracked.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Catalog and account health illustration',
          flip: true,
        },
      ],
    },

    // Section 13 :- Why Us
    whyUs: {
      eyebrow: 'WHY US',
      heading: 'Why work with Olifant Digital',
      subtext: 'What you get when we work together.',
      pillars: [
        {
          id: 'beauty-results',
          title: 'Beauty results',
          description:
            'Onsen Secret added $95,934 in monthly Amazon revenue and Beauty by Earth grew 27% in 30 days.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg',
          iconAlt: 'Beauty results icon',
        },
        {
          id: 'images-that-sell',
          title: 'Images that sell',
          description:
            'Main images, A+ and variations built for the way beauty shoppers choose.',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: 'Images that sell icon',
        },
        {
          id: 'profitable-growth',
          title: 'Profitable growth',
          description:
            'Products judged on TACoS, repeat orders and organic rank, so revenue and profit grow together.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg',
          iconAlt: 'Profitable growth icon',
        },
        {
          id: 'stock-planned',
          title: 'Stock planned',
          description:
            'Dangerous goods review and expiry dates handled before stock ships.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg',
          iconAlt: 'Stock planned icon',
        },
      ],
      comparison: {
        heading: 'How Olifant Digital compares',
        caption: 'Olifant Digital vs a general Amazon agency vs doing it yourself',
        swipeHint: 'Swipe to compare →',
        columns: [
          { key: 'olifant', label: 'Olifant Digital', highlight: true },
          { key: 'agency', label: 'A general Amazon agency', highlight: false },
          { key: 'diy', label: 'Doing it yourself', highlight: false },
        ],
        rows: [
          {
            id: 'category-experience',
            feature: 'Category experience',
            values: {
              olifant: 'Beauty brands run every day on Amazon.com',
              agency: 'Depends on the agency',
              diy: 'Your own brand',
            },
          },
          {
            id: 'images-aplus',
            feature: 'Images and A+',
            values: {
              olifant: 'Main image, A+ and variations built to convert',
              agency: 'Depends on the agency',
              diy: 'Whatever you have',
            },
          },
          {
            id: 'claims',
            feature: 'Claims',
            values: {
              olifant: 'Checked against cosmetic and drug rules',
              agency: 'Depends on the agency',
              diy: 'Learned after a takedown',
            },
          },
          {
            id: 'hazmat-expiry',
            feature: 'Hazmat and expiry',
            values: {
              olifant: 'Planned before stock ships',
              agency: 'Often outside scope',
              diy: 'Found at the dock',
            },
          },
          {
            id: 'ppc',
            feature: 'PPC',
            values: {
              olifant: 'Judged on TACoS and repeat orders',
              agency: 'Often judged on ACoS',
              diy: 'Judged on sales',
            },
          },
          {
            id: 'order-value',
            feature: 'Order value',
            values: {
              olifant: 'Bundles and multi-packs',
              agency: 'Depends on the agency',
              diy: 'Single units',
            },
          },
          {
            id: 'variations',
            feature: 'Variations',
            values: {
              olifant: 'Restock and reviews per shade and size',
              agency: 'Often one listing per SKU',
              diy: 'Split listings, split reviews',
            },
          },
          {
            id: 'launches',
            feature: 'Launches',
            values: {
              olifant: 'Images, A+ and Vine ready on day one',
              agency: 'Depends on the agency',
              diy: 'Listing first, images later',
            },
          },
        ],
      },
    },

    // Section 14 :- CTA
    cta: {
      heading: 'How working with us starts',
      subtext:
        'You see the image and listing fixes, the products we would push first and the ad budget before you sign anything.',
      steps: [
        {
          id: 'step-1',
          number: '1',
          title: 'Send us your catalog',
          description:
            'Your best sellers, your new launches and what you want from Amazon this year.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
          badgeAlt: 'step one',
        },
        {
          id: 'step-2',
          number: '2',
          title: 'See the beauty plan',
          description:
            'A scorecard of images, A+ and reviews per product, the launch order and the ad budget.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
          badgeAlt: 'step two',
        },
        {
          id: 'step-3',
          number: '3',
          title: 'Talk to the team',
          description:
            'A call with the people who would run your beauty account, then a start date.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
          badgeAlt: 'step three',
        },
      ],
      guarantee:
        'If performance does not improve in 60 days, we refund our management fees.',
    },

    // Section 15 :- Related
    related: {
      eyebrow: 'RELATED SERVICES',
      servicesHeading: 'Amazon services for beauty brands',
      services: [
        {
          id: 'ppc-management',
          title: 'Amazon PPC Management',
          description: 'Sponsored Products, Brands and video ads run on margin per product.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-ppc-management',
        },
        {
          id: 'a-plus-content',
          title: 'Amazon A+ Content',
          description: 'Basic A+, Premium A+ and Brand Story modules planned from your reviews.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-a-plus-content',
        },
        {
          id: 'photography-video',
          title: 'Product Photography & Video',
          description: 'Main images, infographics and video for your listings.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-product-photography',
        },
      ],
      guidesHeading: 'Guides for beauty brands on Amazon',
      guides: [
        {
          id: 'beauty-marketing-strategy',
          badge: 'GUIDE',
          title: 'Amazon marketing strategy for beauty brands',
          description:
            'Listings that show texture and results, PPC by ingredient and concern, spend judged on TACoS.',
          ctaLabel: 'Read the guide',
          to: '/blog/amazon-marketing-strategy-for-beauty-brands',
        },
        {
          id: 'dtc-beauty-launch',
          badge: 'CASE STUDY',
          title: 'From $0 to $1M on Amazon',
          description:
            'How a DTC beauty brand launched: catalog setup, launch order and PPC.',
          ctaLabel: 'Read the case study',
          to: '/case-studies/dtc-beauty-launch',
        },
        {
          id: 'best-agencies-beauty',
          badge: 'COMPARISON',
          title: 'Best Amazon agencies for beauty and skincare',
          description:
            'Agencies compared on named results, guarantees and claim compliance.',
          ctaLabel: 'Read the comparison',
          to: '/blog/best-amazon-agencies-for-beauty-and-skincare',
        },
      ],
      otherIndustries: {
        label: 'Other industries we run',
        items: [
          { id: 'supplements', label: 'Supplements & Health', to: '/industries/supplements' },
          { id: 'electronics', label: 'Electronics & Tech', to: '/industries/electronics' },
          { id: 'pet', label: 'Pet Products', to: '/industries/pet' },
          { id: 'food-beverage', label: 'Food & Beverage', to: '/industries/food-beverage' },
          { id: 'baby-kids', label: 'Baby & Kids', to: '/industries/baby-kids' },
          { id: 'sports-outdoors', label: 'Sports & Outdoors', to: '/industries/sports-outdoors' },
          { id: 'home-kitchen', label: 'Home & Kitchen', to: '/industries/home-kitchen' },
          { id: 'fashion-accessories', label: 'Fashion & Accessories', to: '/industries/fashion-accessories' },
          { id: 'all-industries', label: 'All industries', to: '/industries', highlight: true },
        ],
      },
    },

    // Section 16 :- FAQ
    faq: {
      heading: 'Frequently asked questions',
      subtext:
        'Don’t see your question? We’ll cover it during your free Amazon marketing plan.',
      items: [
        {
          id: 'what-agency-does',
          question: 'What does an Amazon agency for beauty brands do?',
          answer:
            'A beauty agency on Amazon owns the work between the product and the order: images and A+ that raise click-through, shade and size variations, ads bid on margin, dangerous goods and expiry planning, and account health. We report profit per product as TACoS each month.',
        },
        {
          id: 'work-with-beauty-today',
          question: 'Do you work with beauty brands on Amazon today?',
          answer:
            'Yes. We run Amazon for beauty and personal care brands every day. Onsen Secret added $95,934 in monthly Amazon revenue with profit up 3x, and Beauty by Earth grew revenue 27% in its first 30 days with us.',
        },
        {
          id: 'why-acos-high',
          question: 'Why is ACoS so high for beauty products on Amazon?',
          answer:
            'Because the order is small. Our beauty accounts had a median order of $22.70 and a median ACoS of 58.9% in September 2026, against $41.52 and 34.8% across all our accounts. Profit comes from bundles and repeat orders, so we judge products on TACoS.',
        },
        {
          id: 'dangerous-goods',
          question: 'Do beauty products need dangerous goods review on Amazon?',
          answer:
            'Many do. Fragrances, aerosols, nail polish and products with flammable ingredients or some essential oils are reviewed as dangerous goods, and Amazon asks for a safety data sheet (SDS) before FBA accepts them.',
        },
        {
          id: 'claims-allowed',
          question: 'What claims can a beauty listing make on Amazon?',
          answer:
            'Cosmetic claims about how a product looks, feels or smells. Claims that a product treats acne, protects against the sun or changes how the body works make it a drug in the US, with its own label rules. We keep listings to the claims your label supports.',
        },
        {
          id: 'fda-registration',
          question: 'Do I need to register my cosmetics with the FDA to sell on Amazon?',
          answer:
            'Under MoCRA, the FDA asks companies that make cosmetics to register their facilities and list each cosmetic product, with some exemptions for small businesses. We do not file registrations; your regulatory adviser confirms what applies to you.',
        },
        {
          id: 'expiration-dates',
          question: 'Do beauty products need expiration dates for FBA?',
          answer:
            'Most beauty products are handled as expiration-dated at FBA. Products need enough shelf life left at check-in, and units close to their expiry date are removed, so we plan production and shipments around it.',
        },
        {
          id: 'how-long-results',
          question: 'How long until results for a beauty brand on Amazon?',
          answer:
            'Image and listing fixes can move conversion within weeks: Beauty by Earth grew revenue 27% in its first 30 days with us. New products usually need one to two months for ads to settle and two to three months to build organic rank.',
        },
        {
          id: 'launch-new-beauty',
          question: 'Can you launch a new beauty product on Amazon?',
          answer:
            'Yes. Beauty by Earth launched 5 new ASINs profitably with us. New beauty products start with images and A+ ready on day one, Vine for the first reviews and a launch budget planned for each product.',
        },
      ],
      sideCard: {
        avatar: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif',
        name: 'Alex Stoykov',
        role: 'CEO @ Olifant Digital',
        heading: 'Planning your next beauty launch?',
        description:
          'Get a plan for images, A+, ads and stock built around your margins.',
        buttonLabel: 'Get your free marketing plan',
        to: '/free-marketing-plan?industry=beauty-personal-care',
      },
    },
  },
  foodBeverage: {
    // Section 1 :- Hero
    slug: 'food-beverage',
    categoryName: 'Food & Beverage',
    hero: {
      title: 'Amazon Agency for Food and Beverage Brands',
      subtitle:
        'Olifant Digital runs Amazon for food, snack and beverage CPG brands: strategy, PPC, listings, A+ content, stock and account health. Shelf life and meltable seasons are planned, and reorders carry the profit.',
      ctaTo: '/resources/free-marketing-plan?industry=food-beverage',
      guaranteeText:
        'If performance does not improve in 60 days, we refund our management fees',
    },

    // Section 2 :- Operations
    operations: {
      barTitle: 'Your food and beverage account, run day to day',
      marketplace: 'amazon.com',
      leftLabel: 'What we run for your food brand',
      capabilities: [
        { id: 'ppc', title: 'PPC', description: 'Judged on profit' },
        { id: 'listings', title: 'Listings', description: 'Flavors and sizes grouped' },
        { id: 'bundles', title: 'Bundles', description: 'Bigger orders' },
        { id: 'subscribe-save', title: 'Subscribe & Save', description: 'Weekly and monthly reorders' },
        { id: 'stock', title: 'Stock', description: 'Shelf life and seasons' },
        { id: 'reporting', title: 'Reporting', description: 'TACoS per ASIN' },
      ],
      footprintLabel: 'Our footprint',
      footprintSubtext: 'Food and beverage brands we run on Amazon',
      footprintTags: ['Matcha', 'Yerba mate', 'Superfoods', 'Snacks', 'Gift baskets'],
      brandsLabel: 'Brands include',
      brands: [
        { id: 'matchabar', name: 'MatchaBar' },
        { id: 'balanced-tiger', name: 'Balanced Tiger' },
        { id: 'basilia', name: 'Basilia' },
      ],
      resultsLinkText: 'See their results',
      resultsLinkTo: '#brands',
      rightCard: {
        dateLabel: 'MatchaBar',
        statValue: '$114K',
        statCaption:
          'more monthly Amazon revenue, with order value doubled through bundles',
        listingsTitle: 'Live listings of brands we manage',
        listings: [
          {
            id: 'basilia-basil-seeds',
            name: 'Basilia',
            title: 'Basil Seeds for Eating, Edible Sweet Basil Seed, 4 oz Bag',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348224b9e8f5f180497df_cs-bbde529e4586.webp',
            imgAlt: 'Basilia listing on Amazon',
            amazonUrl: 'href="https://www.amazon.com/dp/B0GJG1GVZV?th=1"',
          },
          {
            id: 'basilia-beet-root',
            name: 'Basilia',
            title: 'Beet Root Powder 8 oz, Non-GMO Superfood, Vegan and Gluten Free',
            imgUrl:
              'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348230fedd0014190142a_cs-835a77a1eefe.webp',
            imgAlt: 'Basilia listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B0FXHS75CS',
          },
        ],
      },
      footnote: 'MatchaBar figures from its published case study.',
    },

    // Section 3 :- Key Facts
    keyFacts: {
      heading: 'Key facts for food and beverage brands',
      updatedLabel: 'Updated November 2026',
      reviewerName: 'Alex Stoykov',
      reviewerTitle: 'CEO of Olifant Digital',
      reviewerTo: '/about/alex-stoykov',
      stats: [
        {
          id: 'median-acos',
          value: '40.7%',
          descriptionParts: [
            'median ACoS on food and beverage accounts (all our accounts: 34.8%)',
          ],
        },
        {
          id: 'median-cpc',
          value: '$1.72',
          descriptionParts: [
            'median cost per click on food and beverage accounts (all our accounts: $1.80)',
          ],
        },
        {
          id: 'ad-conversion',
          value: '11.2%',
          descriptionParts: [
            'of food and beverage ad clicks turned into orders, median (all our accounts: 8.2%)',
          ],
        },
        {
          id: 'matchabar-case',
          value: '$114K',
          descriptionParts: [
            'more monthly Amazon revenue for ',
            { label: 'MatchaBar', to: '/case-studies/matchabar' },
            ', with order value doubled through bundles',
          ],
        },
        {
          id: 'experience',
          value: '7+ years',
          descriptionParts: [
            'of Amazon experience for each specialist on food and beverage accounts, at an Amazon Ads Partner with 50+ accounts',
          ],
        },
      ],
      sourceText:
        'Source: the food and beverage accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies.',
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: 'SELLING FOOD ON AMAZON',
      heading: 'What is different about selling food and beverage on Amazon',
      subtext:
        'Food sells on repeat orders, and the rules on approval, shelf life and heat decide whether stock is there when shoppers reorder. We plan each one before ads scale.',
      cards: [
        {
          id: 'category-approval',
          badge: 'GRC',
          title: 'Category approval',
          points: [
            'Some Grocery & Gourmet products need Amazon’s approval before they can be listed',
            'Amazon can ask for invoices and compliance documents',
            'Approval checked before the launch date is set',
          ],
        },
        {
          id: 'shelf-life',
          badge: 'EXP',
          title: 'Shelf life',
          points: [
            'At check-in, FBA needs enough shelf life to use the product in full plus 90 days',
            'Units within 50 days of expiry are removed in North America',
            'Production and shipment dates planned with the restock plan',
          ],
        },
        {
          id: 'meltable-season',
          badge: 'HOT',
          title: 'Meltable season',
          points: [
            'FBA stops taking meltable products like chocolate and gummies in the warm months',
            'In 2026 the stop started April 20; chocolate went back in from September 21',
            'Stock built up before the window closes',
          ],
        },
        {
          id: 'repeat-orders',
          badge: 'S&S',
          title: 'Repeat orders',
          points: [
            'Subscribe & Save on products bought every week or month',
            'Bundles and variety packs that lift order value',
            'Promotions for past buyers',
          ],
        },
        {
          id: 'search-ads',
          badge: 'KW',
          title: 'Search and ads',
          points: [
            'Flavor, diet and use keywords researched per product',
            'Gift and seasonal terms planned ahead',
            'Products judged on TACoS and total profit',
          ],
        },
      ],
      ctaCard: {
        badge: 'PLAN',
        title: 'Worried about stock or approval?',
        description:
          'Tell us your flavors, shelf life and shipping. We map approval, meltable dates and restock before ads scale.',
        linkText: 'Get your free marketing plan',
        linkTo: '/resources/free-marketing-plan?industry=food-beverage',
      },
      bottomNote:
        'Approval, shelf life and meltable rules as published by Amazon and the FDA. Our compliance team checks every listing against them before it goes live.',
    },

    // Section 5 :- Food Data (same shape as supplementData)
    foodData: {
      eyebrow: 'OUR FOOD AND BEVERAGE DATA',
      heading: 'What our food and beverage accounts on Amazon show',
      subtext:
        'Median results per account from the Amazon.com accounts we manage, September 2026. Food shoppers convert well, but the AOV is low, so first-order ACoS is generally higher and bundles and reorders decide profit.',
      tableHeaders: {
        category: 'CATEGORY',
        acos: 'MEDIAN ACOS',
        conversion: 'MEDIAN AD CONVERSION',
      },
      rows: [
        {
          id: 'food-row',
          category: 'Food and beverage brands',
          acosValue: '40.7%',
          acosBarPercent: 70,
          conversionValue: '11.2%',
          conversionBarPercent: 72,
          highlighted: false,
        },
        {
          id: 'all-accounts-row',
          category: 'All categories we manage',
          acosValue: '34.8%',
          acosBarPercent: 60,
          conversionValue: '8.2%',
          conversionBarPercent: 52,
          highlighted: false,
        },
      ],
      footnote: 'Orders per ad click, on Amazon’s 7-day attribution window.',
      fourThingsHeading: 'Four things we see in food and beverage accounts',
      cards: [
        {
          id: 'conversion',
          tag: 'CONVERSION',
          title: 'Food ads convert well above average.',
          description:
            '11.2% of food and beverage ad clicks become orders, against 8.2% across all our accounts.',
        },
        {
          id: 'acos',
          tag: 'ACOS',
          title: 'First-order ACoS runs above average.',
          description:
            '40.7% median ACoS against 34.8%. The click pays off on reorders.',
        },
        {
          id: 'order-value',
          tag: 'ORDER VALUE',
          title: 'Bundles raise order value.',
          description:
            'A median order of $40.57. MatchaBar doubled its order value with bundles, so the same click brings in twice as much.',
        },
        {
          id: 'clicks',
          tag: 'CLICKS',
          title: 'Clicks cost about average.',
          description:
            'A median CPC of $1.72 against $1.80. The difference comes from order value and repeat rate.',
        },
      ],
      fourThingsNote:
        'Food and beverage ads are judged against order value and reorders.',
    },

    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: 'FOOD AND BEVERAGE RESULTS',
      heading: 'Food and beverage brands we run on Amazon',
      subtext:
        'A matcha brand rebuilt after years of agency churn, and a protein bar brand whose ads were draining the budget.',
      featuredCards: [
        {
          id: 'matchabar-result',
          name: 'MatchaBar',
          subtitle: 'Ceremonial matcha · Japan',
          marketplace: 'US',
          statValue: '$114K',
          statLabel: 'more monthly Amazon revenue, with order value doubled',
          description:
            'After years of agency churn, the channel was rebuilt from scratch, with a marketing plan for every quarter and bundles that doubled order value.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/matchabar',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/MATCHABAR/page/A447F011-2191-466D-AD88-6297D0C2A573',
          images: [
            { id: 'matchabar-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a44df41214bd207934f491b_matchbar%20main%20img-p-800.webp', alt: 'MatchaBar lifestyle image' },
            { id: 'matchabar-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353ae814198995906d128_cs-89ee90c32232.webp', alt: 'MatchaBar matcha pouch' },
          ],
        },
        {
          id: 'balanced-tiger-result',
          name: 'Balanced Tiger',
          subtitle: 'Vegan protein bars · functional mushrooms',
          marketplace: 'US',
          statValue: '+171%',
          statLabel: 'protein bar revenue in 2 months',
          description:
            'Broad keywords that burned budget cut, targeting moved to long-tail terms, bundles that doubled order value and Subscribe & Save launched.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/balanced-tiger',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/BalancedTiger/Homepage/page/2A43AC95-4093-4986-AD5E-8D6A1F63FA03',
          images: [
            { id: 'bt-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a7cb96245b5225a3b960277_Image%20(2)-p-800.webp', alt: 'Balanced Tiger lifestyle image' },
            { id: 'bt-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353b0814198995906d1e8_cs-0f3336b6d5b1.webp', alt: 'Balanced Tiger protein bars' },
          ],
        },
      ],
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'order-value-stat',
          variant: 'light',
          eyebrow: 'ORDER VALUE',
          statValue: '2X',
          description: 'for MatchaBar and Balanced Tiger, both through bundles',
        },
        {
          id: 'inventory-cta',
          variant: 'dark',
          title: 'Planning stock around shelf life?',
          linkText: 'See Inventory Management',
          linkTo: '/services/amazon-inventory-management',
        },
      ],
      footnote:
        "Product photos from each brand's live Amazon listings. Other images and figures from each brand's published case study.",
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Four problems that cost food and beverage brands on Amazon',
      subtext: 'Where brands lose sales and margin on Amazon, and the change we make for each.',
      items: [
        {
          id: 'stock-runs-out',
          title: 'Stock that runs out when shoppers reorder',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A product sells well, then goes out of stock for weeks. Subscribers cancel and organic rank drops.',
            body: 'Shelf-life rules, meltable seasons and long production runs make food stock harder to plan than most categories.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We plan stock around shelf life and seasons.',
            body: 'Production and shipments planned against FBA shelf-life rules and meltable windows, with ads slowed before stock runs out.',
          },
          card: {
            cardTitle: 'The food stock plan',
            badge: 'FOR FBA',
            leftColHeader: 'RISK',
            rightColHeader: 'WHAT WE PLAN',
            rows: [
              { left: 'Shelf life at check-in', right: 'Use in full plus 90 days' },
              { left: 'Expiry removal', right: 'Within 50 days, North America' },
              { left: 'Meltable window', right: 'Stock built before spring' },
              { left: 'Restock', right: 'Per flavor and size' },
              { left: 'Ads', right: 'Slowed before stock runs out' },
            ],
            note: 'FBA rules as published by Amazon. Dates for the meltable window change every year.',
            footer: {
              title: 'Stock planned around reorders.',
              subtitle: 'Stock is planned with your account plan.',
              linkText: 'See Inventory Management',
              linkTo: '/services/amazon-inventory-management',
            },
          },
        },
        {
          id: 'single-orders',
          title: 'Single orders that never pay back',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Ads bring first orders at a high ACoS, and most buyers do not come back.',
            body: 'One snack or drink is a small order. Profit needs bigger baskets and reorders.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We build bundles and Subscribe & Save.',
            body: 'Variety packs and bundles that lift order value, Subscribe & Save on products bought every week, and promotions for past buyers. MatchaBar doubled its order value.',
          },
          card: {
            cardTitle: 'Bigger baskets, same click',
            badge: 'MATCHABAR',
            leftColHeader: 'METRIC',
            rightColHeader: 'MATCHABAR',
            rows: [
              { left: 'Monthly Amazon revenue', right: '+$114K' },
              { left: 'Order value', right: '2x through bundles' },
              { left: 'Planning', right: 'A marketing plan every quarter' },
            ],
            note: 'From the MatchaBar case study.',
            footer: {
              title: 'Bundles doubled MatchaBar’s order value.',
              subtitle: 'Ceremonial matcha from Japan.',
              linkText: 'Read the case study',
              linkTo: '/case-studies/matchabar',
            },
          },
        },
        {
          id: 'broad-keywords',
          title: 'Broad keywords that burn the budget',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The brand bids on terms like protein bar or green tea. Spend climbs and orders do not follow.',
            body: 'The biggest brands own the generic terms, and broad match buys shoppers looking for something else.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We fund the long-tail terms that convert.',
            body: 'Specific searches like vegan protein bar or ceremonial matcha get the budget, broad terms that never sell are negated, and the winners scale. Balanced Tiger’s revenue grew 171% in 2 months.',
          },
          card: {
            cardTitle: 'Long-tail terms that convert',
            badge: 'KEYWORD RESEARCH',
            leftColHeader: 'INSTEAD OF',
            rightColHeader: 'WE TARGET',
            rows: [
              { left: 'protein bar', right: 'vegan protein bar with mushrooms' },
              { left: 'green tea', right: 'ceremonial grade matcha powder' },
              { left: 'energy drink', right: 'yerba mate energy drink mix' },
              { left: 'chips', right: 'high protein chicken chips' },
              { left: 'gift basket', right: 'gourmet gift basket for him' },
            ],
            note: 'Example search terms. Your products get their own keyword research.',
            footer: {
              title: 'Ad spend focused on buying searches.',
              subtitle: 'Example: Balanced Tiger, +171% in 2 months.',
              linkText: 'Read the case study',
              linkTo: '/case-studies/balanced-tiger',
            },
          },
        },
        {
          id: 'pausing-keywords',
          title: 'Pausing keywords that build rank',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A flavor keyword runs at a high ACoS on the first order and gets paused. The product slips on that search, and reorders slow down.',
            body: 'A single food order is small, so PPC on its own is rarely profitable. Organic rank and reorders carry the margin.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We judge every keyword on sales, profit and organic rank.',
            body: 'What each keyword adds to revenue and profit is checked every week. Each product’s rank on its flavor and diet searches is tracked. Keywords that lift rank stay live even above target ACoS, we judge spend on TACoS, and the same terms are written into titles, bullets and A+.',
          },
          card: {
            cardTitle: 'Before a flavor keyword is paused',
            badge: 'PER KEYWORD',
            leftColHeader: 'CHECK',
            rightColHeader: 'WHAT WE LOOK AT',
            rows: [
              { left: 'Ad ACoS', right: 'How far above target' },
              { left: 'Organic rank', right: 'Rising, flat or falling' },
              { left: 'Organic sales', right: 'Share of sales on that search' },
              { left: 'TACoS', right: 'Ad spend against total sales' },
              { left: 'Call', right: 'Keep, lower the bid or pause' },
            ],
            note: 'Reviewed weekly with rank tracking.',
            footer: {
              title: 'Ads that build rank keep reorders coming.',
              subtitle: 'Organic rank built on the keywords that already convert in your ads.',
              linkText: 'See Amazon SEO',
              linkTo: '/services/amazon-seo',
            },
          },
        },
      ],
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading:
        'Matcha, snack, protein and gift brands, run by a team that works in the category every day',
      subtext:
        'Brands we run include MatchaBar ceremonial matcha, Balanced Tiger protein bars and Capalbo’s gift baskets.',
      stats: [
        { id: 'client-revenue', value: '$100M+', label: 'Annual client revenue we manage' },
        { id: 'accounts-managed', value: '50+', label: 'Amazon accounts managed' },
        { id: 'years-experience', value: '7+', label: 'Years on Amazon, every specialist' },
        { id: 'client-retention', value: '98%', label: 'Client retention rate' },
      ],
    },

    // Section 9 :- Process
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Your first 90 days with our Amazon team',
      subtext:
        'We audit the whole account first, then plan stock and approval. Then listings, ads, bundles and reorders that make it profitable.',
      setupTag: 'FIRST: AUDIT AND SETUP',
      setupSteps: [
        {
          number: '1',
          title: 'Full account audit',
          description:
            'PPC, ACoS, TACoS, profit, stock, shelf life, reviews and rank checked for every flavor and size you sell.',
          includedLabel: "What's included:",
          bullets: ['PPC and profit', 'Stock and shelf life', 'Margin per flavor'],
        },
        {
          number: '2',
          title: 'Plan stock and approval',
          description:
            'Category approval, shelf-life rules, meltable windows and restock dates planned with your team.',
          includedLabel: "What's included:",
          bullets: ['Approval check', 'Shelf-life plan', 'Meltable calendar'],
        },
      ],
      loopTag: 'THEN: LISTINGS, ADS, LAUNCH AND SCALE',
      loopSteps: [
        {
          number: '3',
          title: 'Fix how products are found',
          description:
            'Titles, images and A+ rewritten around flavor, ingredients and use, with every flavor and size on one parent listing.',
          includedLabel: "What's included:",
          bullets: ['Flavor and diet keywords', 'A+ and images', 'Variation clean-up'],
        },
        {
          number: '4',
          title: 'Rebuild PPC around reorders and rank',
          description:
            'Generic terms cut back, flavor and diet terms that grow organic rank funded, and budgets paused before stock runs out.',
          includedLabel: "What's included:",
          bullets: ['Long-tail keywords', 'Organic rank tracking', 'Stock-aware budgets'],
        },
        {
          number: '5',
          title: 'Grow the basket and the reorder',
          description:
            'Variety packs and bundles for a bigger first order, then Subscribe & Save and win-back offers for the second.',
          includedLabel: "What's included:",
          bullets: ['Variety packs', 'Subscribe & Save', 'Win-back offers'],
        },
        {
          number: '6',
          title: 'Add flavors and peaks',
          description:
            'Once the core range is profitable, new flavors launch, and holiday and gifting campaigns are planned months ahead.',
          includedLabel: "What's included:",
          bullets: ['TACoS per ASIN', 'New flavors', 'Seasonal calendar'],
        },
      ],
      loopConnectors: {
        top: 'Daily PPC',
        right: 'Organic rank',
        bottom: 'Launch',
        left: 'Weekly profit review',
      },
      growthEngine: {
        title: 'Growth Engine',
        subtitle: 'Bids, budgets and search terms worked every day for maximum profit',
      },
      dailyPpc: {
        eyebrow: 'DAILY PPC',
        heading: 'How our PPC grows your revenue and profit',
        pillars: [
          {
            number: '1',
            title: 'Goals by product',
            description:
              'We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit.',
          },
          {
            number: '2',
            title: 'Ads that build organic rank',
            description:
              'Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales.',
          },
          {
            number: '3',
            title: 'Worked every day',
            description:
              'A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week.',
          },
          {
            number: '4',
            title: 'Scale profitable products',
            description:
              'Budget moves to the products and keywords with room to grow, and new products launch with ads ready.',
          },
        ],
      },
    },

    // Section 10 :- Olifant AI
    olifantAi: {
      lineSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg',
      eyebrow: 'OLIFANT AI',
      heading: 'Every bid and budget change is backed by data and made by a specialist',
      subtext:
        'Olifant AI reads your ad data next to your stock levels each day, so budget follows the flavors that are in stock and selling. Our specialists make the changes.',
      topLayer: {
        label: 'Tech',
        description: 'Daily keyword and order data',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
        imageAlt: 'Olifant AI block showcase',
      },
      middleLayer: {
        calloutText: 'You are here!',
        arrowSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
        imageAlt: 'Client position in Olifant AI process',
      },
      bottomLayer: {
        label: 'Talent',
        description: 'Specialists act the same day',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
        imageAlt: 'Olifant team bridging between client and tech',
      },
      mobileRows: [
        {
          id: 'mobile-tech',
          title: 'Tech',
          subtitle: 'Daily keyword and order data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
          imageAlt: 'Olifant AI block showcase',
          highlighted: false,
        },
        {
          id: 'mobile-you',
          title: 'You are here',
          subtitle: 'Your brand, your goals and your data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
          imageAlt: 'Client position in Olifant AI process',
          highlighted: true,
        },
        {
          id: 'mobile-talent',
          title: 'Talent',
          subtitle: 'Specialists act the same day',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
          imageAlt: 'Olifant team bridging between client and tech',
          highlighted: false,
        },
      ],
    },

    // Section 12 :- Team
    team: {
      eyebrow: 'YOUR TEAM',
      heading: 'Meet our Amazon team',
      subtext:
        'A full team runs your food account: an account manager working with ads, listing, design, video and catalog specialists, led by people with 7+ years on Amazon.',
      members: [
        {
          id: 'account-manager',
          title: 'Account manager',
          description:
            'Your main contact. Tracks stock and shelf life with you, runs the monthly TACoS review and books promotions.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Account manager illustration',
          flip: false,
        },
        {
          id: 'ppc-specialists',
          title: 'PPC specialists',
          description:
            'Research flavor and diet searches and move budget to what is in stock.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp',
          imageAlt: 'PPC specialists illustration',
          flip: false,
        },
        {
          id: 'listing-specialists',
          title: 'Listing specialists',
          description:
            'Write the flavor, ingredient and allergen details shoppers look for, with sizes and packs grouped.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp',
          imageAlt: 'Listing specialists illustration',
          flip: false,
        },
        {
          id: 'designers',
          title: 'Designers',
          description:
            'Build nutrition, flavor and bundle images, A+ and the Brand Store.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp',
          imageAlt: 'Designers illustration',
          flip: false,
        },
        {
          id: 'video-editors',
          title: 'Video editors',
          description:
            'Edit recipe, serving and unboxing videos for listings and ads.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp',
          imageAlt: 'Video editors illustration',
          flip: false,
        },
        {
          id: 'catalog-account-health',
          title: 'Catalog and account health',
          description:
            'Handle grocery approval, shelf-life dates, meltable seasons and variety pack setup.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Catalog and account health illustration',
          flip: true,
        },
      ],
    },

    // Section 13 :- Why Us
    whyUs: {
      eyebrow: 'WHY US',
      heading: 'Why work with Olifant Digital',
      subtext: 'What you get when we work together.',
      pillars: [
        {
          id: 'food-results',
          title: 'Food results',
          description:
            'MatchaBar added $114K in monthly Amazon revenue and Balanced Tiger grew 171% in 2 months.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg',
          iconAlt: 'Food results icon',
        },
        {
          id: 'stock-stays-live',
          title: 'Stock that stays live',
          description:
            'Shelf life, meltable seasons and restock planned before stock runs out.',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: 'Stock icon',
        },
        {
          id: 'bigger-baskets',
          title: 'Bigger baskets',
          description: 'Bundles and variety packs that lift order value.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg',
          iconAlt: 'Bigger baskets icon',
        },
        {
          id: 'repeat-revenue',
          title: 'Repeat revenue planned',
          description:
            'Subscribe & Save and promotions for products bought every week.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg',
          iconAlt: 'Repeat revenue icon',
        },
      ],
      comparison: {
        heading: 'How Olifant Digital compares',
        caption: 'Olifant Digital vs a general Amazon agency vs doing it yourself',
        swipeHint: 'Swipe to compare →',
        columns: [
          { key: 'olifant', label: 'Olifant Digital', highlight: true },
          { key: 'agency', label: 'A general Amazon agency', highlight: false },
          { key: 'diy', label: 'Doing it yourself', highlight: false },
        ],
        rows: [
          {
            id: 'food-brands',
            feature: 'Food brands we run',
            values: {
              olifant: 'Running ads on Amazon.com today',
              agency: 'Depends on the agency',
              diy: 'Just yours',
            },
          },
          {
            id: 'shelf-life',
            feature: 'Shelf life',
            values: {
              olifant: 'Planned against FBA rules',
              agency: 'Often outside scope',
              diy: 'Often checked at FBA check-in',
            },
          },
          {
            id: 'meltable-season',
            feature: 'Meltable season',
            values: {
              olifant: 'Stock built before the window closes',
              agency: 'Depends on the agency',
              diy: 'Out of stock all summer',
            },
          },
          {
            id: 'keywords',
            feature: 'Keywords',
            values: {
              olifant: 'Flavor, diet and use searches mapped per flavor',
              agency: 'Mostly head terms',
              diy: 'Your own keyword list',
            },
          },
          {
            id: 'ad-budget',
            feature: 'Ad budget',
            values: {
              olifant: 'Paused before stockouts, judged on reorders',
              agency: 'Spent until stock runs out',
              diy: 'Left on through stockouts',
            },
          },
          {
            id: 'basket-size',
            feature: 'Basket size',
            values: {
              olifant: 'Variety packs and bundles',
              agency: 'Sometimes',
              diy: 'One unit per order',
            },
          },
          {
            id: 'repeat-orders',
            feature: 'Repeat orders',
            values: {
              olifant: 'Subscribe & Save and promotions',
              agency: 'Depends on the agency',
              diy: 'Set up when there is time',
            },
          },
          {
            id: 'gift-peaks',
            feature: 'Gift peaks',
            values: {
              olifant: 'Stock and ads planned months ahead',
              agency: 'Depends on the agency',
              diy: 'Planned close to the date',
            },
          },
        ],
      },
    },

    // Section 14 :- CTA
    cta: {
      heading: 'How working with us starts',
      subtext:
        'You see the stock plan, the bundles we would build and the ad budget before you sign anything.',
      steps: [
        {
          id: 'step-1',
          number: '1',
          title: 'Share your products',
          description:
            'Flavors, sizes, shelf life and how you ship today, plus your goals for Amazon.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
          badgeAlt: 'step one',
        },
        {
          id: 'step-2',
          number: '2',
          title: 'See the food plan',
          description:
            'A stock and meltable calendar, bundle ideas, the keyword plan and the ad budget.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
          badgeAlt: 'step two',
        },
        {
          id: 'step-3',
          number: '3',
          title: 'Meet the team',
          description:
            'A call with the people who would run your food account, then a start date.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
          badgeAlt: 'step three',
        },
      ],
      guarantee:
        'If performance does not improve in 60 days, we refund our management fees.',
    },

    // Section 15 :- Related
    related: {
      eyebrow: 'RELATED SERVICES',
      servicesHeading: 'Amazon services for food and beverage brands',
      services: [
        {
          id: 'ppc-management',
          title: 'Amazon PPC Management',
          description: 'Campaigns built on long-tail terms and paused before stock runs out.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-ppc-management',
        },
        {
          id: 'inventory-management',
          title: 'Amazon Inventory Management',
          description: 'Days of stock, reorder priorities and ads that follow stock.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-inventory-management',
        },
        {
          id: 'listing-optimization',
          title: 'Listing Optimization',
          description: 'Titles, bullets, images and A+ written from search data.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-listing-optimization',
        },
      ],
      guidesHeading: 'Guides for food and beverage brands on Amazon',
      guides: [
        {
          id: 'how-to-sell-food',
          badge: 'GUIDE',
          title: 'How to sell food and beverage on Amazon',
          description:
            'Approval, listings, compliance and Subscribe & Save for consumable brands.',
          ctaLabel: 'Read the guide',
          to: '/blog/how-to-sell-food-and-beverage-on-amazon',
        },
        {
          id: 'subscribe-and-save-pantry',
          badge: 'GUIDE',
          title: 'Subscribe & Save for pantry products',
          description:
            'Which snacks and drinks suit a subscription, and which coupon gets shoppers to sign up.',
          ctaLabel: 'Read the guide',
          to: '/blog/amazon-subscribe-and-save',
        },
        {
          id: 'best-agencies-food',
          badge: 'COMPARISON',
          title: 'Best Amazon agencies for food and beverage brands',
          description:
            'Agencies compared on Subscribe & Save, claims compliance and TACoS.',
          ctaLabel: 'Read the comparison',
          to: '/blog/best-amazon-agencies-for-food-and-beverage-brands',
        },
      ],
      otherIndustries: {
        label: 'Other industries we run',
        items: [
          { id: 'home-kitchen', label: 'Home & Kitchen', to: '/industries/home-kitchen' },
          { id: 'fashion-accessories', label: 'Fashion & Accessories', to: '/industries/fashion-accessories' },
          { id: 'supplements', label: 'Supplements & Health', to: '/industries/supplements' },
          { id: 'electronics', label: 'Electronics & Tech', to: '/industries/electronics' },
          { id: 'pet', label: 'Pet Products', to: '/industries/pet' },
          { id: 'baby-kids', label: 'Baby & Kids', to: '/industries/baby-kids' },
          { id: 'sports-outdoors', label: 'Sports & Outdoors', to: '/industries/sports-outdoors' },
          { id: 'beauty-personal-care', label: 'Beauty & Personal Care', to: '/industries/beauty-personal-care' },
          { id: 'all-industries', label: 'All industries', to: '/industries', highlight: true },
        ],
      },
    },

    // Section 16 :- FAQ
    faq: {
      heading: 'Frequently asked questions',
      subtext:
        'Don’t see your question? We’ll cover it during your free Amazon marketing plan.',
      items: [
        {
          id: 'what-agency-does',
          question: 'What does an Amazon agency for food and beverage brands do?',
          answer:
            'For food and beverage CPG brands, an Amazon agency plans stock around shelf life and meltable seasons, builds bundles and Subscribe & Save, runs ads on long-tail flavor and diet terms and keeps listings and account health in order. We report profit per product as TACoS each month.',
        },
        {
          id: 'work-with-food-today',
          question: 'Do you work with food brands on Amazon today?',
          answer:
            'Yes. We run Amazon for food and beverage brands every day. MatchaBar added $114K in monthly Amazon revenue and doubled its order value, and Balanced Tiger grew protein bar revenue 171% in 2 months.',
        },
        {
          id: 'approval-needed',
          question: 'Do I need approval to sell food on Amazon?',
          answer:
            'Some Grocery & Gourmet products need Amazon’s approval before you can list them. Amazon can ask for purchase invoices, a brand authorization letter and compliance documents. We check what your products need before the launch date is set.',
        },
        {
          id: 'shelf-life-fba',
          question: 'How much shelf life does FBA need for food?',
          answer:
            'Amazon wants enough shelf life left to finish the product, plus 90 more days, when it reaches the warehouse. Units within 50 days of expiry are pulled for disposal in North America, so production runs and shipments are timed around both dates.',
        },
        {
          id: 'chocolate-gummies',
          question: 'Can I sell chocolate or gummies through FBA all year?',
          answer:
            'No. Amazon stops taking meltable products in the warm months. In 2026, FBA stopped accepting meltable stock on April 20 and took chocolate back from September 21, so stock has to be built up before the window closes.',
        },
        {
          id: 'acos-higher',
          question: 'Why is ACoS higher for food and beverage brands?',
          answer:
            'Because one order is small and reorders carry the profit. Our food and beverage accounts had a median ACoS of 40.7% in September 2026, against 34.8% across all our accounts, while converting 11.2% of ad clicks against 8.2%. We judge products on TACoS and repeat orders.',
        },
        {
          id: 'subscribe-and-save',
          question: 'Is Subscribe & Save worth it for food and drinks?',
          answer:
            'For coffee, tea, snacks and drinks bought on a routine, usually yes. Subscribers come back without a new click, so the ad cost of winning them spreads over many orders. The catch is stock: a stockout cancels subscriptions, so we plan inventory first.',
        },
        {
          id: 'how-long-results',
          question: 'How long until results for a food brand on Amazon?',
          answer:
            'Targeting fixes can show quickly: Balanced Tiger’s revenue grew 171% in its first 2 months with us. A new flavor or product usually needs one to two months for ads to settle and two to three months for organic rank, with stock in place the whole time.',
        },
        {
          id: 'gift-seasonal',
          question: 'Do you manage gift and seasonal food brands?',
          answer:
            'Yes. We run gift basket and seasonal food brands where most sales come in a few weeks, such as the holidays. Budgets, stock and promotions are planned months before the peak.',
        },
      ],
      sideCard: {
        avatar: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif',
        name: 'Alex Stoykov',
        role: 'CEO @ Olifant Digital',
        heading: 'Planning stock for next season?',
        description:
          'Get a food plan with shelf life, bundles, keywords and the ad budget in one place.',
        buttonLabel: 'Get your free marketing plan',
        to: '/free-marketing-plan?industry=food-beverage',
      },
    },
  },
  
  pet: {
    // Section 1 :- Hero
    slug: 'pet',
    categoryName: 'Pet Products',
    hero: {
      title: 'Amazon Agency for Pet Product Brands',
      subtitle:
        'Olifant Digital runs Amazon for pet care, pet supplement and grooming brands: strategy, PPC, listings, A+ content, stock and account health. Every product gets its own plan, built on profit, repeat purchases and customer lifetime value.',
      ctaTo: '/resources/free-marketing-plan?industry=pet',
      guaranteeText:
        'If performance does not improve in 60 days, we refund our management fees',
    },

    // Section 2 :- Operations
    operations: {
      barTitle: 'Your pet account, run day to day',
      marketplace: 'amazon.com',
      leftLabel: 'What we run for your pet brand',
      capabilities: [
        { id: 'ppc', title: 'PPC', description: 'Per product and animal' },
        { id: 'listings', title: 'Listings', description: 'Problem keywords' },
        { id: 'claims', title: 'Claims', description: 'Pesticide rules checked' },
        { id: 'video-ads', title: 'Video ads', description: 'New customers' },
        { id: 'catalog', title: 'Catalog', description: 'Variations fixed' },
        { id: 'reporting', title: 'Reporting', description: 'TACoS per ASIN' },
      ],
      footprintLabel: 'Our footprint',
      footprintSubtext: 'Pet brands we run on Amazon',
      footprintTags: ['Skin and coat care', 'Grooming', 'Pet supplements'],
      brandsLabel: 'Brands include',
      brands: [{ id: 'coat-defense', name: 'Coat Defense' }],
      resultsLinkText: 'See their results',
      resultsLinkTo: '#brands',
      rightCard: {
        dateLabel: 'Coat Defense, March to September 2026',
        statValue: '11.9%',
        statCaption:
          'TACoS, down from 16.4%, with weekly ad spend 28% lower and new-to-brand orders up',
        listingsTitle: 'Live listings of brands we manage',
        listings: [
          {
            id: 'coat-defense-powder',
            name: 'Coat Defense',
            title: 'Daily Preventative Powder for Medicinal Dog Skin Care, Itchy Skin Relief',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff3d77a384712817a55afa_cs-a0d07b7250e5.webp',
            imgAlt: 'Coat Defense listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B0FDGQ3CCW',
          },
          {
            id: 'coat-defense-bundle',
            name: 'Coat Defense',
            title: 'Flea Comb Bundle: Daily Preventative Powder and Shampoo for Itching',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b02d182ffb7b8c2d363c61c_cs-7f7d9bedc24d.webp',
            imgAlt: 'Coat Defense listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B0B5FJKFFK',
          },
        ],
      },
    },

    // Section 3 :- Key Facts
    keyFacts: {
      heading: 'Key facts for pet brands',
      updatedLabel: 'Updated November 2026',
      reviewerName: 'Alex Stoykov',
      reviewerTitle: 'CEO of Olifant Digital',
      reviewerTo: '/about/alex-stoykov',
      stats: [
        {
          id: 'median-acos',
          value: '52.6%',
          descriptionParts: ['median ACoS on pet accounts (all our accounts: 34.8%)'],
        },
        {
          id: 'median-cpc',
          value: '$1.71',
          descriptionParts: ['median cost per click on pet accounts (all our accounts: $1.80)'],
        },
        {
          id: 'ad-conversion',
          value: '12.1%',
          descriptionParts: ['of pet ad clicks turned into orders, median (all our accounts: 8.2%)'],
        },
        {
          id: 'coat-defense-case',
          value: '16.4% to 11.9%',
          descriptionParts: [
            'TACoS for ',
            { label: 'Coat Defense', to: '/case-studies/coat-defense' },
            ' since March 2026, with weekly ad spend 28% lower',
          ],
        },
        {
          id: 'experience',
          value: '7+ years',
          descriptionParts: ['of Amazon experience for each specialist on pet accounts, at an Amazon Ads Partner with 50+ accounts'],
        },
      ],
      sourceText:
        'Source: the pet accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies.',
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: 'SELLING PET PRODUCTS ON AMAZON',
      heading: 'What is different about selling pet products on Amazon',
      subtext:
        'Pet owners search by problem, read reviews closely and reorder for years once something works. Claim and fulfilment rules decide whether the listing stays live.',
      cards: [
        {
          id: 'pesticide-rules',
          badge: 'EPA',
          title: 'Pesticide rules',
          points: [
            'Flea, tick and pest control products need EPA registration',
            'Kill or repel claims can get any product treated as a pesticide',
            'Pesticide attributes and documents filed in before listing',
          ],
        },
        {
          id: 'food-treats-drugs',
          badge: 'FDA',
          title: 'Food, treats and drugs',
          points: [
            'Pet food and treats must meet FDA rules',
            'Claims to treat or prevent a disease fall under animal drug rules',
            'Wording kept to what the label supports',
          ],
        },
        {
          id: 'fulfilment',
          badge: 'DG',
          title: 'Fulfilment',
          points: [
            'Sprays and some liquids can be reviewed as dangerous goods',
            'FBA dangerous goods enrollment where it applies',
            'Reviews lined up before the first shipment',
          ],
        },
        {
          id: 'problem-search',
          badge: 'SRC',
          title: 'Problem search',
          points: [
            'Owners type the problem, like itchy skin or hot spots',
            'Each animal is searched with its own words',
            'Keywords researched per product and per animal',
          ],
        },
        {
          id: 'reorders',
          badge: 'RPT',
          title: 'Reorders',
          points: [
            'Owners stay with a product that works',
            'New-to-brand orders tracked every week',
            'Products judged on TACoS and reorders',
          ],
        },
      ],
      ctaCard: {
        badge: 'PLAN',
        title: 'Not sure your claims are safe?',
        description:
          'Send us your listings. We check claims, campaigns and catalog issues and show you what to fix first.',
        linkText: 'Get your free marketing plan',
        linkTo: '/resources/free-marketing-plan?industry=pet',
      },
      bottomNote:
        'Pesticide, pet food and fulfilment rules as published by Amazon, the EPA and the FDA. Our compliance team checks every listing against them before it goes live.',
    },

    // Section 5 :- Pet Data (same shape as supplementData)
    petData: {
      eyebrow: 'OUR PET DATA',
      heading: 'What our pet accounts on Amazon show',
      subtext:
        'Median results per account from the Amazon.com accounts we manage, September 2026. Pet shoppers convert better than any other category we run, but the AOV is low, so first-order ACoS is generally higher.',
      tableHeaders: {
        category: 'CATEGORY',
        acos: 'MEDIAN ACOS',
        conversion: 'MEDIAN AD CONVERSION',
      },
      rows: [
        {
          id: 'pet-row',
          category: 'Pet brands',
          acosValue: '52.6%',
          acosBarPercent: 80,
          conversionValue: '12.1%',
          conversionBarPercent: 72,
          highlighted: false,
        },
        {
          id: 'all-accounts-row',
          category: 'All categories we manage',
          acosValue: '34.8%',
          acosBarPercent: 55,
          conversionValue: '8.2%',
          conversionBarPercent: 50,
          highlighted: false,
        },
      ],
      footnote: 'Conversion is orders divided by ad clicks, 7-day attribution.',
      fourThingsHeading: 'Four things we see in pet accounts',
      cards: [
        {
          id: 'conversion',
          tag: 'CONVERSION',
          title: 'Pet ads convert well above average.',
          description:
            '12.1% of pet ad clicks became orders, against 8.2% across our accounts, the highest of any category we manage.',
        },
        {
          id: 'acos',
          tag: 'ACOS',
          title: 'First-order ACoS looks expensive.',
          description:
            '52.6% median ACoS against 34.8%. On products owners reorder, that is often what a repeat customer costs.',
        },
        {
          id: 'order-value',
          tag: 'ORDER VALUE',
          title: 'Low AOV, loyal buyers.',
          description:
            'A median order of $26.98 against $43.62. The value is in the second, third and tenth order.',
        },
        {
          id: 'clicks',
          tag: 'CLICKS',
          title: 'Clicks cost about average.',
          description:
            'A median CPC of $1.71 against $1.80. The difference comes from what a customer is worth over time.',
        },
      ],
      fourThingsNote: 'Pet ad cost is judged against order value and lifetime value.',
    },

    // Section 6 :- Brand Results
brandResults: {
    eyebrow: 'Pet results',
    heading: 'A pet brand we run on Amazon',
    subtext:
      'An 8-figure skin and coat care brand for dogs and horses, with loyal buyers and ad spend going to search terms that did not convert.',
    featuredRow: {
      variant: 'brand-and-quote',
      brandCard: {
        id: 'coat-defense',
        name: 'Coat Defense',
        subtitle: 'Skin and coat care · dogs and horses',
        marketplace: 'US',
        statValue: '16.4% to 11.9%',
        statLabel: 'TACoS since March 2026, with weekly ad spend 35% lower',
        description:
          'Waste cut in week one, budget moved to top of search, every dog and horse product given its own campaigns, catalog fixed and listings rebuilt. ROAS went from 3.86x to 5.03x.',
        caseStudyTo: '/case-studies/coat-defense',
        caseStudyLabel: 'Case study',
        amazonUrl: 'https://www.amazon.com/stores/CoatDefense/page/DBB46E99-5CFD-44DE-A061-2FB78E8FAF6C',
        amazonLabel: 'View on Amazon',
        images: [
          {
            id: 'cd-1',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff3d7877e8487f07c01a23_cs-f518e63dfa84.webp',
            alt: 'Coat Defense Preventative Powder with cat and dog',
          },
          {
            id: 'cd-2',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff3d531359fb360390584e_cs-f347a64d7983.webp',
            alt: 'Coat Defense Dog Shampoo and Preventative Powder',
          },
        ],
      },
      quoteCard: {
        id: 'vince-polentes',
        quote:
          'Olifant Digital has our Amazon account in great hands. Our ACoS came down month after month while we spent less, and their team catches listing, inventory and catalog issues before we have to ask.',
        name: 'Vince Polentes',
        role: 'CEO at Coat Defense',
        avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a0209db9eefc4208617df57_vince_polentes_coat_defence_3x.webp',
      },
    },
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'top-of-search-stat',
          variant: 'light',
          eyebrow: 'TOP OF SEARCH',
          statValue: '16.1%',
          description: 'ACoS within six weeks, down from 22.0%, the best in the account’s history',
        },
        {
          id: 'ppc-cta',
          variant: 'dark',
          title: 'Want your account split by product?',
          linkText: 'See PPC Management',
          linkTo: '/services/amazon-ppc-management',
        },
      ],
      footnote:
        "Product images from each brand's live Amazon listings. Figures and quotes from each brand's published case study.",
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Where pet brands lose money on Amazon',
      subtext: 'Four patterns we see most, and the change we make for each.',
      items: [
        {
          id: 'no-ppc-plan',
          title: 'No PPC plan per product',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The whole range runs through a few shared campaigns. Spend goes up, and nobody can say which product makes money.',
            body: 'Every product has its own margin, price and buyers, so one target for the whole portfolio overspends on some products and underfunds others.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We build the PPC plan product by product.',
            body: 'Campaigns organized by product, a goal for each (scale, hold ACoS or push for more profit) and a weekly view of profit per product. Coat Defense’s TACoS fell from 16.4% to 11.9%.',
          },
          card: {
            cardTitle: 'Good spend, made visible',
            badge: 'COAT DEFENSE',
            leftColHeader: 'METRIC',
            rightColHeader: 'MARCH 2026 TO NOW',
            rows: [
              { left: 'TACoS', right: '16.4% to 11.9%' },
              { left: 'ACoS', right: '28.9% to 19.9%' },
              { left: 'ROAS', right: '3.86x to 8.33x' },
              { left: 'Weekly ad spend', right: '28% lower' },
              { left: 'New-to-brand orders', right: '23% in one record week' },
            ],
            note: 'From the Coat Defense Amazon case study.',
            footer: {
              title: 'Every product judged on TACoS.',
              subtitle: 'Budgets and bids run by our PPC team.',
              linkText: 'Read the case study',
              linkTo: '/case-studies/coat-defense',
            },
          },
        },
        {
          id: 'claims-flag-listing',
          title: 'Claims that flag the listing',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A shampoo or spray says it kills fungus or repels fleas, and Amazon blocks the listing until it is reviewed.',
            body: 'Words about killing or repelling pests can get a product treated as a pesticide, which needs an EPA registration number or a valid exemption. Pet food and treats fall under FDA rules.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We check every claim before it goes live.',
            body: 'Titles, bullets, images and A+ written to the claims your label supports, with the pesticide attributes filed in where they apply.',
          },
          card: {
            cardTitle: 'Words Amazon may flag',
            badge: 'PET LISTING CLAIMS',
            leftColHeader: 'CLAIM',
            rightColHeader: 'WHAT IT CAN TRIGGER',
            rows: [
              { left: 'Kills or repels fleas and ticks', right: 'EPA registration or a valid exemption' },
              { left: 'Kills fungus or bacteria', right: 'Review as a pesticide claim' },
              { left: 'Treats or cures a condition', right: 'Animal drug rules' },
              { left: 'Food and treats', right: 'FDA pet food rules' },
              { left: 'Soothes, cleans, conditions', right: 'Care claims your label supports' },
            ],
            note: 'Examples. Your label and regulatory adviser decide the final wording.',
            footer: {
              title: 'Claims checked before a listing goes live.',
              subtitle: 'Written by our listing team.',
              linkText: 'See Listing Optimization',
              linkTo: '/services/amazon-listing-optimization',
            },
          },
        },
        {
          id: 'first-order-only',
          title: 'Paying for the first order only',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The brand cuts ads when ACoS passes 50%, and new customers stop coming in.',
            body: 'Pet owners reorder for years once a product works. Judged on the first order alone, the campaigns that find new buyers look like losses.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We judge new-customer ads on the months, not the first order.',
            body: 'New-to-brand orders tracked every week, video ads built to reach new buyers and TACoS used as the main target. One record week brought Coat Defense 23% more new-to-brand orders.',
          },
          card: {
            cardTitle: 'Where the pet ad budget goes',
            badge: 'PER PRODUCT',
            leftColHeader: 'GOAL',
            rightColHeader: 'WHAT WE SET UP',
            rows: [
              { left: 'Problem searches', right: 'Itchy skin, hot spots, rash' },
              { left: 'Competitor pages', right: 'Ads on similar products' },
              { left: 'Video ads', right: 'Reach new pet owners' },
              { left: 'Placements', right: 'Top of search first' },
              { left: 'Reorders', right: 'Subscribe & Save where it fits' },
            ],
            note: 'Set per product after the audit.',
            footer: {
              title: 'New buyers who keep coming back.',
              subtitle: 'Set up by our PPC team.',
              linkText: 'See PPC Management',
              linkTo: '/services/amazon-ppc-management',
            },
          },
        },
        {
          id: 'pausing-keywords',
          title: 'Pausing keywords that build rank',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A problem keyword like dog joint supplement runs above target and gets paused. The product drops on that search, and new customers stop finding it.',
            body: 'Pet owners reorder for years, so the first order rarely shows the real return. Organic rank brings new customers without paying for every click.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We judge every keyword on profit and organic rank.',
            body: 'Revenue and profit checked per keyword, rank tracked per product on the main problem searches, keywords that grow rank kept live at a higher ACoS, TACoS as the measure, and the same terms used in titles, bullets and A+.',
          },
          card: {
            cardTitle: 'Before a problem keyword is paused',
            badge: 'PER KEYWORD',
            leftColHeader: 'SIGNAL',
            rightColHeader: 'WHAT WE LOOK AT',
            rows: [
              { left: 'Ad ACoS', right: 'Above or below target' },
              { left: 'Organic rank', right: 'Up, flat or down' },
              { left: 'Organic sales', right: 'Orders without an ad click' },
              { left: 'TACoS', right: 'Ad spend against all sales' },
              { left: 'Decision', right: 'Keep, lower the bid or pause' },
            ],
            note: 'Reviewed every week, with rank tracking.',
            footer: {
              title: 'Rank turns one paid click into years of orders.',
              subtitle: 'Organic rank built on the same searches as your ads.',
              linkText: 'See Amazon SEO',
              linkTo: '/services/amazon-seo',
            },
          },
        },
      ],
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading: 'Dog, cat and horse care brands, run by people who know how owners buy',
      subtext:
        'Brands we run include Coat Defense, an 8-figure skin and coat care brand for dogs and horses, with every dog and horse product on its own campaigns.',
      stats: [
        { id: 'client-revenue', value: '$100M+', label: 'Annual client revenue we manage' },
        { id: 'accounts-managed', value: '50+', label: 'Amazon accounts managed' },
        { id: 'years-experience', value: '7+', label: 'Years on Amazon, every specialist' },
        { id: 'client-retention', value: '98%', label: 'Client retention rate' },
      ],
    },

    // Section 9 :- Process
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Your first 90 days with our Amazon team',
      subtext:
        'We audit the whole account first, organize the PPC by product and fix the listings, then grow new customers who reorder.',
      setupTag: 'FIRST: AUDIT AND SETUP',
      setupSteps: [
        {
          number: '1',
          title: 'Full account audit',
          description:
            'PPC, ACoS, TACoS, profit per product, stock, catalog and listings reviewed before anything changes.',
          includedLabel: "What's included:",
          bullets: ['PPC and profit', 'Stock and listing', 'Listing claims'],
        },
        {
          number: '2',
          title: 'Build a PPC plan per product',
          description:
            'Search terms that spend without profitable orders are cut. Then each product gets its own campaigns, budget and goal: hold ACoS or push for more profit.',
          includedLabel: "What's included:",
          bullets: ['Negative keywords', 'Campaigns per product', 'Goals per product'],
        },
      ],
      loopTag: 'THEN: LISTINGS, ADS, LAUNCH AND SCALE',
      loopSteps: [
        {
          number: '3',
          title: 'Fix the catalog',
          description:
            'Bad variations merged, flagged images replaced and stores checked against Amazon’s pesticide and pet food rules.',
          includedLabel: "What's included:",
          bullets: ['Variation merge', 'Image fixes', 'Claim fixes'],
        },
        {
          number: '4',
          title: 'Rewrite the listings',
          description:
            'Titles, bullets and A+ built around the problems owners search for and the questions they ask before buying.',
          includedLabel: "What's included:",
          bullets: ['Problem keywords', 'A+ content', 'Owner questions answered'],
        },
        {
          number: '5',
          title: 'Win new customers and organic rank',
          description:
            'Video ads, competitor pages and top-of-search placements bring in buyers who reorder, and keywords that lift organic rank stay funded.',
          includedLabel: "What's included:",
          bullets: ['Video ads', 'Competitor targeting', 'Organic rank tracking'],
        },
        {
          number: '6',
          title: 'Grow at a profitable TACoS',
          description:
            'Budgets rise where TACoS holds, seasonal problems are planned months ahead and new products launch into a proven structure.',
          includedLabel: "What's included:",
          bullets: ['TACoS per ASIN', 'Seasonal plan', 'New product launches'],
        },
      ],
      loopConnectors: {
        top: 'Daily PPC',
        right: 'Organic rank',
        bottom: 'Launch',
        left: 'Weekly profit review',
      },
      growthEngine: {
        title: 'Growth Engine',
        subtitle: 'Bids, budgets and search terms worked every day for maximum profit',
      },
      dailyPpc: {
        eyebrow: 'DAILY PPC',
        heading: 'How our PPC grows your revenue and profit',
        pillars: [
          { number: '1', title: 'Goals by product', description: 'We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit.' },
          { number: '2', title: 'Ads that build organic rank', description: 'Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales.' },
          { number: '3', title: 'Worked every day', description: 'A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week.' },
          { number: '4', title: 'Scale profitable products', description: 'Budget moves to the products and keywords with room to grow, and new products launch with ads ready.' },
        ],
      },
    },

    // Section 10 :- Olifant AI
    olifantAi: {
      lineSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg',
      eyebrow: 'OLIFANT AI',
      heading: 'Every bid and budget change is backed by data and made by a specialist',
      subtext:
        'Olifant AI checks your pet ad data every day by product and by animal, so a campaign that stops paying shows up the next morning. Specialists decide what to cut and what to scale.',
      topLayer: {
        label: 'Tech',
        description: 'Daily keyword and order data',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
        imageAlt: 'Olifant AI block showcase',
      },
      middleLayer: {
        calloutText: 'You are here!',
        arrowSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
        imageAlt: 'Client position in Olifant AI process',
      },
      bottomLayer: {
        label: 'Talent',
        description: 'Specialists act the same day',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
        imageAlt: 'Olifant team bridging between client and tech',
      },
      mobileRows: [
        {
          id: 'mobile-tech',
          title: 'Tech',
          subtitle: 'Daily keyword and order data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
          imageAlt: 'Olifant AI block showcase',
          highlighted: false,
        },
        {
          id: 'mobile-you',
          title: 'You are here',
          subtitle: 'Your brand, your goals and your data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
          imageAlt: 'Client position in Olifant AI process',
          highlighted: true,
        },
        {
          id: 'mobile-talent',
          title: 'Talent',
          subtitle: 'Specialists act the same day',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
          imageAlt: 'Olifant team bridging between client and tech',
          highlighted: false,
        },
      ],
    },

    // Section 11 :- Founders (no separate founders section was visible in the screenshots;
    // this reuses the Coat Defense quote. Remove <PlaybookFounders /> from pet.jsx if the real page has none.)
    founders: {
      eyebrow: 'IN THEIR WORDS',
      heading: 'Hear it from the founders',
      subtext: 'Owners of pet brands on working with the team that runs their Amazon accounts.',
      items: [
        {
          id: 'coat-defense-ceo',
          quote:
            'Olifant Digital has our Amazon account in great hands. Our ACoS came down month after month while we spent less, and their team catches listing, inventory and catalog issues before we have to ask.',
          name: 'Vimar Palunikov',
          role: 'CEO at Coat Defense',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add324cec8be73932175866_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition.webp',
          linkText: 'Read the case study',
          linkTo: '/case-studies/coat-defense',
        },
      ],
    },

    // Section 12 :- Team
    team: {
      eyebrow: 'YOUR TEAM',
      heading: 'Meet our Amazon team',
      subtext:
        'A full team runs your pet brand on Amazon and tells you what was cut, what was scaled and why, led by specialists with 7+ years on Amazon.',
      members: [
        {
          id: 'account-manager',
          title: 'Account manager',
          description: 'Your main contact. Owns the plan, reports TACoS per ASIN and flags listing, stock and catalog issues early.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Account manager illustration',
          flip: false,
        },
        {
          id: 'ppc-specialists',
          title: 'PPC specialists',
          description: 'Split campaigns by animal and product, build video and competitor campaigns and cut waste weekly.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp',
          imageAlt: 'PPC specialists illustration',
          flip: false,
        },
        {
          id: 'listing-specialists',
          title: 'Listing specialists',
          description: 'Research problem keywords and keep claims within Amazon’s pet product rules.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp',
          imageAlt: 'Listing specialists illustration',
          flip: false,
        },
        {
          id: 'designers',
          title: 'Designers',
          description: 'Create images that show the pet with the product, plus A+ and Brand Store pages.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp',
          imageAlt: 'Designers illustration',
          flip: false,
        },
        {
          id: 'video-editors',
          title: 'Video editors',
          description: 'Edit pet and creator videos for listings and Sponsored Brands video.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp',
          imageAlt: 'Video editors illustration',
          flip: false,
        },
        {
          id: 'catalog-account-health',
          title: 'Catalog and account health',
          description: 'Watch catalog, stock and listing issues and fix them before sales drop.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Catalog and account health illustration',
          flip: true,
        },
      ],
    },

    // Section 13 :- Why Us
    whyUs: {
      eyebrow: 'WHY US',
      heading: 'Why work with Olifant Digital',
      subtext: 'What you get when we work together.',
      pillars: [
        {
          id: 'pet-results',
          title: 'Pet results',
          description: 'Coat Defense cut TACoS from 16.4% to 11.9% and raised ROAS from 3.86x to 8.33x.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg',
          iconAlt: 'Pet results icon',
        },
        {
          id: 'built-per-product',
          title: 'Built per product',
          description: 'Campaigns, budgets and a goal set for each product.',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: 'Built per product icon',
        },
        {
          id: 'claims-checked',
          title: 'Claims checked',
          description: 'Pesticide, pet food and drug claim rules checked before a listing goes live.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg',
          iconAlt: 'Claims checked icon',
        },
        {
          id: 'new-buyers-counted',
          title: 'New buyers counted',
          description: 'Ads judged on new-to-brand orders and reorders.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg',
          iconAlt: 'New buyers icon',
        },
      ],
      comparison: {
        heading: 'How Olifant Digital compares',
        caption: 'Olifant Digital vs a general Amazon agency vs doing it yourself',
        swipeHint: 'Swipe to compare →',
        columns: [
          { key: 'olifant', label: 'Olifant Digital', highlight: true },
          { key: 'agency', label: 'A general Amazon agency', highlight: false },
          { key: 'diy', label: 'Doing it yourself', highlight: false },
        ],
        rows: [
          { id: 'pet-brands', feature: 'Pet brands we run', values: { olifant: 'Running ads on Amazon.com', agency: 'Depends on the agency', diy: 'Only yours' } },
          { id: 'campaign-structure', feature: 'Campaign structure', values: { olifant: 'Per product and per animal', agency: 'One structure for all', diy: 'The original setup' } },
          { id: 'claims', feature: 'Claims', values: { olifant: 'Checked for pesticide and drug wording', agency: 'Rarely checked', diy: 'Checked after a listing is blocked' } },
          { id: 'keywords', feature: 'Keywords', values: { olifant: 'The problems owners search for', agency: 'Category head terms', diy: 'Brand and product names' } },
          { id: 'success-measure', feature: 'Success measure', values: { olifant: 'TACoS and new-to-brand orders', agency: 'ACoS', diy: 'Total sales' } },
          { id: 'new-customers', feature: 'New customers', values: { olifant: 'Video and competitor ads', agency: 'Sometimes', diy: 'Left to organic' } },
          { id: 'catalog', feature: 'Catalog', values: { olifant: 'Variations merged, flagged images fixed', agency: 'Depends on the agency', diy: 'Fixed when Amazon flags it' } },
          { id: 'reporting', feature: 'Reporting', values: { olifant: 'What was cut and scaled, and why', agency: 'Monthly dashboard', diy: 'Seller Central reports' } },
        ],
      },
    },

    // Section 14 :- CTA
    cta: {
      heading: 'How working with us starts',
      subtext:
        'Before anything is signed, you see the waste we would cut first, how we would split the account and the budget we suggest.',
      steps: [
        {
          id: 'step-1',
          number: '1',
          title: 'Tell us about your products',
          description: 'Which animals, which products, your best sellers and your margins.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
          badgeAlt: 'step one',
        },
        {
          id: 'step-2',
          number: '2',
          title: 'Get the pet plan',
          description: 'The audit, the campaign split by product and animal, the claims check and the ad budget.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
          badgeAlt: 'step two',
        },
        {
          id: 'step-3',
          number: '3',
          title: 'Meet your team',
          description: 'A call with the account manager and specialists who would run your account, then a start date.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
          badgeAlt: 'step three',
        },
      ],
      guarantee: 'If performance does not improve in 60 days, we refund our management fees.',
    },

    // Section 15 :- Related
    related: {
      eyebrow: 'RELATED SERVICES',
      servicesHeading: 'Amazon services for pet brands',
      services: [
        {
          id: 'ppc-management',
          title: 'Amazon PPC Management',
          description: 'Campaigns per product, video ads and competitor targeting, managed daily.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-ppc-management',
        },
        {
          id: 'listing-optimization',
          title: 'Listing Optimization',
          description: 'Titles, bullets, images and A+ built on the problems owners search for.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-listing-optimization',
        },
        {
          id: 'account-health',
          title: 'Amazon Account Health',
          description: 'Blocked listings, claim flags and policy warnings handled fast.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-account-health',
        },
      ],
      guidesHeading: 'Guides for pet brands on Amazon',
      guides: [
        {
          id: 'pet-advertising',
          badge: 'GUIDE',
          title: 'Amazon advertising for pet products',
          description: 'The strategy behind a pet account we run: TACoS, ACoS and the search terms that work.',
          ctaLabel: 'Read the guide',
          to: '/blog/amazon-advertising-for-pet-products',
        },
        {
          id: 'subscribe-save-pet',
          badge: 'GUIDE',
          title: 'Subscribe & Save for pet owners',
          description: 'Food, treats and care products bought on a schedule, and the discount that keeps them coming back.',
          ctaLabel: 'Read the guide',
          to: '/blog/subscribe-and-save-for-pet-owners',
        },
        {
          id: 'best-agencies-pet',
          badge: 'COMPARISON',
          title: 'Best Amazon agencies for pet brands',
          description: 'Agencies compared on TACoS reporting, Subscribe & Save and claim compliance.',
          ctaLabel: 'Read the comparison',
          to: '/blog/best-amazon-agencies-for-pet-brands',
        },
      ],
      otherIndustries: {
        label: 'Other industries we run',
        items: [
          { id: 'sports-outdoors', label: 'Sports & Outdoors', to: '/industries/sports-outdoors' },
          { id: 'fashion-accessories', label: 'Fashion & Accessories', to: '/industries/fashion-accessories' },
          { id: 'food-beverage', label: 'Food & Beverage', to: '/industries/food-beverage' },
          { id: 'home-kitchen', label: 'Home & Kitchen', to: '/industries/home-kitchen' },
          { id: 'baby-kids', label: 'Baby & Kids', to: '/industries/baby-kids' },
          { id: 'supplements', label: 'Supplements & Health', to: '/industries/supplements' },
          { id: 'electronics', label: 'Electronics & Tech', to: '/industries/electronics' },
          { id: 'beauty-personal-care', label: 'Beauty & Personal Care', to: '/industries/beauty-personal-care' },
          { id: 'all-industries', label: 'All industries', to: '/industries', highlight: true },
        ],
      },
    },

    // Section 16 :- FAQ
    faq: {
      heading: 'Frequently asked questions',
      subtext: 'Don’t see your question? We’ll cover it during your free Amazon marketing plan.',
      items: [
        {
          id: 'what-agency-does',
          question: 'What does an Amazon agency for pet brands do?',
          answer:
            'It runs the Amazon channel for pet products end to end: Sponsored Ads split by product and animal, listings written around the problems owners search for, claims checked against Amazon’s pesticide and pet food rules, catalog fixes and account health. We report TACoS per ASIN so you can see profit per product.',
        },
        {
          id: 'work-with-pet-today',
          question: 'Do you manage pet brands on Amazon today?',
          answer:
            'Yes. We run Amazon for pet brands every day, among them Coat Defense, an 8-figure skin and coat care brand for dogs and horses. Since March 2026, its TACoS fell from 16.4% to 11.9% with weekly ad spend down 28%.',
        },
        {
          id: 'why-acos-high',
          question: 'Why is ACoS high for pet products on Amazon?',
          answer:
            'Because the first order is small and the reorder carries the profit. Our pet accounts had a median order of $26.98 and a median ACoS of 52.6% in September 2026, against $43.62 and 34.8% across all our accounts. They also converted 12.1% of ad clicks, the highest of any category we manage.',
        },
        {
          id: 'epa-registration',
          question: 'Do flea and tick products need EPA registration to sell on Amazon?',
          answer:
            'Yes. Amazon lists flea, tick and pest control products as needing EPA registration, and a product that claims to kill or repel pests can be treated as a pesticide even when it is not one. The listing then needs the EPA registration number or a valid exemption.',
        },
        {
          id: 'pet-food-rules',
          question: 'What rules apply to pet food and treats on Amazon?',
          answer:
            'Pet food and treats have to meet FDA rules, and a product that claims to treat or prevent a disease is regulated as an animal drug. We keep listings to what your label supports; your regulatory adviser confirms the final wording.',
        },
        {
          id: 'advertise-pet-product',
          question: 'How do you advertise a pet product on Amazon?',
          answer:
            'We split problem-based searches, such as itchy skin or hot spots, run ads on competitor product pages, use video to bring in new customers and push budget to top of search where it converts. Each product and animal gets its own campaign.',
        },
        {
          id: 'judge-on-acos',
          question: 'Should a pet brand judge Amazon ads on ACoS?',
          answer:
            'Not on its own. Owners reorder a product that works for years, so one order rarely pays back the click. We track new-to-brand orders and TACoS. A campaign at a high ACoS can still be the most profitable one if it brings in buyers who reorder.',
        },
        {
          id: 'how-long-results',
          question: 'How long until results for a pet brand on Amazon?',
          answer:
            'Waste cuts show in the first weeks: Coat Defense’s top-of-search ACoS fell from 22.0% to 16.1% within six weeks. New products need a month or two of ad data before bids settle, and organic rank follows.',
        },
        {
          id: 'launch-new-pet-product',
          question: 'Can you launch a new pet product on Amazon?',
          answer:
            'Yes. A new product gets its own campaigns, keywords from the problems it solves, video ads and Vine for the first reviews. When Coat Defense added a new dog powder, it had its own campaigns and budget from the start.',
        },
      ],
      sideCard: {
        avatar: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif',
        name: 'Alex Stoykov',
        role: 'CEO @ Olifant Digital',
        heading: 'Selling pet products on Amazon?',
        description: 'Get a plan built on your products, your margins and the problems your customers search for.',
        buttonLabel: 'Get your free marketing plan',
        to: '/free-marketing-plan?industry=pet',
      },
    },
  },
  homeKitchen: {
    // Section 1 :- Hero
    slug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    hero: {
      title: 'Amazon Agency for Home and Kitchen Brands',
      subtitle:
        'Olifant Digital runs Amazon for kitchen tool, home goods and DIY brands: strategy, PPC, listings, A+ content, stock and account health. Each product gets its own ad goal, and listings show buyers why it is worth the price.',
      ctaTo: '/resources/free-marketing-plan?industry=home-kitchen',
      guaranteeText:
        'If performance does not improve in 60 days, we refund our management fees',
    },

    // Section 2 :- Operations
    operations: {
      barTitle: 'Your home and kitchen account, run day to day',
      marketplace: 'amazon.com',
      leftLabel: 'What we run for your home brand',
      capabilities: [
        { id: 'ppc', title: 'PPC', description: 'Goals per product' },
        { id: 'listings', title: 'Listings', description: 'Size and use shown' },
        { id: 'a-plus', title: 'A+', description: 'Comparison charts' },
        { id: 'fees', title: 'Fees', description: 'Size tiers checked' },
        { id: 'stock', title: 'Stock', description: 'Peaks planned ahead' },
        { id: 'reporting', title: 'Reporting', description: 'TACoS per ASIN' },
      ],
      footprintLabel: 'Our footprint',
      footprintSubtext: 'Home and kitchen brands we run on Amazon',
      footprintTags: ['Kitchen tools', 'Home goods', 'Furniture', 'DIY'],
      brandsLabel: 'Brands include',
      brands: [
        { id: 'dreamfarm', name: 'Dreamfarm' },
        { id: 'rainbow-chalk', name: 'Rainbow Chalk' },
      ],
      resultsLinkText: 'See their results',
      resultsLinkTo: '#brands',
      rightCard: {
        dateLabel: 'Dreamfarm, Jan to Sep 2026 vs 2025',
        statValue: '+328%',
        statCaption:
          'UK Amazon sales for the Brisbane kitchen brand, with US sales up 48%',
        listingsTitle: 'Live listings of brands we manage',
        listings: [
          {
            id: 'dreamfarm-1',
            name: 'Dreamfarm',
            title: 'Dreamfarm kitchen tool listing',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2313656191c80aa8ce_cs-c8e13f4b55cc.webp',
            imgAlt: 'Dreamfarm listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B09H6JNY71',
          },
          {
            id: 'dreamfarm-2',
            name: 'Dreamfarm',
            title: 'Dreamfarm kitchen tool listing',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b000c955a35fa65247e43dc_cs-0a5f75cbfd51.webp',
            imgAlt: 'Dreamfarm listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B09H6KQP85',
          },
          {
            id: 'rainbow-chalk-1',
            name: 'Rainbow Chalk',
            title: 'Rainbow Chalk DIY listing',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b02dbafb2b9330280ea7953_cs-e5775041623f.webp',
            imgAlt: 'Rainbow Chalk listing on Amazon',
            amazonUrl: 'https://www.amazon.co.uk/dp/B006MCRIA0',
          },
        ],
      },
    },

    // Section 3 :- Key Facts
    keyFacts: {
      heading: 'Key facts for home and kitchen brands',
      updatedLabel: 'Updated November 2026',
      reviewerName: 'Alex Stoykov',
      reviewerTitle: 'CEO of Olifant Digital',
      reviewerTo: '/about/alex-stoykov',
      stats: [
        {
          id: 'median-acos',
          value: '31.1%',
          descriptionParts: ['median ACoS on home and kitchen accounts (all our accounts: 34.8%)'],
        },
        {
          id: 'median-cpc',
          value: '$1.93',
          descriptionParts: ['median cost per click on home and kitchen accounts (all our accounts: $1.80)'],
        },
        {
          id: 'ad-conversion',
          value: '6.5%',
          descriptionParts: ['of home and kitchen ad clicks turned into orders, median (all our accounts: 8.2%)'],
        },
        {
          id: 'dreamfarm-case',
          value: '+328%',
          descriptionParts: ['UK Amazon sales for Dreamfarm, January to September 2026 against 2025, with US sales up 48%'],
        },
        {
          id: 'experience',
          value: '7+ years',
          descriptionParts: ['of Amazon experience for each specialist on home and kitchen accounts, at an Amazon Ads Partner with 50+ accounts'],
        },
      ],
      sourceText:
        'Source: the home and kitchen accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies.',
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: 'SELLING HOME AND KITCHEN ON AMAZON',
      heading: 'What is different about selling home and kitchen on Amazon',
      subtext:
        'Home and kitchen products cost more, take up more space and sell most in a few weeks of the year. Fees, images and timing decide the margin.',
      cards: [
        {
          id: 'size-tiers-fees',
          badge: 'FEE',
          title: 'Size tiers and fees',
          points: [
            'FBA fees step up with size tier and dimensional weight',
            'Bulky items changed again in 2026',
            'Margin checked per product before ad targets are set',
          ],
        },
        {
          id: 'images-scale',
          badge: 'IMG',
          title: 'Images that show scale',
          points: [
            'Shoppers need size, materials and use in the images',
            'Comparison charts in A+ answer your range',
            'Main images tested in Amazon experiments',
          ],
        },
        {
          id: 'peaks',
          badge: 'PKS',
          title: 'Peaks',
          points: [
            'A large share of yearly sales comes in Q4 and on Prime Day',
            'Stock arrives on Amazon weeks before demand rises',
            'Budgets raised as gifting searches climb',
          ],
        },
        {
          id: 'returns-reviews',
          badge: 'RET',
          title: 'Returns and reviews',
          points: [
            'Return reasons read for listing fixes',
            'Size and damage complaints fed back into the listing',
            'Vine for the first reviews on new products',
          ],
        },
        {
          id: 'seller-vendor',
          badge: 'S/V',
          title: 'Seller and Vendor',
          points: [
            'Seller Central and Vendor Central both supported',
            'Content and catalog kept in line on each',
            'Amazon Ads run for both account types',
          ],
        },
      ],
      ctaCard: {
        badge: 'PLAN',
        title: 'Want your margins checked?',
        description:
          'Send your range. We check fees, listings and ad cost per product and show you where the margin goes.',
        linkText: 'Get your free marketing plan',
        linkTo: '/resources/free-marketing-plan?industry=home-kitchen',
      },
      bottomNote:
        'Fee and fulfilment rules change during the year. We check Amazon’s current fee tables for your products.',
    },

    // Section 5 :- Home Data (same shape as supplementData)
    homeData: {
      eyebrow: 'OUR HOME AND KITCHEN DATA',
      heading: 'What our home and kitchen accounts on Amazon show',
      subtext:
        'Median results per account from the Amazon.com accounts we manage, September 2026. Home and kitchen has the highest AOV of any category we run, and shoppers compare longer before they buy.',
      tableHeaders: {
        category: 'CATEGORY',
        acos: 'MEDIAN ACOS',
        conversion: 'MEDIAN AD CONVERSION',
      },
      rows: [
        {
          id: 'home-row',
          category: 'Home and kitchen brands',
          acosValue: '31.1%',
          acosBarPercent: 52,
          conversionValue: '6.5%',
          conversionBarPercent: 40,
          highlighted: false,
        },
        {
          id: 'all-accounts-row',
          category: 'All categories we manage',
          acosValue: '34.8%',
          acosBarPercent: 58,
          conversionValue: '8.2%',
          conversionBarPercent: 50,
          highlighted: false,
        },
      ],
      footnote: 'Conversion is orders per ad click, 7-day attribution.',
      fourThingsHeading: 'Four things we see in home and kitchen accounts',
      cards: [
        {
          id: 'order-value',
          tag: 'ORDER VALUE',
          title: 'The highest AOV we see.',
          description:
            'A median order of $142.38 against $41.52 across all our accounts. One order covers the cost of many clicks.',
        },
        {
          id: 'conversion',
          tag: 'CONVERSION',
          title: 'Shoppers compare longer.',
          description:
            '6.5% of ad clicks became orders, against 8.2%. Listings have to answer every question before they buy.',
        },
        {
          id: 'clicks',
          tag: 'CLICKS',
          title: 'Clicks cost above average.',
          description:
            'A median CPC of $1.93, above the $1.80 average. Broad terms bring in clicks that are browsing, and those clicks add up.',
        },
        {
          id: 'acos',
          tag: 'ACOS',
          title: 'ACoS still below average.',
          description:
            '31.1% median ACoS against 34.8%. High order values cover the click and keep the listing profitable.',
        },
      ],
      fourThingsNote:
        'Home and kitchen ad cost is judged against order value and peak timing.',
    },

    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: 'HOME AND KITCHEN RESULTS',
      heading: 'Home and kitchen brands we run on Amazon',
      subtext:
        'A Brisbane kitchen brand we run on three marketplaces, and a US DIY brand whose UK launch had not taken off.',
      featuredCards: [
        {
          id: 'dreamfarm-result',
          name: 'Dreamfarm',
          subtitle: 'Kitchen tools · Brisbane, Australia',
          marketplace: 'US · UK · AU',
          statValue: '+328%',
          statLabel: 'UK Amazon sales, Jan to Sep 2026 vs 2025',
          description:
            'Vendor Central in Australia, Seller Central in the US and UK, each with its own listings and campaigns. US sales grew 48% over the same months.',
          caseStudyLabel: '',
          caseStudyTo: '',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/Dreamfarm/page/6299ED10-3E59-4FEA-8F6B-284A04478594',
          images: [
            { id: 'dreamfarm-1', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f24217d839d4f5b642d_cs-f5b5ef5ffc22.webp', alt: 'Dreamfarm kitchen tools' },
            { id: 'dreamfarm-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f1e2ea0d74a7062329a_cs-0dac24c33d7c.webp', alt: 'Dreamfarm kitchen tools' },
            { id: 'dreamfarm-3', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff5f2b2ea0d74a706236ce_cs-19fbba454e51.webp', alt: 'Dreamfarm kitchen tools'},
          ],
        },
        {
          id: 'rainbow-chalk-result',
          name: 'Rainbow Chalk',
          subtitle: 'DIY and craft · UK and US',
          marketplace: 'UK',
          statValue: '+21%',
          statLabel: 'UK revenue in 30 days',
          description:
            'UK keywords replaced with British search terms, products moved into the right subcategories and a UK-only budget. It earned the Best Seller badge in UK categories.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/rainbow-chalk',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/RainbowChalkMarkers/page/2D114575-2F6E-46AB-B57B-A94CAF3E2D47',
          images: [
            { id: 'rainbow-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4624034b809dcd603a711c_rainbow%20main%20img-p-800.webp', alt: 'Rainbow Chalk lifestyle image' },
            { id: 'rainbow-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353afcc983cc446ecb021_cs-b3c2e7fe7876.webp', alt: 'Rainbow Chalk product' },
          ],
        },
      ],
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'aov-stat',
          variant: 'light',
          eyebrow: 'MEDIAN ORDER',
          statValue: '$142',
          description: 'on our home and kitchen accounts, the highest of any category we run',
        },
        {
          id: 'vendor-cta',
          variant: 'dark',
          title: 'Selling to Amazon as a vendor?',
          linkText: 'See Vendor Central',
          linkTo: '/services/amazon-vendor-central-management',
        },
      ],
      footnote:
        "Product images from Dreamfarm's and Rainbow Chalk's Amazon listings. Other images and figures from Dreamfarm's Amazon sales data and the Rainbow Chalk case study.",
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Where home and kitchen brands lose margin on Amazon',
      subtext: 'Four things that cost brands money, and what we do about each.',
      items: [
        {
          id: 'look-and-leave',
          title: 'Shoppers who look and leave',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Clicks come in, but at a higher price point only a few buyers order. The ads look expensive and get cut.',
            body: 'Home and kitchen shoppers compare longer. Images, dimensions, materials and reviews have to answer every question before they buy.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We build listings that answer every buyer’s question.',
            body: 'Images that show size, use and materials, comparison charts in A+, and answers to the common questions in the bullets.',
          },
          card: {
            cardTitle: 'Why home and kitchen ads look costly',
            badge: 'SEPTEMBER 2026',
            leftColHeader: 'METRIC',
            rightColHeader: 'HOME AND KITCHEN VS ALL ACCOUNTS',
            rows: [
              { left: 'Median order value', right: '$142.38 vs $41.52' },
              { left: 'Median CPC', right: '$1.93 vs $1.80' },
              { left: 'Ad conversion', right: '6.5% vs 8.2%' },
              { left: 'Median ACoS', right: '31.1% vs 34.8%' },
            ],
            note: 'Sponsored Products medians per account on Amazon.com, September 2026.',
            footer: {
              title: 'Fewer orders, but a higher AOV.',
              subtitle: 'Bids set by our PPC team.',
              linkText: 'See PPC Management',
              linkTo: '/services/amazon-ppc-management',
            },
          },
        },
        {
          id: 'broad-searches',
          title: 'Expensive clicks on broad searches',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The brand bids on broad terms like kitchen gadgets or storage bins, and spend climbs faster than orders.',
            body: 'Home and kitchen clicks cost more, and broad terms pull in shoppers looking for something else.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We put the budget on searches with buying intent.',
            body: 'Product and use specific keywords, competitor pages where you win on price or reviews, and broad terms cut out when they do not sell.',
          },
          card: {
            cardTitle: 'One kitchen brand, three marketplaces',
            badge: 'DREAMFARM',
            leftColHeader: 'MARKET',
            rightColHeader: 'JAN TO SEP 2026 VS 2025',
            rows: [
              { left: 'UK, Seller Central', right: '+328% sales' },
              { left: 'US, Seller Central', right: '+48% sales' },
              { left: 'Australia', right: 'Vendor Central, run by us' },
            ],
            note: 'From Dreamfarm’s Amazon sales data.',
            footer: {
              title: 'Each marketplace has its own plan.',
              subtitle: 'Keywords and listings per market.',
              linkText: 'See International Expansion',
              linkTo: '/services/amazon-international-expansion',
            },
          },
        },
        {
          id: 'fees-and-peaks',
          title: 'Fees and peak season cutting into margin',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'A product sells well until fulfilment fees change, or stock runs out three weeks before the holidays.',
            body: 'Fees step up with size and dimensional weight, bulky items changed again in 2026, and much of the year’s demand lands in Q4.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We plan size, stock and peaks months ahead.',
            body: 'Margin checked per size tier, stock planned for Prime Day and Q4, and budgets raised before gifting searches peak.',
          },
          card: {
            cardTitle: 'The home and kitchen calendar',
            badge: 'PER YEAR',
            leftColHeader: 'WHEN',
            rightColHeader: 'WHAT WE PLAN',
            rows: [
              { left: 'January to March', right: 'Home projects, listing tests' },
              { left: 'Spring', right: 'Cleaning, outdoor and DIY demand' },
              { left: 'Summer', right: 'Prime Day stock and deals' },
              { left: 'September to October', right: 'Q4 stock sent early' },
              { left: 'November to December', right: 'Gifting searches, budgets up' },
            ],
            note: 'Your exact calendar comes from your sales history.',
            footer: {
              title: 'Stock arrives before the peak.',
              subtitle: 'Planned with our inventory team.',
              linkText: 'See Inventory Management',
              linkTo: '/services/amazon-inventory-management',
            },
          },
        },
        {
          id: 'pausing-main-keywords',
          title: 'Pausing the main keywords to save budget',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'To save budget, the brand turns off its most expensive search terms. A few weeks later the product sits lower on them and sells less without ads.',
            body: 'Home and kitchen clicks cost more than average, so ad sales alone rarely make the margin. Organic rank on the main searches does.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We weigh every keyword on profit and organic rank.',
            body: 'Each keyword is checked for the revenue and profit it adds. Rank is tracked for each product on its main searches. Terms that lift rank keep running at a higher ACoS, spend is read on TACoS, and those words are written into titles, bullets and A+.',
          },
          card: {
            cardTitle: 'Rank by price tier',
            badge: 'PER PRODUCT TIER',
            leftColHeader: 'PRICE TIER',
            rightColHeader: 'HOW WE BID',
            rows: [
              { left: 'Entry', right: 'Bids held near break-even' },
              { left: 'Core', right: 'Rank pushed on the main searches' },
              { left: 'Premium', right: 'Brand and long-tail terms first' },
              { left: 'Every tier', right: 'Rank and TACoS reviewed per tier' },
              { left: 'Budget', right: 'Moves to the tier that ranks' },
            ],
            note: 'Set for each tier and price point.',
            footer: {
              title: 'Organic rank pays back the expensive clicks.',
              subtitle: 'Organic rank built on the same keywords as your ads.',
              linkText: 'See Amazon SEO',
              linkTo: '/services/amazon-seo',
            },
          },
        },
      ],
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading: 'Kitchen tools, home goods and DIY brands run on Seller and Vendor Central',
      subtext:
        'Brands we run include Dreamfarm kitchen tools in the US, UK and Australia and Rainbow Chalk in the UK.',
      stats: [
        { id: 'client-revenue', value: '$100M+', label: 'Annual client revenue we manage' },
        { id: 'accounts-managed', value: '50+', label: 'Amazon accounts managed' },
        { id: 'years-experience', value: '7+', label: 'Years on Amazon, every specialist' },
        { id: 'client-retention', value: '98%', label: 'Client retention rate' },
      ],
    },

    // Section 9 :- Process
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Your first 90 days with our Amazon team',
      subtext:
        'We audit the whole account first, then rebuild the listings and the PPC, and plan stock for the peaks.',
      setupTag: 'FIRST: AUDIT AND SETUP',
      setupSteps: [
        {
          number: '1',
          title: 'Full account audit',
          description:
            'PPC, ACoS, TACoS, profit per product, stock and ranking reviewed, with price, size tier, fulfilment fee and return rate checked for every product.',
          includedLabel: "What's included:",
          bullets: ['PPC and profit', 'Size tier and fees', 'Return reasons'],
        },
        {
          number: '2',
          title: 'Rebuild the listings',
          description:
            'Images that show scale and use, titles and bullets from search data, and A+ with comparison charts across your range.',
          includedLabel: "What's included:",
          bullets: ['Scale and use images', 'Comparison charts', 'Search-based copy'],
        },
      ],
      loopTag: 'THEN: LISTINGS, ADS, LAUNCH AND SCALE',
      loopSteps: [
        {
          number: '3',
          title: 'Rebuild the PPC',
          description:
            'Each product gets its own goal: hold ACoS and TACoS, or push for more profit. Keywords are judged on revenue, profit and organic rank, and search terms that never sell are cut out.',
          includedLabel: "What's included:",
          bullets: ['Goals per product', 'Organic rank tracking', 'Weekly waste cuts'],
        },
        {
          number: '4',
          title: 'Plan stock and peaks',
          description:
            'Stock planned around lead times, Prime Day and Q4, so best sellers are in stock when demand peaks.',
          includedLabel: "What's included:",
          bullets: ['Lead-time plan', 'Prime Day and Q4', 'Restock plan'],
        },
        {
          number: '5',
          title: 'Scale by market',
          description:
            'Once TACoS holds, budgets rise, new products launch and the best sellers move to new marketplaces.',
          includedLabel: "What's included:",
          bullets: ['Goals per product', 'Launches', 'New marketplaces'],
        },
        {
          number: '6',
          title: 'Test and improve',
          description:
            'Main images, titles and A+ are tested in Amazon experiments, keeping only what lifts sales.',
          includedLabel: "What's included:",
          bullets: ['Image tests', 'Title tests', 'A+ tests'],
        },
      ],
      loopConnectors: {
        top: 'Daily PPC',
        right: 'Organic rank',
        bottom: 'Launch',
        left: 'Weekly profit review',
      },
      growthEngine: {
        title: 'Growth Engine',
        subtitle: 'Bids, budgets and search terms worked every day for maximum profit',
      },
      dailyPpc: {
        eyebrow: 'DAILY PPC',
        heading: 'How our PPC grows your revenue and profit',
        pillars: [
          { number: '1', title: 'Goals by product', description: 'We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit.' },
          { number: '2', title: 'Ads that build organic rank', description: 'Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales.' },
          { number: '3', title: 'Worked every day', description: 'A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week.' },
          { number: '4', title: 'Scale profitable products', description: 'Budget moves to the products and keywords with room to grow, and new products launch with ads ready.' },
        ],
      },
    },

    // Section 10 :- Olifant AI
    olifantAi: {
      lineSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg',
      eyebrow: 'OLIFANT AI',
      heading: 'Every bid and budget change is backed by data and made by a specialist',
      subtext:
        'Olifant AI reads your home and kitchen ad data daily against margin per product, so costly clicks that do not convert are caught early. Specialists set the bids and budgets.',
      topLayer: {
        label: 'Tech',
        description: 'Daily keyword and order data',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
        imageAlt: 'Olifant AI block showcase',
      },
      middleLayer: {
        calloutText: 'You are here!',
        arrowSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
        imageAlt: 'Client position in Olifant AI process',
      },
      bottomLayer: {
        label: 'Talent',
        description: 'Specialists act the same day',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
        imageAlt: 'Olifant team bridging between client and tech',
      },
      mobileRows: [
        {
          id: 'mobile-tech',
          title: 'Tech',
          subtitle: 'Daily keyword and order data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
          imageAlt: 'Olifant AI block showcase',
          highlighted: false,
        },
        {
          id: 'mobile-you',
          title: 'You are here',
          subtitle: 'Your brand, your goals and your data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
          imageAlt: 'Client position in Olifant AI process',
          highlighted: true,
        },
        {
          id: 'mobile-talent',
          title: 'Talent',
          subtitle: 'Specialists act the same day',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
          imageAlt: 'Olifant team bridging between client and tech',
          highlighted: false,
        },
      ],
    },

    // Section 11 :- Founders (this page shows one Rainbow Chalk testimonial)
    founders: {
      eyebrow: 'CLIENT FEEDBACK',
      heading: 'What Rainbow Chalk says about working with us',
      subtext: '',
      items: [
        {
          id: 'rainbow-chalk-partner',
          quote:
            'What impressed me the most were the results Olifant delivered and the way they communicate with me and my team. Their team uses Slack to keep everything clear, and the communication is super quick. They not only helped our brand grow, but also helped me understand the “why” behind the success.',
          name: 'Nick Rubin',
          role: 'Managing Partner at Rainbow Chalk',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68ad775b4cacb189e202d7f8_Image.avif',
          linkText: 'Read the case study',
          linkTo: '/case-studies/rainbow-chalk',
        },
      ],
    },

    // Section 12 :- Team
    team: {
      eyebrow: 'YOUR TEAM',
      heading: 'Meet our Amazon team',
      subtext:
        'A full team runs your account, on Seller Central, Vendor Central or both, led by specialists with 7+ years on Amazon.',
      members: [
        {
          id: 'account-manager',
          title: 'Account manager',
          description: 'Your main contact. Plans peaks and launches with you and runs the monthly TACoS review per product.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Account manager illustration',
          flip: false,
        },
        {
          id: 'ppc-specialists',
          title: 'PPC specialists',
          description: 'Manage bids on expensive keywords and run tests by product and price point.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp',
          imageAlt: 'PPC specialists illustration',
          flip: false,
        },
        {
          id: 'listing-specialists',
          title: 'Listing specialists',
          description: 'Build listings that show the size, materials and use of every product, so buyers see why it is worth the price.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp',
          imageAlt: 'Listing specialists illustration',
          flip: false,
        },
        {
          id: 'designers',
          title: 'Designers',
          description: 'Create lifestyle, dimension and comparison images, A+ and the Brand Store.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp',
          imageAlt: 'Designers illustration',
          flip: false,
        },
        {
          id: 'video-editors',
          title: 'Video editors',
          description: 'Edit demo and assembly videos that show the product working.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp',
          imageAlt: 'Video editors illustration',
          flip: false,
        },
        {
          id: 'catalog-account-health',
          title: 'Catalog and account health',
          description: 'Handle catalog, variations, stock and account health cases on Seller or Vendor Central.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Catalog and account health illustration',
          flip: true,
        },
      ],
    },

    // Section 13 :- Why Us
    whyUs: {
      eyebrow: 'WHY US',
      heading: 'Why work with Olifant Digital',
      subtext: 'What you get when we work together.',
      pillars: [
        {
          id: 'home-results',
          title: 'Home results',
          description: 'Dreamfarm’s UK sales grew 328% and Rainbow Chalk’s UK revenue rose 21% in 30 days.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg',
          iconAlt: 'Home results icon',
        },
        {
          id: 'listings-that-convert',
          title: 'Listings that convert',
          description: 'Images, A+ and comparison charts that answer buyer questions on the page.',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: 'Listings that convert icon',
        },
        {
          id: 'margin-first',
          title: 'Margin first',
          description: 'Fees, size tiers and returns checked before ads scale.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg',
          iconAlt: 'Margin first icon',
        },
        {
          id: 'seller-and-vendor',
          title: 'Seller and Vendor',
          description: 'Seller Central and Vendor Central accounts run side by side.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg',
          iconAlt: 'Seller and Vendor icon',
        },
      ],
      comparison: {
        heading: 'How Olifant Digital compares',
        caption: 'Olifant Digital vs a general Amazon agency vs doing it yourself',
        swipeHint: 'Swipe to compare →',
        columns: [
          { key: 'olifant', label: 'Olifant Digital', highlight: true },
          { key: 'agency', label: 'A general Amazon agency', highlight: false },
          { key: 'diy', label: 'Doing it yourself', highlight: false },
        ],
        rows: [
          { id: 'home-brands', feature: 'Home brands we run', values: { olifant: 'On Amazon.com, plus the UK and Australia', agency: 'Depends on the agency', diy: 'Only yours' } },
          { id: 'images', feature: 'Images', values: { olifant: 'Scale, use and comparison images', agency: 'Depends on the agency', diy: 'Supplier photos' } },
          { id: 'keywords', feature: 'Keywords', values: { olifant: 'Product and use searches', agency: 'Broad category terms', diy: 'Picked by hand' } },
          { id: 'fees', feature: 'Fees', values: { olifant: 'Margin checked per size tier', agency: 'Rarely reviewed', diy: 'Often missed' } },
          { id: 'peaks', feature: 'Peaks', values: { olifant: 'Prime Day and Q4 planned months ahead', agency: 'Depends on the agency', diy: 'Often planned late' } },
          { id: 'testing', feature: 'Testing', values: { olifant: 'Amazon experiments on images and A+', agency: 'Sometimes', diy: 'Not done' } },
          { id: 'vendor-central', feature: 'Vendor Central', values: { olifant: 'Run alongside Seller Central', agency: 'Often not offered', diy: 'Handled by the sales team' } },
          { id: 'reporting', feature: 'Reporting', values: { olifant: 'TACoS per product, every month', agency: 'Platform dashboards', diy: 'Seller Central reports' } },
        ],
      },
    },

    // Section 14 :- CTA
    cta: {
      heading: 'How working with us starts',
      subtext:
        'You get the margin review, the listing fixes and the peak plan before you decide.',
      steps: [
        {
          id: 'step-1',
          number: '1',
          title: 'Share your range',
          description: 'Your best sellers, price points, lead times and the markets you sell in.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
          badgeAlt: 'step one',
        },
        {
          id: 'step-2',
          number: '2',
          title: 'Get the plan',
          description: 'Margin per size tier, listing and A+ fixes, the keyword plan and a calendar for the peaks.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
          badgeAlt: 'step two',
        },
        {
          id: 'step-3',
          number: '3',
          title: 'Talk to the team',
          description: 'Meet the people who would run the account, then pick a start date.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
          badgeAlt: 'step three',
        },
      ],
      guarantee: 'If performance does not improve in 60 days, we refund our management fees.',
    },

    // Section 15 :- Related
    related: {
      eyebrow: 'RELATED SERVICES',
      servicesHeading: 'Amazon services for home and kitchen brands',
      services: [
        {
          id: 'ppc-management',
          title: 'Amazon PPC Management',
          description: 'Campaigns built on intent keywords and margin per product.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-ppc-management',
        },
        {
          id: 'vendor-central',
          title: 'Amazon Vendor Central Management',
          description: 'Vendor accounts, content and Amazon Ads run alongside Seller Central.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-vendor-central-management',
        },
        {
          id: 'a-plus-content',
          title: 'Amazon A+ Content',
          description: 'Comparison charts and brand modules for high-price products.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-a-plus-content',
        },
      ],
      guidesHeading: 'Guides for home and kitchen brands on Amazon',
      guides: [
        {
          id: 'scale-home-kitchen',
          badge: 'GUIDE',
          title: 'How to scale a home and kitchen brand on Amazon',
          description: 'Our scaling system for one of Amazon’s most competitive categories.',
          ctaLabel: 'Read the guide',
          to: '/blog/how-to-scale-a-home-and-kitchen-brand-on-amazon',
        },
        {
          id: 'gifting-season-prep',
          badge: 'CHECKLIST',
          title: 'Gifting season prep for kitchen and home',
          description: 'Stock in before the FBA cut-off, gift-ready listings and ads that hold margin in November.',
          ctaLabel: 'Read the checklist',
          to: '/blog/gifting-season-prep-for-kitchen-and-home',
        },
        {
          id: 'a-plus-higher-price',
          badge: 'GUIDE',
          title: 'A+ Content that sells a higher price',
          description: 'Comparison charts, in-use images and Premium A+ modules for products shoppers study before buying.',
          ctaLabel: 'Read the guide',
          to: '/blog/a-plus-content-that-sells-a-higher-price',
        },
      ],
      otherIndustries: {
        label: 'Other industries we run',
        items: [
          { id: 'pet', label: 'Pet Products', to: '/industries/pet' },
          { id: 'supplements', label: 'Supplements & Health', to: '/industries/supplements' },
          { id: 'fashion-accessories', label: 'Fashion & Accessories', to: '/industries/fashion-accessories' },
          { id: 'sports-outdoors', label: 'Sports & Outdoors', to: '/industries/sports-outdoors' },
          { id: 'baby-kids', label: 'Baby & Kids', to: '/industries/baby-kids' },
          { id: 'food-beverage', label: 'Food & Beverage', to: '/industries/food-beverage' },
          { id: 'beauty-personal-care', label: 'Beauty & Personal Care', to: '/industries/beauty-personal-care' },
          { id: 'electronics', label: 'Electronics & Tech', to: '/industries/electronics' },
          { id: 'all-industries', label: 'All industries', to: '/industries', highlight: true },
        ],
      },
    },

    // Section 16 :- FAQ
    faq: {
      heading: 'Frequently asked questions',
      subtext: 'Don’t see your question? We’ll cover it during your free Amazon marketing plan.',
      items: [
        {
          id: 'what-agency-does',
          question: 'What does an Amazon agency for home and kitchen brands do?',
          answer:
            'It runs the Amazon channel for home goods: listings and A+ for a higher-priced product, ads bid on margin, fulfilment fees checked, stock planned for the peaks, and Seller or Vendor Central managed. Profit is reported per product as TACoS.',
        },
        {
          id: 'work-with-home-today',
          question: 'Do you work with home and kitchen brands on Amazon today?',
          answer:
            'Yes. We run Amazon for home and kitchen brands every day. We run Dreamfarm, a Brisbane kitchen brand, on three marketplaces: its UK sales grew 328% and US sales 48% from January to September 2026 against 2025. Rainbow Chalk’s UK revenue grew 21% in 30 days.',
        },
        {
          id: 'convert-less',
          question: 'Why do home and kitchen products convert less on Amazon?',
          answer:
            'Because the price is higher and shoppers compare longer. Our home and kitchen accounts converted 6.5% of ad clicks in September 2026, against 8.2% across all our accounts, but the median order was $142.38 against $41.52. That is why ACoS still comes in lower, at 31.1%.',
        },
        {
          id: 'fulfilment-fees',
          question: 'How do Amazon’s fulfilment fees affect home and kitchen products?',
          answer:
            'FBA fees step up with size tier and dimensional weight, and Amazon changed its bulky item fees again in 2026. A product a little over a size tier can lose most of its margin, so we check fees per product before setting ad targets.',
        },
        {
          id: 'peak-season',
          question: 'When is peak season for home and kitchen on Amazon?',
          answer:
            'Q4 gifting is the biggest peak for kitchen and home brands, with Prime Day as the second. Stock has to arrive at Amazon weeks before demand rises, so we plan shipments and budgets months ahead.',
        },
        {
          id: 'vendor-central',
          question: 'Can you run Vendor Central for a home brand?',
          answer:
            'Yes. We run Dreamfarm’s Vendor Central account in Australia and its Seller Central accounts in the US and UK. Content, catalog and Amazon Ads are handled on both account types.',
        },
        {
          id: 'good-listing',
          question: 'What makes a good listing for a high-price home product?',
          answer:
            'Images that show the size, the materials and the product in use, a comparison chart that covers your range in A+, and bullets that answer the questions buyers ask in reviews. We test main images and titles in Amazon experiments before rolling them out.',
        },
        {
          id: 'how-long-results',
          question: 'How long until results for a home and kitchen brand?',
          answer:
            'Listing and targeting fixes can move sales within weeks: Rainbow Chalk’s UK revenue grew 21% in its first 30 days with us. New products take around 60 to 90 days of ad data, with organic rank building over the months after.',
        },
        {
          id: 'other-marketplaces',
          question: 'Do you take home and kitchen brands to other marketplaces?',
          answer:
            'Yes. Rainbow Chalk moved from the US to the UK with listings rebuilt for British searches and products moved into the right subcategories. Dreamfarm sells in Australia, the UK and the US with a separate plan for each market.',
        },
      ],
      sideCard: {
        avatar: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif',
        name: 'Alex Stoykov',
        role: 'CEO @ Olifant Digital',
        heading: 'Planning your next peak?',
        description: 'Get a plan for listings, fees, stock and ads built around your price points.',
        buttonLabel: 'Get your free marketing plan',
        to: '/free-marketing-plan?industry=home-kitchen',
      },
    },
  },
  sportsOutdoors: {
    // Section 1 :- Hero
    slug: 'sports-outdoors',
    categoryName: 'Sports & Outdoors',
    hero: {
      title: 'Amazon Agency for Sports and Outdoor Brands',
      subtitle:
        'Olifant Digital runs Amazon for golf, fitness, team sport and outdoor brands: strategy, PPC, listings, A+ content, stock and account health. Bids, listings and stock follow each sport’s season.',
      ctaTo: '/resources/free-marketing-plan?industry=sports-outdoors',
      guaranteeText:
        'If performance does not improve in 60 days, we refund our management fees',
    },

    // Section 2 :- Operations
    operations: {
      barTitle: 'Your sports account, run day to day',
      marketplace: 'amazon.com',
      leftLabel: 'What we run for your sports brand',
      capabilities: [
        { id: 'ppc', title: 'PPC', description: 'Bids follow the season' },
        { id: 'listings', title: 'Listings', description: 'SKU-level keywords' },
        { id: 'hero-images', title: 'Hero Images', description: 'Tested before they go live' },
        { id: 'variations', title: 'Variations', description: 'Sizes and models grouped' },
        { id: 'stock', title: 'Stock', description: 'Ready before the peak' },
        { id: 'reporting', title: 'Reporting', description: 'TACoS per ASIN' },
      ],
      footprintLabel: 'Our footprint',
      footprintSubtext: 'Sports and outdoor brands we run on Amazon',
      footprintTags: ['Golf', 'Jump rope', 'Goalkeeper gloves', 'Outdoor gear'],
      brandsLabel: 'Brands include',
      brands: [
        { id: 'wedge-guys', name: 'Wedge Guys' },
        { id: 'elite-jumps', name: 'Elite Jumps' },
        { id: 'grip-boost', name: 'Grip Boost' },
      ],
      resultsLinkText: 'See their results',
      resultsLinkTo: '#brands',
      rightCard: {
        dateLabel: 'Wedge Guys, monthly revenue added',
        statValue: '$305,771',
        statCaption:
          'more monthly Amazon revenue, and #1 in its golf category',
        listingsTitle: 'Live listings of brands we manage',
        listings: [
          {
            id: 'wedge-guys-1',
            name: 'Wedge Guys',
            title: 'Wedge Guys golf wedge listing',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aff3d3943de88213eee0a31_cs-132edea87336.webp',
            imgAlt: 'Wedge Guys listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B0D7HSHFTB',
          },
          {
            id: 'elite-jumps-1',
            name: 'Elite Jumps',
            title: 'Elite Jumps adjustable jump rope listing',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b033f4d6980990592257cd4_cs-ae3c0c36bb4d.webp',
            imgAlt: 'Elite Jumps listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B09N6GJPBJ',
          },
          {
            id: 'grip-boost-1',
            name: 'Grip Boost',
            title: 'Grip Boost goalkeeper gloves listing',
            imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b033f506683a1727e7f7592_cs-97ea9a4a0d6b.webp',
            imgAlt: 'Grip Boost listing on Amazon',
            amazonUrl: 'https://www.amazon.com/dp/B0D1N98H5D',
          },
        ],
      },
    },

    // Section 3 :- Key Facts
    keyFacts: {
      heading: 'Key facts for sports and outdoor brands',
      updatedLabel: 'Updated November 2026',
      reviewerName: 'Alex Stoykov',
      reviewerTitle: 'CEO of Olifant Digital',
      reviewerTo: '/about/alex-stoykov',
      stats: [
        {
          id: 'median-acos',
          value: '36.4%',
          descriptionParts: ['median ACoS on sports and outdoor accounts (all our accounts: 34.8%)'],
        },
        {
          id: 'median-cpc',
          value: '$1.14',
          descriptionParts: ['median cost per click on sports and outdoor accounts (all our accounts: $1.80)'],
        },
        {
          id: 'ad-conversion',
          value: '6.6%',
          descriptionParts: ['of sports and outdoor ad clicks turned into orders, median (all our accounts: 8.2%)'],
        },
        {
          id: 'wedge-guys-case',
          value: '$305,771',
          descriptionParts: [
            'more monthly Amazon revenue for ',
            {
              label: 'Wedge Guys',
              to: '/case-studies/wedge-guys',
            },
            ', now #1 in its golf category',
          ],
        },
        {
          id: 'experience',
          value: '7+ years',
          descriptionParts: ['of Amazon experience for each specialist on sports and outdoor accounts, at an Amazon Ads Partner with 50+ accounts'],
        },
      ],
      sourceText:
        'Source: the sports and outdoor accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies.',
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: 'SELLING SPORTS GEAR ON AMAZON',
      heading: 'What is different about selling sports and outdoor products on Amazon',
      subtext:
        'Sports demand follows the calendar, shoppers compare models closely and the search page is crowded with lookalikes. Timing, images and variations decide who wins.',
      cards: [
        {
          id: 'seasons',
          badge: 'SEA',
          title: 'Seasons',
          points: [
            'Demand rises and falls with weather, resolutions and the sporting calendar',
            'Budgets and bids set month by month',
            'Stock in place before the peak',
          ],
        },
        {
          id: 'hero-images',
          badge: 'IMG',
          title: 'Hero images',
          points: [
            'The main image decides the click on a crowded page',
            'Changes tested in Amazon experiments',
            'Only variants that lift sales go live',
          ],
        },
        {
          id: 'variations',
          badge: 'VAR',
          title: 'Variations',
          points: [
            'Sizes, lengths, colors and models on one parent listing',
            'Reviews add up instead of splitting',
            'Restock planned per variation',
          ],
        },
        {
          id: 'children-safety',
          badge: 'SAF',
          title: 'Children’s and safety gear',
          points: [
            'Products for children 12 and under need a Children’s Product Certificate',
            'Climbing and safety gear carries extra requirements',
            'Knives and some tools have their own listing rules',
          ],
        },
        {
          id: 'search-ads',
          badge: 'ADS',
          title: 'Search and ads',
          points: [
            'Buyers search by model, level and use',
            'Keywords researched per SKU',
            'SEO and PPC aimed at the same terms',
          ],
        },
      ],
      ctaCard: {
        badge: 'PLAN',
        title: 'Is your season coming up?',
        description:
          'Send your range and your calendar. We map targeting, images and stock before the peak.',
        linkText: 'Get your free marketing plan',
        linkTo: '/resources/free-marketing-plan?industry=sports-outdoors',
      },
      bottomNote:
        'Safety and children’s product rules are published by Amazon and the CPSC. We check the current rules for your products.',
    },

    // Section 5 :- Sports Data (same shape as supplementData)
    sportsData: {
      eyebrow: 'OUR SPORTS DATA',
      heading: 'What our sports and outdoor accounts on Amazon show',
      subtext:
        'Median results per account from the Amazon.com accounts we manage, September 2026. Sports clicks are cheap, but shoppers compare before they buy, so the listing does most of the work.',
      tableHeaders: {
        category: 'CATEGORY',
        acos: 'MEDIAN ACOS',
        conversion: 'MEDIAN AD CONVERSION',
      },
      rows: [
        {
          id: 'sports-row',
          category: 'Sports and outdoor brands',
          acosValue: '36.4%',
          acosBarPercent: 62,
          conversionValue: '6.6%',
          conversionBarPercent: 40,
          highlighted: false,
        },
        {
          id: 'all-accounts-row',
          category: 'All categories we manage',
          acosValue: '34.8%',
          acosBarPercent: 58,
          conversionValue: '8.2%',
          conversionBarPercent: 50,
          highlighted: false,
        },
      ],
      footnote: 'Conversion is orders per ad click, 7-day attribution.',
      fourThingsHeading: 'Four things we see in sports accounts',
      cards: [
        {
          id: 'clicks',
          tag: 'CLICKS',
          title: 'Clicks cost well below average.',
          description:
            'A median CPC of $1.14 against $1.80 across all our accounts. Low CPCs still need a listing that converts.',
        },
        {
          id: 'conversion',
          tag: 'CONVERSION',
          title: 'Shoppers compare before they buy.',
          description:
            '6.6% of ad clicks became orders, against 8.2%. Hero images and clean variations make the difference.',
        },
        {
          id: 'order-value',
          tag: 'ORDER VALUE',
          title: 'Mid-range AOV.',
          description:
            'A median order of $80.32 against $41.52. Accessories and bundles lift it.',
        },
        {
          id: 'acos',
          tag: 'ACOS',
          title: 'ACoS close to average.',
          description:
            '36.4% median ACoS against 34.8%. It moves with the season, so we read it month by month.',
        },
      ],
      fourThingsNote:
        'Read sports ad cost month by month, against the season.',
    },

    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: 'SPORTS RESULTS',
      heading: 'Sports brands we run on Amazon',
      subtext:
        'A golf brand slipping in rank against sharper competitors, and a jump rope brand that had been through several agencies.',
      featuredCards: [
        {
          id: 'wedge-guys-result',
          name: 'Wedge Guys',
          subtitle: 'Golf equipment · Designed by PGA professionals',
          marketplace: 'US',
          statValue: '$305,771',
          statLabel: 'more monthly Amazon revenue, #1 in its golf category',
          description:
            'Keyword targeting rebuilt on buying intent, hero images redesigned and tested, and the golf season built into listings and bids. Sales grew 399%.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/wedge-guys',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/WedgeGuys/page/C37C0B6F-2B94-4BC5-97C0-7D0AC0B80E5A',
          images: [
            { id: 'wedge-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a440af64256772788485094_wedgeguys-p-800.webp', alt: 'Wedge Guys golf lifestyle image' },
            { id: 'wedge-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b033f4f70937506ecd83659_cs-f48c065deb2d.webp', alt: 'Wedge Guys golf wedge product' },
          ],
        },
        {
          id: 'elite-jumps-result',
          name: 'Elite Jumps',
          subtitle: 'Jump ropes · Every fitness level',
          marketplace: 'US',
          statValue: '+124%',
          statLabel: 'Amazon revenue in 3 months',
          description:
            'Broad match waste cut, less competitive long-tail keywords found, listings tested head to head and A+ rebuilt. Conversion rose 56% on optimized listings.',
          caseStudyLabel: 'Case study',
          caseStudyTo: '/case-studies/elite-jumps',
          amazonLabel: 'View on Amazon',
          amazonUrl: 'https://www.amazon.com/stores/EliteSRS/page/5A3EDC1E-25E5-4FAB-807B-D4EBF84F5413',
          images: [
            { id: 'elite-1', imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a44f5ad01523516e99056c5_Elitejumps%20main%20img-p-800.webp', alt: 'Elite Jumps lifestyle image' },
            { id: 'elite-2', imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b033f4e2317a35500382316_cs-200868f4bdfe.webp', alt: 'Elite Jumps jump rope product' },
          ],
        },
      ],
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'golf-stat',
          variant: 'light',
          eyebrow: 'GOLF',
          statValue: '#1',
          description: 'category position on Amazon for Wedge Guys',
        },
        {
          id: 'photo-cta',
          variant: 'dark',
          title: 'Need hero images that win?',
          linkText: 'See Photography & Video',
          linkTo: '/services/amazon-product-photography-video',
        },
      ],
      footnote:
        'Product photos from each brand’s Amazon listings. Figures from each brand’s published case study.',
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Why sports and outdoor brands struggle to scale on Amazon',
      subtext: 'The four gaps we find most, and how we close each one.',
      items: [
        {
          id: 'no-seasonal-strategy',
          title: 'No seasonal strategy per product',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Budgets stay flat all year, so the brand overpays in quiet months and runs out of budget when demand peaks.',
            body: 'Golf, fitness and outdoor demand rises and falls with the weather, New Year resolutions and the sporting calendar.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We build a seasonal strategy for every product.',
            body: 'A calendar per sport and product sets when to push budgets, by how much and when to pull back, with listings and stock ready before the peak. Wedge Guys reached #1 in its golf category.',
          },
          card: {
            cardTitle: 'Wedge Guys added $305,771 a month',
            badge: 'WEDGE GUYS',
            leftColHeader: 'METRIC',
            rightColHeader: 'RESULT',
            rows: [
              { left: 'Monthly revenue added', right: '$305,771' },
              { left: 'Sales growth', right: '399%' },
              { left: 'Category position', right: '#1 in golf' },
              { left: 'ACoS', right: '17% lower' },
            ],
            note: 'From the Wedge Guys case study.',
            footer: {
              title: 'Golf equipment designed by PGA professionals.',
              subtitle: 'Run on the Wedge Guys Amazon account.',
              linkText: 'Read the case study',
              linkTo: '/case-studies/wedge-guys',
            },
          },
        },
        {
          id: 'hero-images-lose-click',
          title: 'Hero images that lose the click',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'The product is better, but the listing next to it has the sharper main image and takes the order.',
            body: 'Sports shoppers scan the search page fast. The main image and the first few images decide who gets the click.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We redesign and test the hero image first.',
            body: 'Main and secondary images rebuilt, each change run through Amazon experiments, and only the winners kept. Elite Jumps lifted conversion 56% on optimized listings.',
          },
          card: {
            cardTitle: 'Hero image test plan',
            badge: 'PER LISTING',
            leftColHeader: 'STEP',
            rightColHeader: 'WHAT WE DO',
            rows: [
              { left: 'Audit', right: 'Compare with the top results' },
              { left: 'Brief', right: 'One clear change per test' },
              { left: 'Test', right: 'Amazon experiments' },
              { left: 'Decide', right: 'Keep the variant that lifts sales' },
              { left: 'Repeat', right: 'Titles and A+ next' },
            ],
            note: 'Tests need enough traffic, so low-volume products get tests run in turn.',
            footer: {
              title: 'We keep the version that tests better.',
              subtitle: 'Built by our creative team.',
              linkText: 'See Photography & Video',
              linkTo: '/services/amazon-product-photography-video',
            },
          },
        },
        {
          id: 'broad-match-spend',
          title: 'Broad match spend with rising ACoS',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Spend goes to broad terms like golf or jump rope, and ACoS keeps climbing.',
            body: 'Broad terms reach shoppers with very different needs. Buyers type specific searches, by model, level or use.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We connect PPC and SEO in one keyword strategy.',
            body: 'Ads push the high intent keywords that drive sales until the product ranks organically for them, and broad match waste is cut per SKU. Elite Jumps’ revenue grew 124% in 3 months.',
          },
          card: {
            cardTitle: 'Searches buyers type',
            badge: 'KEYWORD EXAMPLES',
            leftColHeader: 'BROAD TERM',
            rightColHeader: 'WE TARGET',
            rows: [
              { left: 'golf', right: '56 degree sand wedge' },
              { left: 'jump rope', right: 'weighted jump rope for workouts' },
              { left: 'goalkeeper gloves', right: 'goalkeeper gloves with finger protection' },
              { left: 'speed rope', right: 'speed rope for double unders' },
              { left: 'outdoor gear', right: 'survival kit for hiking' },
            ],
            note: 'Illustrative searches. Real targets come from your search term data.',
            footer: {
              title: 'Specific searches convert better.',
              subtitle: 'Example from Elite Jumps, 3 months.',
              linkText: 'Read the case study',
              linkTo: '/case-studies/elite-jumps',
            },
          },
        },
        {
          id: 'losing-rank-between-seasons',
          title: 'Losing rank between seasons',
          holdsBack: {
            label: 'WHAT HOLDS BRANDS BACK',
            lead: 'Ads stop when the season ends, and the product drops on its main searches. The next season starts from page three.',
            body: 'Seasonal demand needs rank to be built before the peak and held through the quiet months. PPC on its own is rarely profitable.',
          },
          howWeFixIt: {
            label: 'HOW WE FIX IT',
            lead: 'We plan organic rank around the season.',
            body: 'Rank tracked per product on its main searches, each keyword judged on the revenue and profit it adds, core keywords kept live at a lower budget off season, and spend raised before the peak.',
          },
          card: {
            cardTitle: 'Rank through the season',
            badge: 'PER PRODUCT',
            leftColHeader: 'PHASE',
            rightColHeader: 'WHAT WE DO',
            rows: [
              { left: 'Before the peak', right: 'Rank built on the main searches' },
              { left: 'Peak', right: 'Budget up, TACoS watched daily' },
              { left: 'Late season', right: 'Bids cut, rank held' },
              { left: 'Off-season', right: 'Core keywords kept live' },
              { left: 'Every week', right: 'Rank tracked per product' },
            ],
            note: 'Planned with your season calendar.',
            footer: {
              title: 'The season starts on page one.',
              subtitle: 'Organic rank built on the same keywords as your ads.',
              linkText: 'See Amazon SEO',
              linkTo: '/services/amazon-seo',
            },
          },
        },
      ],
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading: 'Golf, fitness and outdoor brands run by a team that plans by season',
      subtext:
        'Brands we run include Wedge Guys golf equipment and Elite Jumps jump ropes. Each product gets a season plan: when to raise budgets, by how much and when to pull back.',
      stats: [
        { id: 'client-revenue', value: '$100M+', label: 'Annual client revenue we manage' },
        { id: 'accounts-managed', value: '50+', label: 'Amazon accounts managed' },
        { id: 'years-experience', value: '7+', label: 'Years on Amazon, every specialist' },
        { id: 'client-retention', value: '98%', label: 'Client retention rate' },
      ],
    },

    // Section 9 :- Process
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Your first 90 days with our Amazon team',
      subtext:
        'We audit the whole account first, cut the waste and fix the images that lose clicks, then build a season plan into every listing and campaign.',
      setupTag: 'FIRST: AUDIT AND SETUP',
      setupSteps: [
        {
          number: '1',
          title: 'Full account audit',
          description:
            'PPC, ACoS, TACoS, profit per product, stock, listings and images reviewed against your top competitors.',
          includedLabel: "What's included:",
          bullets: ['PPC and profit', 'Competitor review', 'Season map'],
        },
        {
          number: '2',
          title: 'Cut broad match waste',
          description:
            'Broad terms that do not convert are removed and spend is moved to high intent keywords per SKU.',
          includedLabel: "What's included:",
          bullets: ['Negative keywords', 'SKU-level keywords', 'Match type fixes'],
        },
      ],
      loopTag: 'THEN: LISTINGS, ADS, LAUNCH AND SCALE',
      loopSteps: [
        {
          number: '3',
          title: 'Raise click-through',
          description:
            'Hero images, titles and bullets rebuilt and tested in Amazon experiments.',
          includedLabel: "What's included:",
          bullets: ['Hero images', 'Title tests', 'A+ updates'],
        },
        {
          number: '4',
          title: 'Seasonal strategy',
          description:
            'When to push budgets and by how much, set per product and sport, with copy, images and stock ready for each peak.',
          includedLabel: "What's included:",
          bullets: ['Seasonal budgets', 'Seasonal copy', 'Peak stock plan'],
        },
        {
          number: '5',
          title: 'Align SEO and PPC',
          description:
            'Organic and paid planned at the same time, so each lifts the other.',
          includedLabel: "What's included:",
          bullets: ['Shared keyword plan', 'Rank tracking', 'Ads and organic report'],
        },
        {
          number: '6',
          title: 'Scale what works',
          description:
            'Budgets rise on proven products, new models launch into the structure and TACoS stays the target.',
          includedLabel: "What's included:",
          bullets: ['Goals per product', 'New models', 'Testing plan'],
        },
      ],
      loopConnectors: {
        top: 'Daily PPC',
        right: 'Organic rank',
        bottom: 'Launch',
        left: 'Weekly profit review',
      },
      growthEngine: {
        title: 'Growth Engine',
        subtitle: 'Bids, budgets and search terms worked every day for maximum profit',
      },
      dailyPpc: {
        eyebrow: 'DAILY PPC',
        heading: 'How our PPC grows your revenue and profit',
        pillars: [
          { number: '1', title: 'Goals by product', description: 'We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit.' },
          { number: '2', title: 'Ads that build organic rank', description: 'Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales.' },
          { number: '3', title: 'Worked every day', description: 'A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week.' },
          { number: '4', title: 'Scale profitable products', description: 'Budget moves to the products and keywords with room to grow, and new products launch with ads ready.' },
        ],
      },
    },

    // Section 10 :- Olifant AI
    olifantAi: {
      lineSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg',
      eyebrow: 'OLIFANT AI',
      heading: 'Every bid and budget change is backed by data and made by a specialist',
      subtext:
        'Olifant AI runs keyword research at SKU level and checks your sports ad data every day, so budget follows the season. Specialists make every bid and budget call.',
      topLayer: {
        label: 'Tech',
        description: 'Daily keyword and order data',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
        imageAlt: 'Olifant AI block showcase',
      },
      middleLayer: {
        calloutText: 'You are here!',
        arrowSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
        imageAlt: 'Client position in Olifant AI process',
      },
      bottomLayer: {
        label: 'Talent',
        description: 'Specialists act the same day',
        imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
        imageAlt: 'Olifant team bridging between client and tech',
      },
      mobileRows: [
        {
          id: 'mobile-tech',
          title: 'Tech',
          subtitle: 'Daily keyword and order data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp',
          imageAlt: 'Olifant AI block showcase',
          highlighted: false,
        },
        {
          id: 'mobile-you',
          title: 'You are here',
          subtitle: 'Your brand, your goals and your data',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp',
          imageAlt: 'Client position in Olifant AI process',
          highlighted: true,
        },
        {
          id: 'mobile-talent',
          title: 'Talent',
          subtitle: 'Specialists act the same day',
          imageSrc: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp',
          imageAlt: 'Olifant team bridging between client and tech',
          highlighted: false,
        },
      ],
    },

    // Section 11 :- Founders (three founder cards with a revenue badge)
    founders: {
      eyebrow: 'CLIENT SUCCESS STORIES',
      heading: 'Hear it from the founders',
      subtext: 'Brand owners on working with the team that runs their Amazon accounts.',
      items: [
        {
          id: 'jordan-lindstrom',
          badge: '+124% Monthly Revenue',
          quote: '',
          name: 'Jordan Lindstrom',
          role: 'CEO at Elite Jumps',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add324cec8be73932175866_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition.webp',
          videoUrl: '',
          linkText: 'Read the case study',
          linkTo: '/case-studies/elite-jumps',
        },
        {
          id: 'graham-fortgang',
          badge: '+$74,826 Monthly Revenue',
          quote: '',
          name: 'Graham Fortgang',
          role: 'Co-founder of Matchabar',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add324cec8be73932175866_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition.webp',
          videoUrl: '',
          linkText: 'Read the case study',
          linkTo: '/case-studies/matchabar',
        },
        {
          id: 'adriano-bonfoli',
          badge: '+177% Monthly Revenue',
          quote: '',
          name: 'Adriano Bonfoli',
          role: 'CEO of Balanced Tiger',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add324cec8be73932175866_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition.webp',
          videoUrl: '',
          linkText: 'Read the case study',
          linkTo: '/case-studies/balanced-tiger',
        },
      ],
    },

    // Section 12 :- Team
    team: {
      eyebrow: 'YOUR TEAM',
      heading: 'Meet our Amazon team',
      subtext:
        'Your sports brand gets a full team that plans the year around your season, led by specialists with 7+ years on Amazon.',
      members: [
        {
          id: 'account-manager',
          title: 'Account manager',
          description: 'Your main contact. Owns the season plan, launches and the monthly TACoS review per product.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Account manager illustration',
          flip: false,
        },
        {
          id: 'ppc-specialists',
          title: 'PPC specialists',
          description: 'Run SKU-level bids, with budgets that rise before each peak and drop after it.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp',
          imageAlt: 'PPC specialists illustration',
          flip: false,
        },
        {
          id: 'listing-specialists',
          title: 'Listing specialists',
          description: 'Research sport and use-case keywords and refresh listings before each season.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp',
          imageAlt: 'Listing specialists illustration',
          flip: false,
        },
        {
          id: 'designers',
          title: 'Designers',
          description: 'Build hero images, action shots, A+ and Brand Store pages.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp',
          imageAlt: 'Designers illustration',
          flip: false,
        },
        {
          id: 'video-editors',
          title: 'Video editors',
          description: 'Cut action and product demo videos for listings and Sponsored Brands.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp',
          imageAlt: 'Video editors illustration',
          flip: false,
        },
        {
          id: 'catalog-account-health',
          title: 'Catalog and account health',
          description: 'Plan stock for the season, keep variations clean and answer safety and account health requests.',
          image: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg',
          imageAlt: 'Catalog and account health illustration',
          flip: true,
        },
      ],
    },

    // Section 13 :- Why Us
    whyUs: {
      eyebrow: 'WHY US',
      heading: 'Why work with Olifant Digital',
      subtext: 'What you get when we work together.',
      pillars: [
        {
          id: 'sports-results',
          title: 'Sports results',
          description: 'Wedge Guys added $305,771 a month and reached #1 in golf. Elite Jumps grew 124% in 3 months.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg',
          iconAlt: 'Sports results icon',
        },
        {
          id: 'seasons-planned',
          title: 'Seasons planned',
          description: 'Budgets, listings and stock set to each sport’s calendar.',
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: 'Seasons planned icon',
        },
        {
          id: 'images-that-win',
          title: 'Images that win',
          description: 'Hero images rebuilt and tested before they go live.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg',
          iconAlt: 'Images that win icon',
        },
        {
          id: 'profitable-growth',
          title: 'Profitable growth',
          description: 'Every product judged on TACoS and ACoS, with the profit behind them.',
          icon: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg',
          iconAlt: 'Profitable growth icon',
        },
      ],
      comparison: {
        heading: 'How Olifant Digital compares',
        caption: 'Olifant Digital vs a general Amazon agency vs doing it yourself',
        swipeHint: 'Swipe to compare →',
        columns: [
          { key: 'olifant', label: 'Olifant Digital', highlight: true },
          { key: 'agency', label: 'A general Amazon agency', highlight: false },
          { key: 'diy', label: 'Doing it yourself', highlight: false },
        ],
        rows: [
          { id: 'sports-brands', feature: 'Sports brands we run', values: { olifant: 'On Amazon.com, from golf to goalkeeping', agency: 'Depends on the agency', diy: 'Only yours' } },
          { id: 'seasonality', feature: 'Seasonality', values: { olifant: 'Calendar per sport in bids and copy', agency: 'Flat budgets', diy: 'Adjusted after sales change' } },
          { id: 'hero-images', feature: 'Hero images', values: { olifant: 'Rebuilt and tested in experiments', agency: 'Sometimes', diy: 'Supplier shots' } },
          { id: 'keywords', feature: 'Keywords', values: { olifant: 'High intent terms per SKU', agency: 'Broad match', diy: 'Head terms only' } },
          { id: 'seo-ppc', feature: 'SEO and PPC', values: { olifant: 'Aimed at the same keywords', agency: 'Run separately', diy: 'Not linked' } },
          { id: 'variations', feature: 'Variations', values: { olifant: 'Sizes and models on one listing', agency: 'Depends on the agency', diy: 'Split listings' } },
          { id: 'success-measure', feature: 'Success measure', values: { olifant: 'TACoS per product', agency: 'ACoS', diy: 'Sales' } },
          { id: 'peak-stock', feature: 'Peak stock', values: { olifant: 'Planned before the season', agency: 'Depends on the agency', diy: 'Ordered when low' } },
        ],
      },
    },

    // Section 14 :- CTA
    cta: {
      heading: 'How working with us starts',
      subtext:
        'You see the waste we would cut, the image fixes and the season plan before you commit.',
      steps: [
        {
          id: 'step-1',
          number: '1',
          title: 'Tell us about your sport',
          description: 'Your products, your season and what you want from Amazon this year.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg',
          badgeAlt: 'step one',
        },
        {
          id: 'step-2',
          number: '2',
          title: 'Get the season plan',
          description: 'Targeting fixes, image priorities, a stocking calendar and the ad budget.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg',
          badgeAlt: 'step two',
        },
        {
          id: 'step-3',
          number: '3',
          title: 'Meet the specialists',
          description: 'A call with the people who would run it, then a start date.',
          badgeImage: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg',
          badgeAlt: 'step three',
        },
      ],
      guarantee: 'If performance does not improve in 60 days, we refund our management fees.',
    },

    // Section 15 :- Related
    related: {
      eyebrow: 'RELATED SERVICES',
      servicesHeading: 'Amazon services for sports and outdoor brands',
      services: [
        {
          id: 'ppc-management',
          title: 'Amazon PPC Management',
          description: 'SKU-level bids and seasonal budgets managed every day.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-ppc-management',
        },
        {
          id: 'photography-video',
          title: 'Product Photography & Video',
          description: 'Hero images, lifestyle shots and video for sports listings.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-product-photography-video',
        },
        {
          id: 'amazon-seo',
          title: 'Amazon SEO',
          description: 'Organic and paid on the same keywords as your ads.',
          ctaLabel: 'Learn more',
          to: '/services/amazon-seo',
        },
      ],
      guidesHeading: 'Guides for sports and outdoor brands on Amazon',
      guides: [
        {
          id: 'amazon-seasonality',
          badge: 'DATA STUDY',
          title: 'Amazon seasonality: the best months to sell',
          description: 'Monthly sales from 50 brands, and how much of the year Q4 makes.',
          ctaLabel: 'Read the data study',
          to: '/blog/amazon-seasonality',
        },
        {
          id: 'black-friday-prep',
          badge: 'CHECKLIST',
          title: 'Black Friday prep for sports brands',
          description: 'Deadlines, deal planning and daily ad checks for the biggest gift weeks of the year.',
          ctaLabel: 'Read the checklist',
          to: '/blog/black-friday-prep-for-sports-brands',
        },
        {
          id: 'get-reviews',
          badge: 'GUIDE',
          title: 'How to get reviews on Amazon',
          description: '10 compliant ways, from Request a Review to Vine and launch coupons.',
          ctaLabel: 'Read the guide',
          to: '/blog/how-to-get-reviews-on-amazon',
        },
      ],
      otherIndustries: {
        label: 'Other industries we run',
        items: [
          { id: 'fashion-accessories', label: 'Fashion & Accessories', to: '/industries/fashion-accessories' },
          { id: 'supplements', label: 'Supplements & Health', to: '/industries/supplements' },
          { id: 'food-beverage', label: 'Food & Beverage', to: '/industries/food-beverage' },
          { id: 'baby-kids', label: 'Baby & Kids', to: '/industries/baby-kids' },
          { id: 'beauty-personal-care', label: 'Beauty & Personal Care', to: '/industries/beauty-personal-care' },
          { id: 'home-kitchen', label: 'Home & Kitchen', to: '/industries/home-kitchen' },
          { id: 'pet', label: 'Pet Products', to: '/industries/pet' },
          { id: 'electronics', label: 'Electronics & Tech', to: '/industries/electronics' },
          { id: 'all-industries', label: 'All industries', to: '/industries', highlight: true },
        ],
      },
    },

    // Section 16 :- FAQ
    faq: {
      heading: 'Frequently asked questions',
      subtext: 'Don’t see your question? We’ll cover it during your free Amazon marketing plan.',
      items: [
        {
          id: 'what-agency-does',
          question: 'What does an Amazon agency for sports brands do?',
          answer:
            'For sports, fitness and outdoor brands it plans the year around the season: bids, budgets and listings timed to demand, hero images tested to win the click, clean variations, and ads judged on TACoS. We run it as a full account service.',
        },
        {
          id: 'work-with-sports-today',
          question: 'Do you manage sports and outdoor brands on Amazon today?',
          answer:
            'Yes. We run Amazon for sports and outdoor brands every day. Wedge Guys added $305,771 in monthly Amazon revenue and reached #1 in its golf category. Elite Jumps grew revenue 124% in 3 months.',
        },
        {
          id: 'seasonality',
          question: 'How do you handle seasonality for sports products on Amazon?',
          answer:
            'We map the buying calendar for your sport, then set budgets, bids, listing copy and images to it. Quiet months are used for tests and for building organic rank, so each peak starts from a better position.',
        },
        {
          id: 'convert-less',
          question: 'Why do sports listings convert less than other categories?',
          answer:
            'Shoppers compare models, sizes and reviews before they buy. Our sports accounts converted 6.6% of ad clicks in September 2026, against 8.2% across all our accounts, at a median CPC of $1.14. Better images and clean variations close that gap from the listing side.',
        },
        {
          id: 'special-rules',
          question: 'Are there special Amazon rules for sports and outdoor products?',
          answer:
            'Some. Sporting goods made for children 12 and under need a Children’s Product Certificate based on third-party testing, and safety gear such as climbing equipment carries extra requirements. Knives and some tools have their own listing rules.',
        },
        {
          id: 'broad-terms',
          question: 'Should I bid on broad terms like golf or fitness?',
          answer:
            'Rarely at scale. Broad terms pull in many shoppers in the sport, and few of them want your product. We put the budget on specific searches by model, level and use, and keep broad terms only when they sell.',
        },
        {
          id: 'hero-images-importance',
          question: 'How important are hero images for sports products?',
          answer:
            'Very. Wedge Guys had a better product than the brands around it, but weaker main images. We redesigned them and test every change through Amazon experiments, so only the winners stay. Elite Jumps lifted conversion 56% on optimized listings.',
        },
        {
          id: 'how-long-results',
          question: 'How long until results for a sports brand?',
          answer:
            'Waste cuts and image fixes can show in the first quarter: Elite Jumps’ revenue grew 124% in 3 months. In a seasonal category, results build best when the work is done before the peak.',
        },
        {
          id: 'own-site',
          question: 'Can you run a sports brand that also sells on its own site?',
          answer:
            'Yes. Wedge Guys sells on Amazon and on its own site, and we run the Amazon side on its own plan. Meta and Google Ads can be added where they help.',
        },
      ],
      sideCard: {
        avatar: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif',
        name: 'Alex Stoykov',
        role: 'CEO @ Olifant Digital',
        heading: 'Getting ready for your season?',
        description: 'Get a plan for targeting, images and budgets built around your sport’s calendar.',
        buttonLabel: 'Get your free marketing plan',
        to: '/free-marketing-plan?industry=sports-outdoors',
      },
    },
  },
  fashionAccessories: {
    slug: "fashion-accessories",
    categoryName: "Fashion & Accessories",
  // Section 1 :- Hero 
    hero: {
      title: "Amazon Agency for Fashion and Accessories Brands",
      subtitle: "Olifant Digital runs Amazon for wallet, leather goods, bag and apparel brands: strategy, PPC, listings, A+ content, Brand Stores and account health. We keep your Amazon on-brand and scale your revenue and profit.",
      ctaTo: "/resources/free-marketing-plan?industry=fashion-accessories",
      guaranteeText: "If performance does not improve in 60 days, we refund our management fees"
    },

    // Section 2 :-  Operations
    operations: {
      barTitle: "Your fashion account, run day to day",
      marketplace: "amazon.com",
      leftLabel: "What we run for your fashion brand",
      capabilities: [
        {
          id: "ppc",
          title: "PPC",
          description: "Bids per child ASIN"
        },
        {
          id: "catalog",
          title: "Catalog",
          description: "Variations rebuilt"
        },
        {
          id: "a",
          title: "A+",
          description: "On brand, every product line"
        },
        {
          id: "brand-store",
          title: "Brand Store",
          description: "One consistent look"
        },
        {
          id: "launches",
          title: "Launches",
          description: "Ready on day one"
        },
        {
          id: "reporting",
          title: "Reporting",
          description: "TACoS per ASIN"
        }
      ],
      footprintLabel: "Our footprint",
      footprintSubtext: "Fashion and accessories brands we run on Amazon",
      footprintTags: [
        "Wallets",
        "Leather goods",
        "Bags",
        "Apparel"
      ],
      brandsLabel: "Brands include",
      brands: [
        {
          id: "ekster",
          name: "Ekster"
        },
        {
          id: "bullstrap",
          name: "Bullstrap"
        },
        {
          id: "jack-georges",
          name: "Jack Georges"
        }
      ],
      resultsLinkText: "See their results",
      resultsLinkTo: "#brands",
      rightCard: {
        dateLabel: "Ekster",
        statValue: "$688,406",
        statCaption: "more yearly Amazon profit, with its wallets in the top 3 of the US category",
        listingsTitle: "Live listings of brands we manage",
        listings: [
          {
            id: "listing-1",
            name: "EKster",
            title: "Pop-up leather wallet with RFID blocking and card storage",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b03584d6f6e8fb8603e91aa_cs-401d708ad4a1.webp",
            imgAlt: "Ekster listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0BMM8KFJ8"
          },
          {
            id: "listing-2",
            name: "Bullstrap",
            title: "Leather phone case with card holder for iPhone",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b035855930835fccdcc8ec3_cs-82e799ca9a61.webp",
            imgAlt: "Bullstrap listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0HJZYMC1W"
          },
          {
            id: "listing-3",
            name: "Jack Georges",
            title: "Handcrafted leather bag for everyday carry",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b03585c8d677b53592164ff_cs-604bf3347b25.webp",
            imgAlt: "Jack Georges listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0C62QVXX4"
          }
        ]
      }
    },

      // Section 3 :- Key Facts 
    keyFacts: {
      heading: "Key facts for fashion and accessories brands",
      updatedLabel: "Updated November 2026",
      reviewerName: "Alex Stoykov",
      reviewerTitle: "CEO of Olifant Digital",
      reviewerTo: "/about/alex-stoykov",
      stats: [
        {
          id: "median-acos",
          value: "29.6%",
          descriptionParts: [
            "median ACoS on fashion accounts (all our accounts: 34.8%)"
          ]
        },
        {
          id: "median-cpc",
          value: "$0.63",
          descriptionParts: [
            "median cost per click on fashion accounts (all our accounts: $1.80)"
          ]
        },
        {
          id: "ad-conversion",
          value: "3.3%",
          descriptionParts: [
            "of fashion ad clicks turned into orders, median (all our accounts: 8.2%)"
          ]
        },
        {
          id: "elster-profit",
          value: "$688,406",
          descriptionParts: [
            "more yearly Amazon profit for ",
            {
              label: "Elster",
              to: "/case-studies/elster"
            },
            ", with its wallets in the top 3 of the US category"
          ]
        },
        {
          id: "experience",
          value: "7+ years",
          descriptionParts: [
            "of Amazon experience for each specialist on fashion accounts, at an Amazon Ads Partner with 50+ accounts"
          ]
        }
      ],
      sourceText: "Source: the fashion accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies."
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: "SELLING FASHION ON AMAZON",
      heading: "What is different about selling fashion and accessories on Amazon",
      subtext: "Fashion on Amazon is cheap to advertise and hard to convert. The look, the catalog and the fit decide whether a premium brand stands out from lookalikes.",
      cards: [
        {
          id: "the-look",
          badge: "LOK",
          title: "The look",
          points: [
            "Shoppers buy the look before the product",
            "Lifestyle images and A+ kept on brand",
            "A Brand Store for each product line"
          ]
        },
        {
          id: "variations",
          badge: "VAR",
          title: "Variations",
          points: [
            "Colors, sizes and models under one parent listing",
            "Duplicates merged so reviews add up",
            "Missing children added before launch"
          ]
        },
        {
          id: "size-and-fit",
          badge: "FIT",
          title: "Size and fit",
          points: [
            "Apparel needs size options and size class attributes",
            "Brand-specific size charts help cut returns",
            "Fit and compatibility shown in the images"
          ]
        },
        {
          id: "brand-protection",
          badge: "BRD",
          title: "Brand protection",
          points: [
            "Brand Registry for catalog control",
            "Branded search kept funded",
            "Lookalikes watched on your keywords"
          ]
        },
        {
          id: "search-and-ads",
          badge: "ADS",
          title: "Search and ads",
          points: [
            "Cheapest clicks of any category we run",
            "Lowest ad conversion we see",
            "Bids set per ASIN against TACoS"
          ]
        }
      ],
      ctaCard: {
        badge: "PLAN",
        title: "Is your Amazon on brand?",
        description: "Send us your brand. We check your listings, A+ and Brand Store for a consistent look and message, and show you the gaps.",
        linkText: "Get your free marketing plan",
        linkTo: "/resources/free-marketing-plan?industry=fashion-accessories"
      },
      bottomNote: "Size and catalog rules as published by Amazon. Requirements differ by product type and market."
    },

    // Section 5 :- Fashion Data
    fashionData: {
      eyebrow: "OUR FASHION DATA",
      heading: "What our fashion and accessories data shows",
      subtext: "Median results per account from the Amazon.com accounts we manage, September 2026. Fashion has the cheapest clicks and the lowest conversion we see, so the listing decides almost everything.",
      tableHeaders: {
        category: "CATEGORY",
        acos: "MEDIAN ACOS",
        conversion: "MEDIAN AD CONVERSION"
      },
      rows: [
        {
          id: "fashion-and-accessories-brands",
          category: "Fashion and accessories brands",
          acosValue: "29.6%",
          acosBarPercent: 50,
          conversionValue: "3.3%",
          conversionBarPercent: 22,
          highlighted: false
        },
        {
          id: "all-categories-we-manage",
          category: "All categories we manage",
          acosValue: "34.8%",
          acosBarPercent: 58,
          conversionValue: "8.2%",
          conversionBarPercent: 50,
          highlighted: false
        }
      ],
      footnote: "Conversion is orders per ad click, 7-day attribution.",
      fourThingsHeading: "Four things we see in fashion accounts",
      cards: [
        {
          id: "clicks",
          tag: "CLICKS",
          title: "The lowest CPC in our data.",
          description: "A median CPC of $0.63 against $1.80 across our accounts."
        },
        {
          id: "conversion",
          tag: "CONVERSION",
          title: "Conversion is the lowest in our data.",
          description: "3.3% of ad clicks became orders, against 8.2%. Shoppers browse many styles first."
        },
        {
          id: "order-value",
          tag: "ORDER VALUE",
          title: "Higher AOV than average.",
          description: "A median order of $82.61 against $41.52. Higher prices help cover the click cost."
        },
        {
          id: "acos",
          tag: "ACOS",
          title: "ACoS below average.",
          description: "29.6% median ACoS against 34.8%. Cheap clicks and a high order value balance low conversion."
        }
      ],
      fourThingsNote: "Fashion ad cost is judged against conversion per style."
    },

    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: "FASHION RESULTS",
      heading: "Fashion and accessories brands we run on Amazon",
      subtext: "A smart wallet brand whose Amazon channel had gone flat, and a leather goods brand whose Amazon pages did not look like one brand.",
      featuredCards: [
        {
          id: "ekster-result",
          name: "Ekster",
          subtitle: "Smart wallets · US and EU",
          marketplace: "US · EU",
          statValue: "$688,406",
          statLabel: "more yearly Amazon profit",
          description: "Catalog rebuilt into parent-child variations, listing creative, A+ and a Brand Store built on brand, then PPC moved beyond branded search. Wallets reached the top 3 of the US category.",
          caseStudyLabel: "Case study",
          caseStudyTo: "/case-studies/elster",
          amazonLabel: "View on Amazon",
          amazonUrl: "https://www.amazon.com/stores/Ekster/page/F91074DD-81A1-413E-B753-AB7DC2C4A16",
          images: [
            {
              id: "ekster-result-1",
              imgUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a43b86fcb0de5291e671e02_Ekster-p-800.webp",
              alt: "Ekster wallets"
            },
            {
              id: "ekster-result-2",
              imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b035852702f8f576735614a_cs-ca45941e6a23.webp",
              alt: "Ekster wallets"
            }
          ]
        },
        {
          id: "bullstrap-result",
          name: "Bullstrap",
          subtitle: "Leather goods and tech accessories",
          marketplace: "UK",
          statValue: "+85%",
          statLabel: "monthly Amazon revenue",
          description: "Listings, A+ and a Brand Store built, an Amazon-native creative style produced and PPC rebuilt by SKU. New products now ramp up from their first week.",
          caseStudyLabel: "Case study",
          caseStudyTo: "/case-studies/bullstrap",
          amazonLabel: "View on Amazon",
          amazonUrl: "https://www.amazon.com/stores/Bullstrap/page/9F3FBC70-A183-46CB-AC4C-54C71A64A7DA",
          images: [
            {
              id: "bullstrap-result-1",
              imgUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a43d9cdd16bd8871c4ea19c_bullstrap%20image-p-800.webp",
              alt: "Bullstrap leather accessories"
            },
            {
              id: "bullstrap-result-2",
              imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b03585ade72cef1e998feb4_cs-2f567dda2247.webp",
              alt: "Bullstrap leather accessories"
            }
          ]
        }
      ],
      bottomCards: [
        {
          id: "partner-stat",
          variant: "light",
          eyebrow: "AMAZON ADS PARTNER",
          statValue: "50+",
          description: "Amazon accounts we work on across marketplaces"
        },
        {
          id: "revenue-stat",
          variant: "light",
          eyebrow: "REVENUE",
          statValue: "6X",
          description: "revenue compared with its previous agencies"
        },
        {
          id: "storefront-cta",
          variant: "dark",
          title: "Want one consistent look on every listing, A+ page and your Brand Store?",
          linkText: "See how we design Brand Stores",
          linkTo: "/services/amazon-storefront-design"
        }
      ],
      footnote: "Product photos from each brand’s live Amazon listings. Other images and figures from each brand’s published case study."
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: "OUR APPROACH",
      heading: "What holds fashion and accessories brands back on Amazon",
      subtext: "Four things that hold brands back, with the fix for each.",
      items: [
        {
          id: "looks-generic",
          title: "A premium brand that looks generic",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "On its own site the brand looks premium. On Amazon it sits next to cheaper copies and looks the same.",
            body: "Fashion shoppers buy the look first. Plain listings do not show buyers why the product costs more."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We keep every Amazon page on brand.",
            body: "Lifestyle images, A+ modules and a Brand Store with one consistent look and message, with listings written to rank without losing your voice. Elster added $688,406 in yearly Amazon profit."
          },
          card: {
            cardTitle: "One brand, every Amazon page",
            badge: "ELSTER",
            leftColHeader: "METRIC",
            rightColHeader: "RESULT",
            rows: [
              {
                left: "Yearly profit added",
                right: "$688,406"
              },
              {
                left: "Category position",
                right: "Top 3 smart wallets, US"
              },
              {
                left: "Markets",
                right: "US and EU"
              },
              {
                left: "Catalog",
                right: "Parent-child rebuilt"
              }
            ],
            note: "From the Elster case study.",
            footer: {
              title: "Elster added $688,406 in yearly profit.",
              subtitle: "Premium smart wallet brand.",
              linkText: "Read the case study",
              linkTo: "/case-studies/elster"
            }
          }
        },
        {
          id: "cheap-clicks",
          title: "Cheap clicks, few orders",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "Clicks cost little, so spend grows quietly, but only a few shoppers in a hundred buy.",
            body: "Fashion has the cheapest clicks and the lowest conversion in our data. Shoppers browse many styles before they choose."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We spend on the searches that convert.",
            body: "Branded search kept funded, category and competitor keywords added where the listing converts, and bids set per ASIN against TACoS."
          },
          card: {
            cardTitle: "Where fashion ad spend works",
            badge: "SEPTEMBER 2026",
            leftColHeader: "METRIC",
            rightColHeader: "FASHION VS ALL ACCOUNTS",
            rows: [
              {
                left: "Median order value",
                right: "$82.61 vs $41.52"
              },
              {
                left: "Median CPC",
                right: "$0.63 vs $1.80"
              },
              {
                left: "Ad conversion",
                right: "3.3% vs 8.2%"
              },
              {
                left: "Median ACoS",
                right: "29.6% vs 34.8%"
              }
            ],
            note: "Sponsored Products medians per account on Amazon.com, from the accounts we manage.",
            footer: {
              title: "Cheap clicks only pay when the page converts.",
              subtitle: "Run by our PPC team.",
              linkText: "See PPC Management",
              linkTo: "/services/amazon-ppc-management"
            }
          }
        },
        {
          id: "catalog-cannot-scale",
          title: "A catalog that cannot scale",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "Duplicate listings, split variations and missing sizes. Every new product takes weeks and launches slowly.",
            body: "Colors, sizes and models multiply fast, and a messy catalog splits reviews and confuses shoppers."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We rebuild the catalog so every launch is faster.",
            body: "Parent-child variations, duplicates merged and one template every new SKU plugs into, with keywords, creative and ads ready on day one. Bullstrap’s new products now ramp from the first week."
          },
          card: {
            cardTitle: "The fashion catalog check",
            badge: "PER BRAND",
            leftColHeader: "ELEMENT",
            rightColHeader: "WHAT WE DO",
            rows: [
              {
                left: "Variations",
                right: "Colors, sizes and models under one parent"
              },
              {
                left: "Duplicates",
                right: "Merged so reviews add up"
              },
              {
                left: "Size info",
                right: "Size charts and fit notes"
              },
              {
                left: "Compatibility",
                right: "Device and model fit shown clearly"
              },
              {
                left: "New SKUs",
                right: "One template, ready at launch"
              }
            ],
            note: "Covers every listing.",
            footer: {
              title: "A clean catalog makes launches faster.",
              subtitle: "Example: Bullstrap, +85% monthly revenue.",
              linkText: "Read the case study",
              linkTo: "/case-studies/bullstrap"
            }
          }
        },
        {
          id: "turning-off-searches",
          title: "Turning off the searches that build the brand",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "A style term looks expensive next to its sales and is switched off. The product ranks lower on that search, and so do the sales that came without a click.",
            body: "Fashion clicks are cheap, but low conversion means ads alone seldom pay. Rank on style and fit searches is where the money comes from."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We read every keyword on profit and organic rank.",
            body: "Each keyword is checked for the revenue and profit it adds, each product’s rank is tracked per style, terms that move rank stay live at a higher ACoS, spend is judged on TACoS, and the words go into titles, bullets and A+."
          },
          card: {
            cardTitle: "How style searches are run",
            badge: "PER KEYWORD",
            leftColHeader: "SEARCH TYPE",
            rightColHeader: "WHAT WE DO",
            rows: [
              {
                left: "Style terms",
                right: "Rank built per color"
              },
              {
                left: "Fit and use terms",
                right: "Kept live, answered in the bullets"
              },
              {
                left: "Brand terms",
                right: "Protected at low cost"
              },
              {
                left: "Rival terms",
                right: "Cut when they never convert"
              },
              {
                left: "Every week",
                right: "Rank and TACoS per ASIN"
              }
            ],
            note: "Reviewed with your catalog team.",
            footer: {
              title: "Rank on style searches costs nothing per click.",
              subtitle: "Organic rank built on the same keywords as your ads.",
              linkText: "See Amazon SEO",
              linkTo: "/services/amazon-seo"
            }
          }
        }
      ]
    },

     // Section 8 :- Team Proof
    teamProof: {
      heading: "Wallet, leather goods and apparel brands run by a team that keeps every listing on brand",
      subtext: "Brands we run include Elster wallets in the US and Europe, Bullstrap leather tech accessories and Jack Georges leather goods.",
      stats: [
        {
          id: "client-revenue",
          value: "$100M+",
          label: "Annual client revenue we manage"
        },
        {
          id: "accounts-managed",
          value: "50+",
          label: "Amazon accounts managed"
        },
        {
          id: "years-experience",
          value: "7+",
          label: "Years on Amazon, every specialist"
        },
        {
          id: "client-retention",
          value: "98%",
          label: "Client retention rate"
        }
      ]
    },

     // Section 9 :-  Process
    process: {
      eyebrow: "OUR PROCESS",
      heading: "Your first 90 days with our Amazon team",
      subtext: "We audit the whole account first, then rebuild the catalog, the listings and creative, and scale PPC once the pages convert.",
      setupTag: "FIRST: AUDIT AND SETUP",
      setupSteps: [
        {
          number: "1",
          title: "Full account audit",
          description: "PPC, ACoS, TACoS, profit per product, stock and the full catalog reviewed, with every duplicate and missing size on the list.",
          includedLabel: "What's included:",
          bullets: [
            "PPC and profit",
            "Catalog map",
            "Variation gaps"
          ]
        },
        {
          number: "2",
          title: "Rebuild the structure",
          description: "Parent-child variations rebuilt and duplicates merged, with one template for new SKUs.",
          includedLabel: "What's included:",
          bullets: [
            "Parent-child rebuilt",
            "Merged listings",
            "SKU template"
          ]
        }
      ],
      loopTag: "THEN: LISTINGS, ADS, LAUNCH AND SCALE",
      loopSteps: [
        {
          number: "3",
          title: "Rewrite and restyle",
          description: "Titles, bullets and backend keywords rewritten for search, with lifestyle images and A+ that keep the brand consistent on every listing.",
          includedLabel: "What's included:",
          bullets: [
            "Search copy",
            "Lifestyle images",
            "A+ modules"
          ]
        },
        {
          number: "4",
          title: "Open the Brand Store",
          description: "A Brand Store with the same look and message that guides shoppers through each product line.",
          includedLabel: "What's included:",
          bullets: [
            "Brand Store",
            "Product line pages",
            "Drive traffic from ads"
          ]
        },
        {
          number: "5",
          title: "Rebuild PPC and organic rank",
          description: "Branded search protected, then category and competitor keywords added to grow organic rank, with bids per SKU against TACoS.",
          includedLabel: "What's included:",
          bullets: [
            "Branded protection",
            "Organic rank tracking",
            "Bids per SKU"
          ]
        },
        {
          number: "6",
          title: "Launch and expand",
          description: "Every launch starts with keyword data, creative and ads ready, and winners move to more marketplaces.",
          includedLabel: "What's included:",
          bullets: [
            "Launch kit",
            "New marketplaces",
            "Test per ASIN"
          ]
        }
      ],
      loopConnectors: {
        top: "Daily PPC",
        right: "Organic rank",
        bottom: "Launch",
        left: "Weekly profit review"
      },
      growthEngine: {
        title: "Growth Engine",
        subtitle: "Bids, budgets and search terms worked every day for maximum profit"
      },
      dailyPpc: {
        eyebrow: "DAILY PPC",
        heading: "How our PPC grows your revenue and profit",
        pillars: [
          {
            number: "1",
            title: "Goals by product",
            description: "We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit."
          },
          {
            number: "2",
            title: "Ads that build organic rank",
            description: "Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales."
          },
          {
            number: "3",
            title: "Worked every day",
            description: "A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week."
          },
          {
            number: "4",
            title: "Scale profitable products",
            description: "Budget moves to the products and keywords with room to grow, and new products launch with ads ready."
          }
        ]
      }
    },

    // Section 10 :-    OLIFANT AI
    olifantAi: {
      lineSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg",
      eyebrow: "OLIFANT AI",
      heading: "Every bid and budget change is backed by data and made by a specialist",
      subtext: "Olifant AI adjusts bids at SKU level every day, so spend follows the styles that convert. Specialists decide where the budget goes.",
      topLayer: {
        label: "Tech",
        description: "Daily keyword and order data",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        imageAlt: "Olifant AI block showcase"
      },
      middleLayer: {
        calloutText: "You are here!",
        arrowSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        imageAlt: "Client position in Olifant AI process"
      },
      bottomLayer: {
        label: "Talent",
        description: "Specialists act the same day",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
        imageAlt: "Olifant team bridging between client and tech"
      },
      mobileRows: [
        {
          id: "mobile-tech",
          title: "Tech",
          subtitle: "Daily keyword and order data",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
          imageAlt: "Olifant AI block showcase",
          highlighted: false
        },
        {
          id: "mobile-you",
          title: "You are here",
          subtitle: "Your brand, your goals and your data",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
          imageAlt: "Client position in Olifant AI process",
          highlighted: true
        },
        {
          id: "mobile-talent",
          title: "Talent",
          subtitle: "Specialists act the same day",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
          imageAlt: "Olifant team bridging between client and tech",
          highlighted: false
        }
      ]
    },

    // Section 11 :-  Founders
    founders: {
      eyebrow: "IN THEIR WORDS",
      heading: "Hear it from the founders",
      subtext: "Owners of fashion brands on working with the team that runs their Amazon accounts.",
      items: [
        {
          id: "ekster-founder",
          quote: "Olifant Digital rebuilt our Amazon channel and turned it into a real revenue and profit driver. Their team is always one step ahead, proactively monitoring performance and making smart optimizations without us having to ask or micromanage.",
          name: "Olivier Moreno",
          role: "Founder & Creative Director at Elster",
          avatar: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a0209fcd56b7758a881b93d_olivier_momma_ekter_3x.webp",
          linkText: "Read the case study",
          linkTo: "/case-studies/elster"
        },
        {
          id: "bullstrap-founder",
          quote: "For the first time our brand on Amazon feels like a true extension of our brand, not just another sales channel. We are scaling profitably, hitting our revenue goals, and still achieving our desired margins. That’s game-changing!",
          name: "Claudio Cantu",
          role: "Co-Founder & CEO at Bullstrap",
          avatar: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a43f5762f3c85e8e5b42c5f_img%20(3).webp",
          linkText: "Read the case study",
          linkTo: "/case-studies/bullstrap"
        }
      ]
    },
    // Section 12 :-   Team
    team: {
      eyebrow: "YOUR TEAM",
      heading: "Meet our Amazon team",
      subtext: "A full team protects your brand’s look on every page, led by specialists with 7+ years on Amazon.",
      members: [
        {
          id: "account-manager",
          title: "Account manager",
          description: "Your main contact. Keeps launches, the Brand Store and the monthly TACoS review per product on track.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          imageAlt: "Account manager illustration",
          flip: false
        },
        {
          id: "ppc-specialists",
          title: "PPC specialists",
          description: "Set bids per ASIN and keep branded search protected.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          imageAlt: "PPC specialists illustration",
          flip: false
        },
        {
          id: "listing-specialists",
          title: "Listing specialists",
          description: "Write listings with size, fit and material details matched to style searches.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          imageAlt: "Listing specialists illustration",
          flip: false
        },
        {
          id: "designers",
          title: "Designers",
          description: "Keep lifestyle images, A+ and the Brand Store on brand and consistent.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          imageAlt: "Designers illustration",
          flip: false
        },
        {
          id: "video-editors",
          title: "Video editors",
          description: "Edit styling and detail videos for listings and Sponsored Brands.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          imageAlt: "Video editors illustration",
          flip: false
        },
        {
          id: "catalog-and-account-health",
          title: "Catalog and account health",
          description: "Rebuild color and size variations, protect the catalog through Brand Registry and track stock.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          imageAlt: "Catalog and account health illustration",
          flip: true
        }
      ]
    },

    // Section 13 :-   Why US
    whyUs: {
      eyebrow: "WHY US",
      heading: "Why work with Olifant Digital",
      subtext: "What you get when we work together.",
      pillars: [
        {
          id: "fashion-results",
          title: "Fashion results",
          description: "Elster added $688,406 in yearly Amazon profit and Bullstrap grew monthly revenue 85%.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          iconAlt: "Fashion results icon"
        },
        {
          id: "on-brand-everywhere",
          title: "On brand everywhere",
          description: "Listings, A+ and Brand Store with one consistent look and message.",
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: "On brand everywhere icon"
        },
        {
          id: "clean-catalog",
          title: "Clean catalog",
          description: "Variations and templates that make every launch faster.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          iconAlt: "Clean catalog icon"
        },
        {
          id: "margins-that-hold",
          title: "Margins that hold",
          description: "Bids per ASIN against TACoS, so margins hold as revenue grows.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          iconAlt: "Margins that hold icon"
        }
      ],
      comparison: {
        heading: "How Olifant Digital compares",
        caption: "Olifant Digital vs a general Amazon agency vs doing it yourself",
        swipeHint: "Swipe to compare →",
        columns: [
          {
            key: "olifant",
            label: "Olifant Digital",
            highlight: true
          },
          {
            key: "agency",
            label: "A general Amazon agency",
            highlight: false
          },
          {
            key: "diy",
            label: "Doing it yourself",
            highlight: false
          }
        ],
        rows: [
          {
            id: "fashion-brands-we-run",
            feature: "Fashion brands we run",
            values: {
              olifant: "On Amazon.com, from wallets to apparel",
              agency: "Depends on the agency",
              diy: "Only yours"
            }
          },
          {
            id: "creative",
            feature: "Creative",
            values: {
              olifant: "Lifestyle images, A+ and Brand Store at DTC level",
              agency: "Depends on the agency",
              diy: "Product shots only"
            }
          },
          {
            id: "catalog",
            feature: "Catalog",
            values: {
              olifant: "Parent-child variations, duplicates merged",
              agency: "Fixed when it breaks",
              diy: "Split listings"
            }
          },
          {
            id: "branded-search",
            feature: "Branded search",
            values: {
              olifant: "Kept funded and defended",
              agency: "Often the whole budget",
              diy: "Not watched"
            }
          },
          {
            id: "keywords",
            feature: "Keywords",
            values: {
              olifant: "Category and competitor terms that convert",
              agency: "Mostly branded",
              diy: "Brand name only"
            }
          },
          {
            id: "bids",
            feature: "Bids",
            values: {
              olifant: "Per ASIN against TACoS",
              agency: "Per campaign",
              diy: "Set once"
            }
          },
          {
            id: "launches",
            feature: "Launches",
            values: {
              olifant: "Keywords, creative and ads ready on day one",
              agency: "Depends on the agency",
              diy: "Listing first, ads later"
            }
          },
          {
            id: "markets",
            feature: "Markets",
            values: {
              olifant: "US and EU from one template",
              agency: "Depends on the agency",
              diy: "One market at a time"
            }
          }
        ]
      }
    },

    // Section 14 :-   CTA
    cta: {
      heading: "How working with us starts",
      subtext: "Before you sign, you see the catalog map, the creative gaps and where the ad budget would go.",
      steps: [
        {
          id: "step-1",
          number: "1",
          title: "Share your range",
          description: "Your lines, best sellers, launch plans and the markets you sell in.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg",
          badgeAlt: "step one"
        },
        {
          id: "step-2",
          number: "2",
          title: "Get the plan",
          description: "A catalog map, creative review for priorities, the PPC plan and a launch template.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg",
          badgeAlt: "step two"
        },
        {
          id: "step-3",
          number: "3",
          title: "Meet your team",
          description: "The account manager and specialists who would run it, then a start date.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg",
          badgeAlt: "step three"
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },

    // Section 15 :-  Related
    related: {
      eyebrow: "RELATED SERVICES",
      servicesHeading: "Amazon services for fashion and accessories brands",
      services: [
        {
          id: "amazon-brand-management",
          title: "Amazon Brand Management",
          description: "Brand Registry, Brand Store and a brand that looks and reads the same on every listing.",
          ctaLabel: "Learn more",
          to: "/services/amazon-brand-management"
        },
        {
          id: "amazon-ppc-management",
          title: "Amazon PPC Management",
          description: "Bids per ASIN, branded defense and category growth, managed daily.",
          ctaLabel: "Learn more",
          to: "/services/amazon-ppc-management"
        },
        {
          id: "amazon-storefront-design",
          title: "Amazon Storefront Design",
          description: "Brand Stores that guide shoppers through each product line.",
          ctaLabel: "Learn more",
          to: "/services/amazon-storefront-design"
        }
      ],
      guidesHeading: "Guides for fashion brands on Amazon",
      guides: [
        {
          id: "how-to-scale-a-fashion-brand-on-amazon",
          badge: "GUIDE",
          title: "How to scale a fashion brand on Amazon",
          description: "Variations, TACoS and seasonal scaling for fashion and accessories brands.",
          ctaLabel: "Read the guide",
          to: "/blog/how-to-scale-a-fashion-brand-on-amazon"
        },
        {
          id: "a-content-for-fashion-listings",
          badge: "GUIDE",
          title: "A+ Content for fashion listings",
          description: "Lifestyle images, size and material modules, and one consistent brand look.",
          ctaLabel: "Read the guide",
          to: "/blog/a-plus-content-for-fashion-listings"
        },
        {
          id: "best-amazon-agencies-for-fashion-and-app",
          badge: "COMPARISON",
          title: "Best Amazon agencies for fashion and apparel",
          description: "Agencies compared on variations, returns, PPC results and profit reporting.",
          ctaLabel: "Read the comparison",
          to: "/blog/best-amazon-agencies-for-fashion-and-apparel"
        }
      ],
      otherIndustries: {
        label: "Other industries we run",
        items: [
          {
            id: "home-kitchen",
            label: "Home & Kitchen",
            to: "/industries/home-kitchen"
          },
          {
            id: "sports-outdoors",
            label: "Sports & Outdoors",
            to: "/industries/sports-outdoors"
          },
          {
            id: "beauty-personal-care",
            label: "Beauty & Personal Care",
            to: "/industries/beauty-personal-care"
          },
          {
            id: "pet",
            label: "Pet Products",
            to: "/industries/pet"
          },
          {
            id: "food-beverage",
            label: "Food & Beverage",
            to: "/industries/food-beverage"
          },
          {
            id: "supplements",
            label: "Supplements & Health",
            to: "/industries/supplements"
          },
          {
            id: "baby-kids",
            label: "Baby & Kids",
            to: "/industries/baby-kids"
          },
          {
            id: "electronics",
            label: "Electronics & Tech",
            to: "/industries/electronics"
          },
          {
            id: "all-industries",
            label: "All industries",
            to: "/industries",
            highlight: true
          }
        ]
      }
    },
    //  Section 16 :-   FQA
    faq: {
      heading: "Frequently asked questions",
      subtext: "Don’t see your question? We’ll cover it during your free Amazon marketing plan.",
      items: [
        {
          id: "what-does-an-amazon-agency-for-fashion-b",
          question: "What does an Amazon agency for fashion brands do?",
          answer: "It runs and scales a fashion or accessories brand on Amazon: catalog and variations rebuilt, listings and A+ written for search and style, a Brand Store and PPC with bids per ASIN. Profit is reported per product as TACoS."
        },
        {
          id: "do-you-work-with-fashion-and-accessories",
          question: "Do you work with fashion and accessories brands on Amazon today?",
          answer: "Yes. We run Amazon for fashion and accessories brands every day. Elster added $688,406 in yearly Amazon profit, with its wallets in the top 3 of its US category, and Bullstrap grew monthly revenue 85%."
        },
        {
          id: "why-do-fashion-products-convert-so-littl",
          question: "Why do fashion products convert so little on Amazon?",
          answer: "Shoppers browse many styles before choosing. Our fashion accounts converted 3.3% of ad clicks in September 2026, our lowest rate of any category, against 8.2%. Clicks were the cheapest, at a median $0.63, and orders were larger, at a median $82.61."
        },
        {
          id: "how-do-you-protect-a-premium-brand-on-am",
          question: "How do you protect a premium brand on Amazon?",
          answer: "With listings, A+ images and a Brand Store that look like your own site, catalog control through Brand Registry and a funded branded-search campaign, so lookalike sellers do not take shoppers who searched for you."
        },
        {
          id: "how-should-fashion-variations-be-set-up-",
          question: "How should fashion variations be set up on Amazon?",
          answer: "Colors, sizes and models should sit under one parent listing, so reviews add up and shoppers can switch without leaving the page. For apparel, Amazon asks for a size system and size attributes, and brand-specific size charts help cut returns."
        },
        {
          id: "should-fashion-brands-spend-on-branded-k",
          question: "Should fashion brands spend on branded keywords?",
          answer: "Yes. Branded search protects shoppers who already want you. Growth comes from category and competitor keywords, added once the listing converts. Elster kept branded search funded and moved more budget to broad terms."
        },
        {
          id: "do-you-take-fashion-brands-to-europe",
          question: "Do you take fashion brands to Europe?",
          answer: "Yes. Elster’s US results were the base for its EU channel, with one catalog template used for each new SKU in both markets."
        },
        {
          id: "how-long-until-results-for-a-fashion-bra",
          question: "How long until results for a fashion brand?",
          answer: "Catalog and listing work comes first and lifts the first weeks. PPC gains follow once the pages convert. Bullstrap’s new products now ramp from their first week."
        },
        {
          id: "can-you-launch-new-styles-on-amazon",
          question: "Can you launch new styles on Amazon?",
          answer: "Yes. Every new SKU launches with keyword data, ready creative and ads set up behind it, so it reaches profit sooner. Bullstrap’s new styles now ramp up faster than they did with its previous agencies."
        }
      ],
      sideCard: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        heading: "Launching a new collection?",
        description: "Get a plan for catalog, creative and ads that keeps your brand premium on Amazon.",
        buttonLabel: "Get your free marketing plan",
        to: "/free-marketing-plan?industry=fashion-accessories"
      }
    }
  },
  electronics: {
    slug: "electronics",
    categoryName: "Electronics & Tech",
    
    // Section 1 :- Hero
    hero: {
      title: "Amazon Agency for Electronics and Tech Brands",
      subtitle: "Olifant Digital runs Amazon for electronics and tech brands, from wearables to wellness devices: strategy, PPC, listings, A+ content, account health and new model launches. We scale revenue and profit with PPC worked every day and listings that convert careful buyers.",
      ctaTo: "/resources/free-marketing-plan?industry=electronics",
      guaranteeText: "If performance does not improve in 60 days, we refund our management fees"
    },

     // Section 2 :- Operations
    operations: {
      barTitle: "Your electronics account, run day to day",
      marketplace: "amazon.com",
      leftLabel: "What we run for your electronics brand",
      capabilities: [
        {
          id: "ppc",
          title: "PPC",
          description: "Worked every day for profit"
        },
        {
          id: "organic-rank",
          title: "Organic rank",
          description: "Main searches ranked"
        },
        {
          id: "listings",
          title: "Listings",
          description: "Built to convert"
        },
        {
          id: "a-and-video",
          title: "A+ and video",
          description: "Answer buyer doubts"
        },
        {
          id: "account-health",
          title: "Account health",
          description: "Battery and claim checks"
        },
        {
          id: "reporting",
          title: "Reporting",
          description: "TACoS per ASIN"
        }
      ],
      footprintLabel: "Our footprint",
      footprintSubtext: "Electronics and tech brands we run on Amazon",
      footprintTags: [
        "Wearables",
        "Light therapy",
        "Fertility",
        "Wellness devices"
      ],
      brandsLabel: "Brands include",
      brands: [
        {
          id: "ultrahuman",
          name: "Ultrahuman"
        },
        {
          id: "inito",
          name: "Inito"
        },
        {
          id: "ayo",
          name: "AYO"
        }
      ],
      resultsLinkText: "See their results",
      resultsLinkTo: "#brands",
      rightCard: {
        dateLabel: "Inito",
        statValue: "+115%",
        statCaption: "Amazon growth last year, since starting with us",
        listingsTitle: "Live listings of brands we manage",
        listings: [
          {
            id: "listing-1",
            name: "Ultrahuman",
            title: "Smart ring for sleep, recovery and heart rate tracking",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b03607075ff8ade2ccf71cf_cs-810002793429.webp",
            imgAlt: "Ultrahuman listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0H1N5VLSN"
          },
          {
            id: "listing-2",
            name: "Inito",
            title: "Fertility monitor with hormone and ovulation tracking",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b03606feb4f0c206599cc1a_cs-f528154dcc41.webp",
            imgAlt: "Inito listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0GM5P3D6F"
          },
          {
            id: "listing-3",
            name: "AYO",
            title: "Light therapy wearable for sleep, focus and energy",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b03606eeb4f0c206599cbdf_cs-ac7408171e74.webp",
            imgAlt: "AYO listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0B88BCDXQ"
          }
        ]
      }
    },

     // Section 3 :- Key Facts
    keyFacts: {
      heading: "Key facts for electronics and tech brands",
      updatedLabel: "Updated November 2026",
      reviewerName: "Alex Stoykov",
      reviewerTitle: "CEO of Olifant Digital",
      reviewerTo: "/about/alex-stoykov",
      stats: [
        {
          id: "median-acos",
          value: "18.4%",
          descriptionParts: [
            "median ACoS on electronics and tech accounts (all our accounts: 34.8%)"
          ]
        },
        {
          id: "median-cpc",
          value: "$1.09",
          descriptionParts: [
            "median cost per click on electronics and tech accounts (all our accounts: $1.80)"
          ]
        },
        {
          id: "ad-conversion",
          value: "6.1%",
          descriptionParts: [
            "of electronics and tech ad clicks turned into orders, median (all our accounts: 8.2%)"
          ]
        },
        {
          id: "inito-growth",
          value: "+115%",
          descriptionParts: [
            "Amazon growth for Inito, a fertility tech brand, against last year since starting with us"
          ]
        },
        {
          id: "experience",
          value: "7+ years",
          descriptionParts: [
            "of Amazon experience for each specialist on electronics and tech accounts, at an Amazon Ads Partner with 50+ accounts"
          ]
        }
      ],
      sourceText: "Source: the electronics and tech accounts we manage on Amazon.com, September 2026, median per account. Brand results come from our published case studies."
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: "SELLING ELECTRONICS ON AMAZON",
      heading: "What is different about selling electronics and tech on Amazon",
      subtext: "Electronics and tech products sell at high prices to careful buyers, and Amazon checks batteries, device class and claims on every listing and shipment.",
      cards: [
        {
          id: "device-class",
          badge: "DEV",
          title: "Device class",
          points: [
            "Medical devices need FDA clearance based on class",
            "Class I devices are often exempt, while most others need a 510(k)",
            "Wellness products follow different rules"
          ]
        },
        {
          id: "batteries",
          badge: "BAT",
          title: "Batteries",
          points: [
            "Lithium battery items are reviewed as dangerous goods",
            "A safety data sheet or exemption sheet is often asked for",
            "Details sent before the first FBA shipment"
          ]
        },
        {
          id: "claims",
          badge: "CLM",
          title: "Claims",
          points: [
            "Diagnose, treat or prevent claims need clearance",
            "Wellness claims kept within what the product supports",
            "Copy and images checked before they go live"
          ]
        },
        {
          id: "conversion",
          badge: "CNV",
          title: "Conversion",
          points: [
            "Buyers compare specs for a long time",
            "Listings answer the questions that stop a sale",
            "A+ comparison charts across your models"
          ]
        },
        {
          id: "search-and-ads",
          badge: "ADS",
          title: "Search and ads",
          points: [
            "Main searches treated as organic rank targets",
            "A goal and bids set for each product",
            "Products judged on TACoS"
          ]
        }
      ],
      ctaCard: {
        badge: "PLAN",
        title: "Already selling tech on Amazon?",
        description: "Send us your account. We check listings, PPC and organic rank and give you a plan to grow profit.",
        linkText: "Get your free marketing plan",
        linkTo: "/resources/free-marketing-plan?industry=electronics"
      },
      bottomNote: "Device and battery rules as published by Amazon and the FDA. Our compliance team checks every listing and shipment against them."
    },

    // Section 5 :- Electronics Data (same shape as supplementData)
    electronicsData: {
      eyebrow: "OUR ELECTRONICS DATA",
      heading: "What our electronics and tech accounts on Amazon show",
      subtext: "Median results per account from the Amazon.com accounts we manage, September 2026. Electronics and tech has the lowest ACoS of any category we run, because orders are large, even though fewer clicks convert.",
      tableHeaders: {
        category: "CATEGORY",
        acos: "MEDIAN ACOS",
        conversion: "MEDIAN AD CONVERSION"
      },
      rows: [
        {
          id: "electronics-and-tech-brands",
          category: "Electronics and tech brands",
          acosValue: "18.4%",
          acosBarPercent: 32,
          conversionValue: "6.1%",
          conversionBarPercent: 45,
          highlighted: false
        },
        {
          id: "all-categories-we-manage",
          category: "All categories we manage",
          acosValue: "34.8%",
          acosBarPercent: 58,
          conversionValue: "8.2%",
          conversionBarPercent: 55,
          highlighted: false
        }
      ],
      footnote: "Conversion is orders per ad click, 7-day attribution.",
      fourThingsHeading: "Four things we see in electronics accounts",
      cards: [
        {
          id: "acos",
          tag: "ACOS",
          title: "The lowest ACoS we see.",
          description: "18.4% median ACoS against 34.8% across our accounts."
        },
        {
          id: "order-value",
          tag: "ORDER VALUE",
          title: "Large orders.",
          description: "A median order of $120.99 against $41.52. One sale covers many clicks."
        },
        {
          id: "conversion",
          tag: "CONVERSION",
          title: "Conversion is below average.",
          description: "6.1% of ad clicks became orders, against 8.2%. The listing has to explain the product well."
        },
        {
          id: "clicks",
          tag: "CLICKS",
          title: "Clicks below average.",
          description: "A median CPC of $1.09 against $1.80. Cheaper traffic pays off when the listing converts."
        }
      ],
      fourThingsNote: "Electronics ad cost is judged against order value, so a higher cost per click can still pay when the sale is large."
    },

// Section 6 :- Brand Results
    brandResults: {
      eyebrow: 'ELECTRONICS AND TECH RESULTS',
      heading: 'Electronics and tech brands we run on Amazon',
      subtext:
        'A fertility tech brand scaling year over year, and a light-therapy wearable built from zero on Amazon.',
      featuredRow: {
        variant: 'brand-and-quote',
        brandCard: {
          id: 'inito-result',
          name: 'Inito',
          subtitle: 'Fertility monitor and hormone tracker',
          marketplace: 'US',
          statValue: '+115%',
          statLabel:
            'Amazon growth against last year since starting with us',
          description:
            'Built around high-consideration buyers and repeat test-strip demand, with TACoS-first reporting, per-product targets, and daily bid and search-term management.',
          caseStudyTo: '/case-studies/inito',
          caseStudyLabel: 'Case study',
          amazonUrl: 'https://www.amazon.com/stores/AYO/page/DD7A48CF-8601-4238-9E95-704872C224BD',
          amazonLabel: 'View on Amazon',
          images: [
            {
              id: 'inito-1',
              imgUrl: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635cd327c1a932c61df0b_AYO%20main%20img-p-800.webp',
              alt: 'Inito Fertility Monitor and Hormone Tracker on Amazon',
            },
            {
              id: 'inito-2',
              imgUrl: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353ac930835fccdcbef4b_cs-f29729464b4a.webp',
              alt: 'Inito product listing on Amazon',
            },
          ],
        },
        quoteCard: {
          id: 'alexander-dimitrov',
          quote:
            'Olifant works extremely closely in our account and I am impressed with their support and know-how. I feel that our brand is in safe hands.',
          name: 'Alexander Dimitrov',
          role: 'CCO & Founder at AYO',
          avatar: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4637052e76ad0a807e5eb2_Alexander%20Dimitrov%20.webp',
        },
      },
      bottomCards: [
        {
          id: 'partner-stat',
          variant: 'light',
          eyebrow: 'AMAZON ADS PARTNER',
          statValue: '50+',
          description: 'Amazon accounts we work on across marketplaces',
        },
        {
          id: 'ayo-launch-stat',
          variant: 'light',
          eyebrow: 'LAUNCH RESULT',
          statValue: '$70,198',
          description:
            'monthly Amazon revenue built from zero for AYO, a light-therapy wearable',
        },
        {
          id: 'product-launch-cta',
          variant: 'dark',
          title: 'Launching or scaling a tech product on Amazon?',
          linkText: 'See Product Launch',
          linkTo: '/services/amazon-product-launch',
        },
      ],
      footnote:
        "Product photos from each brand's live Amazon listings. Figures and quotes from each brand's published case study.",
    },
    // Section 7 :- Approach
    approach: {
      eyebrow: "OUR APPROACH",
      heading: "Why electronics and tech brands struggle on Amazon",
      subtext: "Four problems that hold back electronics brands already selling on Amazon, and how we handle each.",
      items: [
        {
          id: "traffic-no-orders",
          title: "Traffic that does not turn into orders",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "Shoppers click, compare specs and leave. Ad spend grows while the conversion rate stays flat.",
            body: "Electronics buyers spend a lot and compare for a long time. In our electronics accounts 6.1% of ad clicks become orders, against 8.2% across all categories."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We rebuild listings to convert.",
            body: "Main images, titles and bullets tested, comparison charts and A+ that answer what buyers ask before they buy, and reviews read for the doubts that stop a sale."
          },
          card: {
            cardTitle: "Where electronics listings lose buyers",
            badge: "PER PRODUCT",
            leftColHeader: "ITEM",
            rightColHeader: "WHAT WE FIX",
            rows: [
              {
                left: "Main image",
                right: "Tested against the current one"
              },
              {
                left: "Title",
                right: "Main use and key spec first"
              },
              {
                left: "Bullets",
                right: "Answers to the top doubts"
              },
              {
                left: "A+",
                right: "Comparison chart across your models"
              },
              {
                left: "Reviews",
                right: "Read for why buyers hesitate"
              }
            ],
            note: "Checked every month against conversion rate per product.",
            footer: {
              title: "Listings built to convert.",
              subtitle: "Rewritten by our listing team.",
              linkText: "See Listing Optimization",
              linkTo: "/services/amazon-listing-optimization"
            }
          }
        },
        {
          id: "ad-spend-scale",
          title: "Ad spend that stops paying as you scale",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "Budgets go up, ACoS goes up with them, and profit does not follow.",
            body: "Electronics orders are large, so one sale pays for many clicks. The question is which products and searches stay profitable when the budget goes up."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We scale on profit per product.",
            body: "A goal for each product: scale, hold ACoS and TACoS, or push for more profit. Bids and budgets worked every day, wasted search terms cut every week, and budget moved to the products with room to grow."
          },
          card: {
            cardTitle: "What the data shows",
            badge: "SEPTEMBER 2026",
            leftColHeader: "METRIC",
            rightColHeader: "ELECTRONICS AND TECH VS ALL ACCOUNTS",
            rows: [
              {
                left: "Median order value",
                right: "$120.99 vs $41.52"
              },
              {
                left: "Median CPC",
                right: "$1.09 vs $1.80"
              },
              {
                left: "Ad conversion",
                right: "6.1% vs 8.2%"
              },
              {
                left: "Median ACoS",
                right: "18.4% vs 34.8%"
              }
            ],
            note: "Sponsored Products medians per account on Amazon.com, September 2026.",
            footer: {
              title: "Higher order values cover more clicks.",
              subtitle: "Run daily by our PPC team.",
              linkText: "See PPC Management",
              linkTo: "/services/amazon-ppc-management"
            }
          }
        },
        {
          id: "stock-listings-held",
          title: "Stock or listings held by Amazon’s rules",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "A new shipment is held for battery review, or a listing is suppressed for a claim the product cannot support. Sales stop until it is fixed.",
            body: "Lithium batteries need dangerous goods information, and medical devices need FDA clearance based on their class. Health claims are read closely."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We keep battery, device class and claim rules in order.",
            body: "Battery details and safety data sheets kept current for every shipment, claims kept to what your clearance or wellness positioning supports, and new listings checked before they go live."
          },
          card: {
            cardTitle: "Battery and health checks",
            badge: "EVERY PRODUCT",
            leftColHeader: "AREA",
            rightColHeader: "WHAT WE CHECK",
            rows: [
              {
                left: "Batteries",
                right: "Dangerous goods details and SDS"
              },
              {
                left: "Device class",
                right: "FDA clearance where it applies"
              },
              {
                left: "Claims",
                right: "Wellness or cleared claims only"
              },
              {
                left: "New listings",
                right: "Checked before they go live"
              },
              {
                left: "Account health",
                right: "Watched every day"
              }
            ],
            note: "Your regulatory team confirms what clearances apply.",
            footer: {
              title: "Documents ready before FBA check-in.",
              subtitle: "Account health run by our team.",
              linkText: "See Account Management",
              linkTo: "/services/amazon-account-management"
            }
          }
        },
        {
          id: "pausing-keywords",
          title: "Pausing keywords that lift rank",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "A category keyword runs above target ACoS and gets paused. The product slips on that search, and organic sales slip with it.",
            body: "Tech shoppers compare for a long time, so PPC on its own is rarely very profitable. Ads are what move a product up for the searches that sell."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We judge every keyword on revenue, profit and organic rank.",
            body: "Each keyword is checked for the revenue and profit it adds per product and the rank it builds on the main searches. Keywords that grow rank stay live at a higher ACoS, and the same terms go into titles, bullets and A+."
          },
          card: {
            cardTitle: "Keep or pause?",
            badge: "PER KEYWORD",
            leftColHeader: "SIGNAL",
            rightColHeader: "WHAT WE LOOK AT",
            rows: [
              {
                left: "ACoS",
                right: "Above or below target"
              },
              {
                left: "Organic rank",
                right: "Rising, flat or falling"
              },
              {
                left: "Organic sales",
                right: "Orders without a click"
              },
              {
                left: "TACoS",
                right: "Ad spend against all sales"
              },
              {
                left: "Call",
                right: "Keep, lower the bid or pause"
              }
            ],
            note: "Reviewed every week, with rank tracking.",
            footer: {
              title: "Ads that also build organic rank.",
              subtitle: "Organic rank built on the same searches as your ads.",
              linkText: "See Amazon SEO",
              linkTo: "/services/amazon-seo"
            }
          }
        }
      ]
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading: "Wearables, light therapy and wellness devices run and scaled on Amazon",
      subtext: "Brands we run include Ultrahuman smart rings, Inito fertility monitors and AYO light-therapy wearables, with AYO’s ads live in the US, Canada and the UK.",
      stats: [
        {
          id: "client-revenue",
          value: "$100M+",
          label: "Annual client revenue we manage"
        },
        {
          id: "accounts-managed",
          value: "50+",
          label: "Amazon accounts managed"
        },
        {
          id: "years-experience",
          value: "7+",
          label: "Years on Amazon, every specialist"
        },
        {
          id: "client-retention",
          value: "98%",
          label: "Client retention rate"
        }
      ]
    },

    // Section 9 :- Process
    process: {
      eyebrow: "OUR PROCESS",
      heading: "Your first 90 days with our Amazon team",
      subtext: "We audit the account first, fix what costs you sales, then scale on the data.",
      setupTag: "FIRST: AUDIT AND SETUP",
      setupSteps: [
        {
          number: "1",
          title: "Full account audit",
          description: "PPC, ACoS, TACoS, profit, listings, organic rank, stock and battery and device compliance reviewed product by product.",
          includedLabel: "What's included:",
          bullets: [
            "PPC and TACoS",
            "Competitor review",
            "Profit per product"
          ]
        },
        {
          number: "2",
          title: "Fix the listings",
          description: "Images, titles, bullets and A+ rebuilt where conversion is below target.",
          includedLabel: "What's included:",
          bullets: [
            "Comparison charts",
            "Listing rewrites",
            "A+ and video"
          ]
        }
      ],
      loopTag: "THEN: LISTINGS, ADS, LAUNCH AND SCALE",
      loopSteps: [
        {
          number: "3",
          title: "Rebuild the PPC",
          description: "Campaigns structured by product, each with its own goal: scale, hold ACoS and TACoS, or push for more profit.",
          includedLabel: "What's included:",
          bullets: [
            "Campaign structure",
            "Daily bid work",
            "Waste cut weekly"
          ]
        },
        {
          number: "4",
          title: "Reach searches and build rank",
          description: "Ads on the searches buyers already make, kept live for each product until its organic rank holds.",
          includedLabel: "What's included:",
          bullets: [
            "Adjacent searches",
            "Organic rank tracking",
            "Competitor pages"
          ]
        },
        {
          number: "5",
          title: "Build reviews and trust",
          description: "Reviews and questions read for customer doubts, answers built into the listing and A+, and Vine for new models.",
          includedLabel: "What's included:",
          bullets: [
            "Review analysis",
            "Question answers",
            "Vine for new models"
          ]
        },
        {
          number: "6",
          title: "Scale at a profitable TACoS",
          description: "Budgets rise when TACoS holds, new models launch into the structure and more marketplaces follow.",
          includedLabel: "What's included:",
          bullets: [
            "TACoS per ASIN",
            "New models",
            "New marketplaces"
          ]
        }
      ],
      loopConnectors: {
        top: "Daily PPC",
        right: "Organic rank",
        bottom: "Launch",
        left: "Weekly profit review"
      },
      growthEngine: {
        title: "Growth Engine",
        subtitle: "Bids, budgets and search terms worked every day for maximum profit"
      },
      dailyPpc: {
        eyebrow: "DAILY PPC",
        heading: "How our PPC grows your revenue and profit",
        pillars: [
          {
            number: "1",
            title: "Goals by product",
            description: "We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit."
          },
          {
            number: "2",
            title: "Ads that build organic rank",
            description: "Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales."
          },
          {
            number: "3",
            title: "Worked every day",
            description: "A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week."
          },
          {
            number: "4",
            title: "Scale profitable products",
            description: "Budget moves to the products and keywords with room to grow, and new products launch with ads ready."
          }
        ]
      }
    },
    // Section 10 :- OLIFANT AI
    olifantAi: {
      lineSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg",
      eyebrow: "OLIFANT AI",
      heading: "Every bid and budget change is backed by data and made by a specialist",
      subtext: "Olifant AI manages bids and reads the account data every day, so spend moves to the products and searches that bring profit. Specialists choose the targets and the listing changes.",
      topLayer: {
        label: "Tech",
        description: "Daily keyword and order data",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        imageAlt: "Olifant AI block showcase"
      },
      middleLayer: {
        calloutText: "You are here!",
        arrowSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        imageAlt: "Client position in Olifant AI process"
      },
      bottomLayer: {
        label: "Talent",
        description: "Specialists act the same day",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
        imageAlt: "Olifant team bridging between client and tech"
      },
      mobileRows: [
        {
          id: "mobile-tech",
          title: "Tech",
          subtitle: "Daily keyword and order data",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
          imageAlt: "Olifant AI block showcase",
          highlighted: false
        },
        {
          id: "mobile-you",
          title: "You are here",
          subtitle: "Your brand, your goals and your data",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
          imageAlt: "Client position in Olifant AI process",
          highlighted: true
        },
        {
          id: "mobile-talent",
          title: "Talent",
          subtitle: "Specialists act the same day",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
          imageAlt: "Olifant team bridging between client and tech",
          highlighted: false
        }
      ]
    },

    // Section 12 :- Team
    team: {
      eyebrow: "YOUR TEAM",
      heading: "Meet our Amazon team",
      subtext: "A full team runs and scales your electronics brand on Amazon, led by specialists with 7+ years on Amazon.",
      members: [
        {
          id: "account-manager",
          title: "Account manager",
          description: "Your main contact. Owns the growth plan, the compliance checklist and the monthly TACoS review.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          imageAlt: "Account manager illustration",
          flip: false
        },
        {
          id: "ppc-specialists",
          title: "PPC specialists",
          description: "Run PPC every day, with bids and budgets set by each product’s goal.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          imageAlt: "PPC specialists illustration",
          flip: false
        },
        {
          id: "listing-specialists",
          title: "Listing specialists",
          description: "Rewrite listings that answer the questions careful buyers ask before they buy.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          imageAlt: "Listing specialists illustration",
          flip: false
        },
        {
          id: "designers",
          title: "Designers",
          description: "Create explainer images, comparison charts, A+ and Brand Store pages.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          imageAlt: "Designers illustration",
          flip: false
        },
        {
          id: "video-editors",
          title: "Video editors",
          description: "Edit how-it-works and unboxing videos that answer common doubts.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          imageAlt: "Video editors illustration",
          flip: false
        },
        {
          id: "catalog-and-account-health",
          title: "Catalog and account health",
          description: "Send battery details and safety data sheets early and keep claims within what the product supports.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          imageAlt: "Catalog and account health illustration",
          flip: true
        }
      ]
    },

    // Section 13:- Why US 
    whyUs: {
      eyebrow: "WHY US",
      heading: "Why work with Olifant Digital",
      subtext: "What you get when we work together.",
      pillars: [
        {
          id: "growth-results",
          title: "Growth results",
          description: "Inito grew 115% on Amazon against last year since starting with us.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          iconAlt: "Growth results icon"
        },
        {
          id: "listings-that-convert",
          title: "Listings that convert",
          description: "Images, bullets and A+ that answer what careful buyers ask.",
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: "Listings that convert icon"
        },
        {
          id: "ppc-run-daily",
          title: "PPC run daily",
          description: "Each product has its own goal, with bids and budgets checked every day.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          iconAlt: "PPC run daily icon"
        },
        {
          id: "rules-planned",
          title: "Rules planned",
          description: "Battery, device and claim checks done before stock ships.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          iconAlt: "Rules planned icon"
        }
      ],
      comparison: {
        heading: "How Olifant Digital compares",
        caption: "Olifant Digital vs a general Amazon agency vs doing it yourself",
        swipeHint: "Swipe to compare →",
        columns: [
          {
            key: "olifant",
            label: "Olifant Digital",
            highlight: true
          },
          {
            key: "agency",
            label: "A general Amazon agency",
            highlight: false
          },
          {
            key: "diy",
            label: "Doing it yourself",
            highlight: false
          }
        ],
        rows: [
          {
            id: "electronics-and-tech-brands-we-run",
            feature: "Electronics and tech brands we run",
            values: {
              olifant: "On Amazon.com",
              agency: "Depends on the agency",
              diy: "Only yours"
            }
          },
          {
            id: "listings",
            feature: "Listings",
            values: {
              olifant: "Tested to convert careful buyers",
              agency: "Feature lists",
              diy: "Spec-sheet copy"
            }
          },
          {
            id: "ppc",
            feature: "PPC",
            values: {
              olifant: "Worked daily, targets per product",
              agency: "Standard structure",
              diy: "Auto campaigns only"
            }
          },
          {
            id: "batteries",
            feature: "Batteries",
            values: {
              olifant: "Dangerous goods details sent early",
              agency: "Depends on the agency",
              diy: "Found at check-in"
            }
          },
          {
            id: "claims",
            feature: "Claims",
            values: {
              olifant: "Kept to what the product supports",
              agency: "Rarely checked",
              diy: "Found when blocked"
            }
          },
          {
            id: "keywords",
            feature: "Keywords",
            values: {
              olifant: "Tied to organic rank",
              agency: "Category terms",
              diy: "Product name"
            }
          },
          {
            id: "reviews",
            feature: "Reviews",
            values: {
              olifant: "Doubts answered in listing and A+",
              agency: "Depends on the agency",
              diy: "Not planned"
            }
          },
          {
            id: "success-measure",
            feature: "Success measure",
            values: {
              olifant: "TACoS per product",
              agency: "ACoS",
              diy: "Sales"
            }
          }
        ]
      }
    },

    // Section 14 :-  CTA
    cta: {
      heading: "How working with us starts",
      subtext: "You see the audit, the growth plan and the compliance checklist before you commit.",
      steps: [
        {
          id: "step-1",
          number: "1",
          title: "Tell us about the account",
          description: "Your products, current sales, ad spend and where you sell today.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg",
          badgeAlt: "step one"
        },
        {
          id: "step-2",
          number: "2",
          title: "Get the growth plan",
          description: "Listing fixes, PPC structure, organic rank targets and a compliance checklist.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg",
          badgeAlt: "step two"
        },
        {
          id: "step-3",
          number: "3",
          title: "Meet your team",
          description: "A call with the account manager and specialists, then a start date.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg",
          badgeAlt: "step three"
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },
    // Section 15 :- Related
    related: {
      eyebrow: "RELATED SERVICES",
      servicesHeading: "Amazon services for electronics and tech brands",
      services: [
        {
          id: "amazon-ppc-management",
          title: "Amazon PPC Management",
          description: "Campaigns managed every day on TACoS, with targets per product.",
          ctaLabel: "Learn more",
          to: "/services/amazon-ppc-management"
        },
        {
          id: "amazon-product-launch",
          title: "Amazon Product Launch",
          description: "Keyword research, listings, Vine and launch ads for new models.",
          ctaLabel: "Learn more",
          to: "/services/amazon-product-launch"
        },
        {
          id: "amazon-a-content",
          title: "Amazon A+ Content",
          description: "Explainer and comparison modules for complex products.",
          ctaLabel: "Learn more",
          to: "/services/amazon-a-plus-content"
        }
      ],
      guidesHeading: "Guides for electronics and tech brands on Amazon",
      guides: [
        {
          id: "best-amazon-agencies-for-health-tech-and",
          badge: "COMPARISON",
          title: "Best Amazon agencies for health tech and wearable brands",
          description: "Agencies compared on FDA and battery rules, profit reporting and launch support.",
          ctaLabel: "Read the comparison",
          to: "/blog/best-amazon-agencies-for-health-tech-and-wearable-brands"
        },
        {
          id: "amazon-product-launches-why-most-fail",
          badge: "GUIDE",
          title: "Amazon product launches: why most fail",
          description: "What experienced launch teams do differently, and what to ask before you sign.",
          ctaLabel: "Read the guide",
          to: "/blog/amazon-product-launches-why-most-fail"
        },
        {
          id: "best-amazon-agencies-for-electronics-bra",
          badge: "COMPARISON",
          title: "Best Amazon agencies for electronics brands",
          description: "Agencies ranked on results for spec-heavy listings.",
          ctaLabel: "Read the comparison",
          to: "/blog/best-amazon-agencies-for-electronics-brands"
        }
      ],
      otherIndustries: {
        label: "Other industries we run",
        items: [
          {
            id: "supplements",
            label: "Supplements & Health",
            to: "/industries/supplements"
          },
          {
            id: "fashion-accessories",
            label: "Fashion & Accessories",
            to: "/industries/fashion-accessories"
          },
          {
            id: "pet",
            label: "Pet Products",
            to: "/industries/pet"
          },
          {
            id: "home-kitchen",
            label: "Home & Kitchen",
            to: "/industries/home-kitchen"
          },
          {
            id: "sports-outdoors",
            label: "Sports & Outdoors",
            to: "/industries/sports-outdoors"
          },
          {
            id: "beauty-personal-care",
            label: "Beauty & Personal Care",
            to: "/industries/beauty-personal-care"
          },
          {
            id: "food-beverage",
            label: "Food & Beverage",
            to: "/industries/food-beverage"
          },
          {
            id: "baby-kids",
            label: "Baby & Kids",
            to: "/industries/baby-kids"
          },
          {
            id: "all-industries",
            label: "All industries",
            to: "/industries",
            highlight: true
          }
        ]
      }
    },

    // Section 16 :- FQA
    faq: {
      heading: "Frequently asked questions",
      subtext: "Don’t see your question? We’ll cover it during your free Amazon marketing plan.",
      items: [
        {
          id: "what-does-an-amazon-agency-for-electroni",
          question: "What does an Amazon agency for electronics and tech brands do?",
          answer: "It runs and scales electronics and tech brands on Amazon: PPC worked every day for profit, listings that convert careful buyers, organic rank on the main searches, battery and device rules kept in order, and launches for new models. We run it as a full account service."
        },
        {
          id: "do-you-work-with-electronics-and-tech-br",
          question: "Do you work with electronics and tech brands on Amazon today?",
          answer: "Yes. We run Amazon for electronics and tech brands every day, including Ultrahuman, AYO and Inito. Inito, a fertility tech brand, grew 115% against last year since starting with us, and AYO, a light-therapy wearable, reached $70,198 a month on Amazon from zero sales."
        },
        {
          id: "do-medical-devices-need-fda-clearance-to",
          question: "Do medical devices need FDA clearance to sell on Amazon?",
          answer: "Amazon says medical devices need FDA clearance based on device class. For Class II devices that are not exempt, that usually means a 510(k) clearance and FDA facility registration. Wellness products that make no medical claims follow different rules, so your regulatory adviser confirms which applies."
        },
        {
          id: "what-does-amazon-need-for-products-with-",
          question: "What does Amazon need for products with lithium batteries?",
          answer: "Battery details such as type, watt-hours and the number of cells, and often a safety data sheet or exemption sheet. Products held in dangerous goods review cannot go through FBA, so we send the details before the first shipment."
        },
        {
          id: "why-is-acos-low-for-electronics-and-tech",
          question: "Why is ACoS low for electronics and tech products?",
          answer: "Because orders are large. Our electronics and tech accounts had a median ACoS of 18.4% in September 2026, the lowest of any category we run, with a median order of $120.99 against $41.52. Conversion was lower, 6.1% against 8.2%, so the listing has to explain the product well."
        },
        {
          id: "how-do-you-launch-a-product-in-a-categor",
          question: "How do you launch a product in a category with no demand yet?",
          answer: "Education before conversion. We write the listing to explain the problem first, target the adjacent searches buyers already make and treat early spend as data. AYO had no sales history, reviews or category demand when it launched."
        },
        {
          id: "what-claims-can-a-health-device-listing-",
          question: "What claims can a health device listing make?",
          answer: "Claims your clearance supports, or general wellness claims for products that are not medical devices. Claims to diagnose, treat or prevent a condition need clearance. We keep copy and images to what your regulatory team signs off on."
        },
        {
          id: "how-do-you-grow-an-electronics-brand-tha",
          question: "How do you grow an electronics brand that already sells on Amazon?",
          answer: "We start with an audit per product: conversion, ad spend against margin, organic rank on the main searches and compliance. Then we rewrite the listings that lose sales, rebuild PPC with targets per product and move budget to the products with room to grow. Inito grew 115% against last year since starting with us."
        },
        {
          id: "do-you-run-electronics-and-tech-brands-o",
          question: "Do you run electronics and tech brands outside the US?",
          answer: "Yes. AYO’s Amazon ads run in the US, Canada and the UK, each market with its own budget and listings."
        }
      ],
      sideCard: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        heading: "Already selling tech on Amazon?",
        description: "Get a growth plan for your listings, PPC and organic rank.",
        buttonLabel: "Get your free marketing plan",
        to: "/free-marketing-plan?industry=electronics"
      }
    }
  },
  babyKids: {
    slug: "baby-kids",
    categoryName: "Baby & Kids",
    
    // Section 1 :- Hero
    hero: {
      title: "Amazon Agency for Baby and Kids Brands",
      subtitle: "Olifant Digital runs Amazon for baby gear, nursery and kids’ product brands: strategy, PPC, listings, A+ content, stock and account health. Compliance documents are tracked for every product, and each product gets its own goal: scale, hold or push for more profit.",
      ctaTo: "/resources/free-marketing-plan?industry=baby-kids",
      guaranteeText: "If performance does not improve in 60 days, we refund our management fees"
    },

     // Section 2 :- Operations
    operations: {
      barTitle: "Your baby brand account, run day to day",
      marketplace: "amazon.com",
      leftLabel: "What we run for your baby brand",
      capabilities: [
        {
          id: "ppc",
          title: "PPC",
          description: "Judged per ASIN"
        },
        {
          id: "listings",
          title: "Listings",
          description: "Answers for parents"
        },
        {
          id: "compliance",
          title: "Compliance",
          description: "Documents per ASIN"
        },
        {
          id: "catalog",
          title: "Catalog",
          description: "Variations kept clean"
        },
        {
          id: "a-and-images",
          title: "A+ and images",
          description: "Size and fit shown"
        },
        {
          id: "reporting",
          title: "Reporting",
          description: "TACoS per ASIN"
        }
      ],
      footprintLabel: "Our footprint",
      footprintSubtext: "Baby and kids brands we have run on Amazon",
      footprintTags: [
        "Nursery organization",
        "Diaper bags",
        "High chair accessories",
        "Baby gear covers"
      ],
      brandsLabel: "Brands include",
      brands: [
        {
          id: "parker-baby",
          name: "Parker Baby"
        },
        {
          id: "ukje",
          name: "Ukje"
        }
      ],
      resultsLinkText: "See their results",
      resultsLinkTo: "#brands",
      rightCard: {
        dateLabel: "Parker Baby",
        statValue: "130+",
        statCaption: "products launched on a rebuilt, compliant Amazon catalog",
        listingsTitle: "Live listings of brands we manage",
        listings: [
          {
            id: "listing-1",
            name: "Ukje",
            title: "Cushion for Stokke Tripp Trapp High Chair, Waterproof & Machine Washable",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348b2eb4f0c2065942aef_cs-48670b0f8578.webp",
            imgAlt: "Parker Baby listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0CQ71PZMH"
          },
          {
            id: "listing-2",
            name: "Ukje",
            title: "Protective Cover for BabyBjörn Bouncers, Handmade in Europe, Beige",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348b04bf1b61e6e72161b_cs-53b3d133a920.webp",
            imgAlt: "Parker Baby listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B0CYQ55PY5"
          },
          {
            id: "listing-3",
            name: "Parker Baby",
            title: "Diaper Bag Backpack & Baby Bag with Changing Pad, Large, Gray",
            imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348b425e241c956dd69ea_cs-e580e2a1bb45.webp",
            imgAlt: "Ukje listing on Amazon",
            amazonUrl: "https://www.amazon.com/dp/B07DLK5FKV"
          }
        ]
      }
    },

    // Section 3 :- Key Facts
    keyFacts: {
      heading: "Key facts for baby and kids brands",
      updatedLabel: "Updated November 2026",
      reviewerName: "Alex Stoykov",
      reviewerTitle: "CEO of Olifant Digital",
      reviewerTo: "/about/alex-stoykov",
      stats: [
        {
          id: "parker-baby-products",
          value: "130+",
          descriptionParts: [
            "products launched for ",
            {
              label: "Parker Baby",
              to: "/case-studies/parker-baby"
            },
            " on a rebuilt catalog"
          ]
        },
        {
          id: "errors-fixed",
          value: "100%",
          descriptionParts: [
            "of existing errors fixed across Parker Baby’s portfolio, with no listings taken down"
          ]
        },
        {
          id: "cpsc-age",
          value: "12 or younger",
          descriptionParts: [
            "is the age CPSC uses for a children’s product, which can need a Children’s Product Certificate"
          ]
        },
        {
          id: "customs-filing",
          value: "July 8, 2026",
          descriptionParts: [
            "start of certificate filing with US Customs for importers of most regulated products"
          ]
        },
        {
          id: "experience",
          value: "7+ years",
          descriptionParts: [
            "of Amazon experience for each specialist on baby and kids accounts, at an Amazon Ads Partner with 50+ accounts"
          ]
        }
      ],
      sourceText: "Source: our Parker Baby case study and CPSC and US Customs guidance on children’s product certificates, November 2026."
    },

    // Section 4 :- Category Differences
    categoryDifferences: {
      eyebrow: "SELLING BABY PRODUCTS ON AMAZON",
      heading: "What is different about selling baby and kids products on Amazon",
      subtext: "Parents read every detail, and baby products carry more safety rules than most categories. Certificates, test reports and Amazon’s document requests decide whether a listing stays live, so we keep them up to date for every product you sell.",
      cards: [
        {
          id: "children-s-product-certificate",
          badge: "CPC",
          title: "Children’s Product Certificate",
          points: [
            "Products made mainly for children 12 or younger that fall under a CPSC safety rule need a Children’s Product Certificate",
            "The certificate rests on tests from a CPSC-accepted third-party lab",
            "From July 8, 2026, importers of most regulated products file the certificate data with US Customs"
          ]
        },
        {
          id: "testing-rules",
          badge: "TST",
          title: "Testing rules",
          points: [
            "CPSIA sets limits such as lead and phthalates, plus tracking labels",
            "Durable infant and toddler products have their own standards",
            "New tests when materials or the supplier change"
          ]
        },
        {
          id: "amazon-approval",
          badge: "APR",
          title: "Amazon approval",
          points: [
            "Some brands, categories and products need Amazon’s approval before they can be listed",
            "Seller Central shows what each product needs",
            "Checked before the launch date is set"
          ]
        },
        {
          id: "document-requests",
          badge: "DOC",
          title: "Document requests",
          points: [
            "Amazon can ask for test reports and certificates on any ASIN",
            "Listings without valid documents can be deactivated",
            "Requests and deadlines tracked with your account health"
          ]
        },
        {
          id: "search-and-ads",
          badge: "SRC",
          title: "Search and ads",
          points: [
            "Parents search by product, age and the gear they already own",
            "Bags and compatible gear keywords researched per product",
            "Products judged on TACoS and profit"
          ]
        }
      ],
      ctaCard: {
        badge: "PLAN",
        title: "Not sure your documents are ready?",
        description: "Send us your products. We check listings, ads, catalog and documents, and show you what to fix first.",
        linkText: "Get your free marketing plan",
        linkTo: "/resources/free-marketing-plan?industry=baby-kids"
      },
      bottomNote: "Rules on this page reflect CPSC, US Customs and Amazon guidance as of November 2026. Your testing lab or compliance adviser confirms what applies to your products."
    },

    // Section 6 :- Brand Results
    brandResults: {
      eyebrow: "BABY BRAND RESULTS",
      heading: "Baby brands we have run on Amazon",
      subtext: "A nursery brand whose catalog of 130+ products was breaking under years of growth, and a Dutch brand of baby gear covers we run on Amazon US today.",
      featuredCards: [
        {
          id: "parker-baby-result",
          name: "Parker Baby",
          subtitle: "Diaper caddies and travel bags · nursery organization",
          marketplace: "US",
          statValue: "130+",
          statLabel: "products launched on a rebuilt catalog",
          description: "Broken variations rebuilt, reviews moved back onto the right listings, missing backend data filled in and compliance updates organized per ASIN. 100% of catalog errors fixed.",
          caseStudyLabel: "Case study",
          caseStudyTo: "/case-studies/parker-baby",
          amazonLabel: "View on Amazon",
          amazonUrl: "https://www.amazon.com/stores/ParkerBabyCo/page/F228D598-C295-4431-AE0D-F808B761949E",
          images: [
            {
              id: "parker-baby-result-1",
              imgUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a46707868c220ff6a8377ee_parkerbaby%20main%20img-p-800.webp",
              alt: "Parker Baby products"
            },
            {
              id: "parker-baby-result-2",
              imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0353b32557ee01437a67c6_cs-f81ca94f7313.webp",
              alt: "Parker Baby products"
            }
          ]
        },
        {
          id: "ukje-result",
          name: "Ukje",
          subtitle: "Baby gear covers · Dutch brand",
          marketplace: "US",
          statValue: "",
          statLabel: "",
          description: "We took over Ukje’s Amazon US account in October 2026: PPC, listings and A+ content to fit high chair cushions and bouncer covers, plus the compliance documents behind them.",
          caseStudyLabel: "",
          caseStudyTo: "",
          amazonLabel: "View on Amazon",
          amazonUrl: "https://www.amazon.com/dp/B0CQ71PZMH",
          images: [
            {
              id: "ukje-result-1",
              imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348b392bfe48286848ffb_cs-532d1275a306.webp",
              alt: "Ukje products"
            },
            {
              id: "ukje-result-2",
              imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348b133217093f2174e97_cs-fa2ef7c7005c.webp",
              alt: "Ukje products"
            },
            {
              id: "ukje-result-2",
              imgUrl: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b0348ae0ad7d733d8ad6e2f_cs-d0a735e2a58a.webp",
              alt: "ukje products"
            }
          ]
        }
      ],
      bottomCards: [
        {
          id: "partner-stat",
          variant: "light",
          eyebrow: "AMAZON ADS PARTNER",
          statValue: "50+",
          description: "Amazon accounts we work on across marketplaces"
        },
        {
          id: "catalog-stat",
          variant: "light",
          eyebrow: "CATALOG",
          statValue: "100%",
          description: "of existing errors fixed across Parker Baby’s portfolio"
        },
        {
          id: "health-cta",
          variant: "dark",
          title: "Worried about compliance requests?",
          linkText: "See Account Health",
          linkTo: "/services/amazon-account-health"
        }
      ],
      footnote: "Parker Baby figures and lifestyle images from its published case study; product photos from its live Amazon listings. Ukje images from its live listings."
    },

    // Section 7 :- Approach
    approach: {
      eyebrow: "OUR APPROACH",
      heading: "Where baby and kids brands lose sales on Amazon",
      subtext: "Four things that cost baby brands sales, and what we do about each.",
      items: [
        {
          id: "catalog-breaks",
          title: "A catalog that breaks as it grows",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "New sizes, colors and bundles get added for years. Variations break, reviews split across duplicate listings and products drop out of search.",
            body: "Baby brands sell many versions of one product. Every broken variation splits the parent’s reviews and hides child products from search."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We rebuild the catalog before adding to it.",
            body: "Variations rebuilt, reviews moved back onto the right listings and backend data restored, then new products launched. Parker Baby launched 130+ products this way."
          },
          card: {
            cardTitle: "What a catalog rebuild fixes",
            badge: "PARKER BABY",
            leftColHeader: "PROBLEM",
            rightColHeader: "WHAT WE DID",
            rows: [
              {
                left: "Broken variations",
                right: "Rebuilt across the full catalog"
              },
              {
                left: "Split reviews",
                right: "Moved back onto the right listings"
              },
              {
                left: "Missing backend data",
                right: "Restored on suppressed listings"
              },
              {
                left: "Compliance flags",
                right: "Fixed with no listings taken down"
              }
            ],
            note: "From the Parker Baby case study.",
            footer: {
              title: "130+ products launched afterwards.",
              subtitle: "Catalog work by our listing team.",
              linkText: "Read the case study",
              linkTo: "/case-studies/parker-baby"
            }
          }
        },
        {
          id: "compliance-requests",
          title: "Compliance requests that take listings down",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "Amazon asks for a test report or certificate on a best seller, the deadline passes, and the listing is deactivated.",
            body: "Baby products fall under CPSC rules and Amazon’s own safety policy, and Amazon can ask for documents on any ASIN."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We track every document and request.",
            body: "Certificates and test reports listed per product, Amazon approval checked for every new size or bundle, and requests answered before the deadline together with your testing lab."
          },
          card: {
            cardTitle: "Documents we track per product",
            badge: "PER ASIN",
            leftColHeader: "DOCUMENT",
            rightColHeader: "WHAT WE CHECK",
            rows: [
              {
                left: "Children’s Product Certificate",
                right: "For children’s products under a CPSC rule"
              },
              {
                left: "Third-party test reports",
                right: "From a CPSC-accepted lab"
              },
              {
                left: "Tracking label details",
                right: "On the product and in the box"
              },
              {
                left: "Amazon approval",
                right: "Checked for every new size, color or bundle"
              },
              {
                left: "Certificate filing",
                right: "Filed with US Customs from July 2026"
              }
            ],
            note: "Your testing lab and compliance adviser confirm what applies.",
            footer: {
              title: "Requests answered before the deadline.",
              subtitle: "Tracked with your account health team.",
              linkText: "See Account Health",
              linkTo: "/services/amazon-account-health"
            }
          }
        },
        {
          id: "listings-questions",
          title: "Listings that leave parents with questions",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "The product is safe and well made, but the listing does not show it. Parents order from the brand whose page answers their questions.",
            body: "Parents compare age range, materials, fit with the gear they own and how easy the product is to clean, and they read reviews closely."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We write listings around what parents ask.",
            body: "Age, materials, fit and size in the title, bullets and images, A+ that shows the product in use, and searches by stage and compatible gear researched per product."
          },
          card: {
            cardTitle: "What parents check before they buy",
            badge: "FOR EACH ASIN",
            leftColHeader: "QUESTION",
            rightColHeader: "WHERE WE ANSWER",
            rows: [
              {
                left: "Which age or stage?",
                right: "Title and first bullet"
              },
              {
                left: "Does it fit my gear?",
                right: "Bullets and a fit image"
              },
              {
                left: "What is it made of?",
                right: "Bullets, images and A+"
              },
              {
                left: "Is it easy to clean?",
                right: "Images and A+"
              },
              {
                left: "Is it tested?",
                right: "Bullets, with your test details"
              }
            ],
            note: "Written from search data and reviews.",
            footer: {
              title: "Answers on the page lift conversion.",
              subtitle: "Listings by our listing team.",
              linkText: "See Listing Optimization",
              linkTo: "/services/amazon-listing-optimization"
            }
          }
        },
        {
          id: "pausing-searches",
          title: "Pausing the searches that bring parents in",
          holdsBack: {
            label: "WHAT HOLDS BRANDS BACK",
            lead: "A product keyword runs above target ACoS and gets paused. The product slips on that search, and the orders that came without an ad slip with it.",
            body: "Parents search by product and age, so a few main searches bring most of the orders. Ads on those searches are rarely profitable on their own, but the organic rank they build brings in the profitable orders."
          },
          howWeFixIt: {
            label: "HOW WE FIX IT",
            lead: "We check profit and organic rank before any keyword is cut.",
            body: "Revenue and profit checked per keyword, rank tracked per product on its main searches, keywords that grow rank kept live at a higher ACoS, spend read on TACoS, and the same terms written into titles, bullets and A+."
          },
          card: {
            cardTitle: "Before a baby keyword is cut",
            badge: "PER KEYWORD",
            leftColHeader: "SIGNAL",
            rightColHeader: "WHAT WE LOOK AT",
            rows: [
              {
                left: "Ad ACoS",
                right: "How far above target"
              },
              {
                left: "Organic rank",
                right: "Rising, flat or falling"
              },
              {
                left: "Organic sales",
                right: "Orders without an ad click"
              },
              {
                left: "TACoS",
                right: "Ad spend against total sales"
              },
              {
                left: "Call",
                right: "Keep, lower the bid or pause"
              }
            ],
            note: "Reviewed every week with rank tracking.",
            footer: {
              title: "Organic rank keeps parents finding you.",
              subtitle: "Organic rank built on the same searches as your ads.",
              linkText: "See Amazon SEO",
              linkTo: "/services/amazon-seo"
            }
          }
        }
      ]
    },

    // Section 8 :- Team Proof
    teamProof: {
      heading: "Baby and kids brands, run on Amazon by a team that knows the category",
      subtext: "We have run baby and kids brands on Amazon for years, from nursery organization and diaper bags to high chair and bouncer covers. Brands include Parker Baby and Ukje.",
      stats: [
        {
          id: "client-revenue",
          value: "$100M+",
          label: "Annual client revenue we manage"
        },
        {
          id: "accounts-managed",
          value: "50+",
          label: "Amazon accounts managed"
        },
        {
          id: "years-experience",
          value: "7+",
          label: "Years on Amazon, every specialist"
        },
        {
          id: "client-retention",
          value: "98%",
          label: "Client retention rate"
        }
      ]
    },

    // Section 9 :- Process
    process: {
      eyebrow: "OUR PROCESS",
      heading: "Your first 90 days with our Amazon team",
      subtext: "We audit the whole account first, then fix the catalog, the listings and the PPC.",
      setupTag: "FIRST: AUDIT AND SETUP",
      setupSteps: [
        {
          number: "1",
          title: "Full account audit",
          description: "PPC, ACoS, TACoS, profit per product, stock, catalog, listings and compliance documents reviewed before anything changes.",
          includedLabel: "What's included:",
          bullets: [
            "PPC and profit",
            "Stock and catalog",
            "Compliance documents"
          ]
        },
        {
          number: "2",
          title: "Fix the catalog",
          description: "Broken variations rebuilt, duplicate listings merged and missing backend data filled in, with no listing taken down.",
          includedLabel: "What's included:",
          bullets: [
            "Variations",
            "Review consolidation",
            "Backend data"
          ]
        }
      ],
      loopTag: "THEN: LISTINGS, ADS, LAUNCH AND SCALE",
      loopSteps: [
        {
          number: "3",
          title: "Rebuild the listings",
          description: "Titles, bullets and images that answer age, fit, materials and care, plus A+ that shows the product in use.",
          includedLabel: "What's included:",
          bullets: [
            "Parent questions",
            "Fit and size",
            "A+ content"
          ]
        },
        {
          number: "4",
          title: "Rebuild the PPC",
          description: "Each product gets its own goal: scale, hold ACoS and TACoS, or push for more profit. Keywords that grow organic rank are kept live, and search terms that never sell are cut every week.",
          includedLabel: "What's included:",
          bullets: [
            "Goals per product",
            "Organic rank tracking",
            "Weekly cleanup"
          ]
        },
        {
          number: "5",
          title: "Plan stock around peaks",
          description: "Stock planned around lead times, Prime Day and Q4, so best sellers are in stock when demand peaks.",
          includedLabel: "What's included:",
          bullets: [
            "Lead-time plan",
            "Prime Day and Q4",
            "Restock alerts"
          ]
        },
        {
          number: "6",
          title: "Scale by product",
          description: "Once TACoS holds, budgets rise on the products that sell at a profit, and new sizes and colors launch into clean variations.",
          includedLabel: "What's included:",
          bullets: [
            "Launch plan",
            "New variations",
            "Budget per product"
          ]
        }
      ],
      loopConnectors: {
        top: "Daily PPC",
        right: "Organic rank",
        bottom: "Launch",
        left: "Weekly profit review"
      },
      growthEngine: {
        title: "Growth Engine",
        subtitle: "Bids, budgets and search terms worked every day for maximum profit"
      },
      dailyPpc: {
        eyebrow: "DAILY PPC",
        heading: "How our PPC grows your revenue and profit",
        pillars: [
          {
            number: "1",
            title: "Goals by product",
            description: "We decide for each product whether to scale, hold ACoS and TACoS, or push for more profit."
          },
          {
            number: "2",
            title: "Ads that build organic rank",
            description: "Main keywords funded until the product ranks, so organic sales grow and ad cost falls as a share of sales."
          },
          {
            number: "3",
            title: "Worked every day",
            description: "A specialist adjusts bids, budgets and search terms daily, and cuts search terms that waste spend every week."
          },
          {
            number: "4",
            title: "Scale profitable products",
            description: "Budget moves to the products and keywords with room to grow, and new products launch with ads ready."
          }
        ]
      }
    },

     // Section 10 :- Olifant AI
    olifantAi: {
      lineSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba585f6b40e78d8e1ae9e5_line.svg",
      eyebrow: "OLIFANT AI",
      heading: "Every bid and budget change is backed by data and made by a specialist",
      subtext: "Olifant AI reads your baby brand’s ad and catalog data daily, so suppressed listings, broken variations and costly clicks are caught early. Specialists set the bids and budgets.",
      topLayer: {
        label: "Tech",
        description: "Daily keyword and order data",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
        imageAlt: "Olifant AI block showcase"
      },
      middleLayer: {
        calloutText: "You are here!",
        arrowSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c40c1c19ff2b27da1f87_Vector%20(1).svg",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
        imageAlt: "Client position in Olifant AI process"
      },
      bottomLayer: {
        label: "Talent",
        description: "Specialists act the same day",
        imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
        imageAlt: "Olifant team bridging between client and tech"
      },
      mobileRows: [
        {
          id: "mobile-tech",
          title: "Tech",
          subtitle: "Daily keyword and order data",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a68c2a54fea86e4839e066f_upper.webp",
          imageAlt: "Olifant AI block showcase",
          highlighted: false
        },
        {
          id: "mobile-you",
          title: "You are here",
          subtitle: "Your brand, your goals and your data",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a7e481db53ebe386a_middle%20(2).webp",
          imageAlt: "Client position in Olifant AI process",
          highlighted: true
        },
        {
          id: "mobile-talent",
          title: "Talent",
          subtitle: "Specialists act the same day",
          imageSrc: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6aba579a0afac9bf30e5ad5e_buttom.webp",
          imageAlt: "Olifant team bridging between client and tech",
          highlighted: false
        }
      ]
    },
    
    // Section 11 :- Founders
    founders: {
      eyebrow: "CLIENT FEEDBACK",
      heading: "What Parker Baby says about working with us",
      subtext: "",
      items: [
        {
          id: "parker-baby-ceo",
          quote: "Our catalog had accumulated serious structural issues over the years. Olifant rebuilt everything systematically, launched over 130 products, and ensured our Amazon presence finally matched the quality and category leadership we’re known for.",
          name: "Sam Hoellerer",
          role: "Co-Founder & CEO at Parker Baby",
          avatar: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add324cec8be73932175866_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition.webp",
          linkText: "Read the case study",
          linkTo: "/case-studies/parker-baby"
        }
      ]
    },

    // Section 12 :- Team
    team: {
      eyebrow: "YOUR TEAM",
      heading: "Meet our Amazon team",
      subtext: "A full team runs your baby brand on Amazon, from the catalog and compliance documents to the ads, led by specialists with 7+ years on Amazon.",
      members: [
        {
          id: "account-manager",
          title: "Account manager",
          description: "Your main contact. Plans stock and document checks with you and runs the monthly TACoS review per product.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          imageAlt: "Account manager illustration",
          flip: false
        },
        {
          id: "ppc-specialists",
          title: "PPC specialists",
          description: "Run PPC every day, with bids and budgets set by each product’s goal.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac782749daac4f0b89_Frame%20(1).webp",
          imageAlt: "PPC specialists illustration",
          flip: false
        },
        {
          id: "listing-specialists",
          title: "Listing specialists",
          description: "Write listings that answer age, fit, materials and care, with your test details where they help.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148ac483831e9c8fe9289_Frame%20(3).webp",
          imageAlt: "Listing specialists illustration",
          flip: false
        },
        {
          id: "designers",
          title: "Designers",
          description: "Create in-use, fit and dimension images, A+ and the Brand Store.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b01ee289164b2f8da9_Frame%20(4).webp",
          imageAlt: "Designers illustration",
          flip: false
        },
        {
          id: "video-editors",
          title: "Video editors",
          description: "Edit demo videos that show set-up, fit and cleaning.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a9148b0782749daac4f0dc7_Frame%20(5).webp",
          imageAlt: "Video editors illustration",
          flip: false
        },
        {
          id: "catalog-and-account-health",
          title: "Catalog and account health",
          description: "Rebuild variations, track certificates and test reports per product and answer Amazon’s compliance requests.",
          image: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg",
          imageAlt: "Catalog and account health illustration",
          flip: true
        }
      ]
    },

    // Section 13 :- Why Us
    whyUs: {
      eyebrow: "WHY US",
      heading: "Why work with Olifant Digital",
      subtext: "What you get when we work together.",
      pillars: [
        {
          id: "catalog-work-at-scale",
          title: "Catalog work at scale",
          description: "Parker Baby launched 130+ products on a catalog we rebuilt with 100% of errors fixed.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69a3e8ea6257e9d104fd324c_chart-line.svg",
          iconAlt: "Catalog work at scale icon"
        },
        {
          id: "compliance-tracked",
          title: "Compliance tracked",
          description: "Certificates, test reports and Amazon requests listed per product.",
          icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FEF5DA'/%3E%3Cg fill='none' stroke='%2319130d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='14' y='13' width='18' height='22' rx='2'/%3E%3Cpath d='M18 19h8M18 23h8M18 27h4'/%3E%3Ccircle cx='29' cy='29' r='4.5' fill='%23FEF5DA'/%3E%3Cpath d='M32.3 32.3L35 35'/%3E%3C/g%3E%3C/svg%3E",
          iconAlt: "Compliance tracked icon"
        },
        {
          id: "listings-parents-trust",
          title: "Listings parents trust",
          description: "Age, fit, materials and care answered on the page.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7f1798ce8cc43ca1e_Frame%201484581666-1.svg",
          iconAlt: "Listings parents trust icon"
        },
        {
          id: "profit-per-product",
          title: "Profit per product",
          description: "Ads judged on TACoS, with organic rank tracked on the main searches.",
          icon: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a8dbed7de9594e54678b368_Frame%201484581666-2.svg",
          iconAlt: "Profit per product icon"
        }
      ],
      comparison: {
        heading: "How Olifant Digital compares",
        caption: "Olifant Digital vs a general Amazon agency vs doing it yourself",
        swipeHint: "Swipe to compare →",
        columns: [
          {
            key: "olifant",
            label: "Olifant Digital",
            highlight: true
          },
          {
            key: "agency",
            label: "A general Amazon agency",
            highlight: false
          },
          {
            key: "diy",
            label: "Doing it yourself",
            highlight: false
          }
        ],
        rows: [
          {
            id: "baby-brands-we-have-run",
            feature: "Baby brands we have run",
            values: {
              olifant: "Parker Baby and Ukje on Amazon US",
              agency: "Depends on the agency",
              diy: "Only yours"
            }
          },
          {
            id: "catalog",
            feature: "Catalog",
            values: {
              olifant: "Variations and duplicate listings cleaned as the range grows",
              agency: "Fixed when something breaks",
              diy: "Fixed when there is time"
            }
          },
          {
            id: "compliance-documents",
            feature: "Compliance documents",
            values: {
              olifant: "Tracked per product, requests answered on time",
              agency: "Often outside scope",
              diy: "Tracked by hand"
            }
          },
          {
            id: "listings",
            feature: "Listings",
            values: {
              olifant: "Age, fit, materials and care answered",
              agency: "Standard copy",
              diy: "Supplier copy"
            }
          },
          {
            id: "keywords",
            feature: "Keywords",
            values: {
              olifant: "Product, stage and compatible gear searches",
              agency: "Broad category terms",
              diy: "Picked by hand"
            }
          },
          {
            id: "organic-rank",
            feature: "Organic rank",
            values: {
              olifant: "Tracked per product on the main searches",
              agency: "Sometimes",
              diy: "Not tracked"
            }
          },
          {
            id: "launches",
            feature: "Launches",
            values: {
              olifant: "New products added into clean variations",
              agency: "Depends on the agency",
              diy: "Listed one by one"
            }
          },
          {
            id: "reporting",
            feature: "Reporting",
            values: {
              olifant: "TACoS per product, every month",
              agency: "Platform dashboards",
              diy: "Seller Central reports"
            }
          }
        ]
      }
    },

    // Section 14 :- CTA
    cta: {
      heading: "How working with us starts",
      subtext: "You get the catalog check, the document list and the listing fixes before you decide.",
      steps: [
        {
          id: "step-1",
          number: "1",
          title: "Share your range",
          description: "Your best sellers, the documents you have and the markets you sell in.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54db5d99a728deb665145d_NumberOne.svg",
          badgeAlt: "step one"
        },
        {
          id: "step-2",
          number: "2",
          title: "Get the plan",
          description: "Catalog fixes, a document checklist per product, the keyword plan and a stock calendar.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b99a728deb6662216_NumberTwo.svg",
          badgeAlt: "step two"
        },
        {
          id: "step-3",
          number: "3",
          title: "Meet the team",
          description: "A call with the people who would run your baby brand, then a start date.",
          badgeImage: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54dc9b950ac3e9712feceb_NumberThree.svg",
          badgeAlt: "step three"
        }
      ],
      guarantee: "If performance does not improve in 60 days, we refund our management fees."
    },

    // Section 15 :- Related
    related: {
      eyebrow: "RELATED SERVICES",
      servicesHeading: "Amazon services for baby and kids brands",
      services: [
        {
          id: "amazon-account-health",
          title: "Amazon Account Health",
          description: "Compliance requests, documents and issues followed to the end.",
          ctaLabel: "Learn more",
          to: "/services/amazon-account-health"
        },
        {
          id: "listing-optimization",
          title: "Listing Optimization",
          description: "Titles, bullets, images and A+ written from search data and reviews.",
          ctaLabel: "Learn more",
          to: "/services/amazon-listing-optimization"
        },
        {
          id: "amazon-product-launch",
          title: "Amazon Product Launch",
          description: "New products and variations launched into a clean catalog.",
          ctaLabel: "Learn more",
          to: "/services/amazon-product-launch"
        }
      ],
      guidesHeading: "Guides for baby and kids brands on Amazon",
      guides: [
        {
          id: "how-to-fix-suppressed-and-merged-listing",
          badge: "GUIDE",
          title: "How to fix suppressed and merged listings",
          description: "The most common causes, how to find them in Seller Central and how to get products back live.",
          ctaLabel: "Read the guide",
          to: "/blog/how-to-fix-suppressed-and-merged-listings"
        },
        {
          id: "amazon-account-health-rating",
          badge: "GUIDE",
          title: "Amazon Account Health Rating",
          description: "What lowers the rating, which issues to fix first and the weekly check that keeps it healthy.",
          ctaLabel: "Read the guide",
          to: "/blog/amazon-account-health-rating"
        },
        {
          id: "reviews-for-new-baby-products",
          badge: "GUIDE",
          title: "Reviews for new baby products",
          description: "Compliant ways to build reviews on a new product, from Vine to Request a Review.",
          ctaLabel: "Read the guide",
          to: "/blog/reviews-for-new-baby-products"
        }
      ],
      otherIndustries: {
        label: "Other industries we run",
        items: [
          {
            id: "home-kitchen",
            label: "Home & Kitchen",
            to: "/industries/home-kitchen"
          },
          {
            id: "supplements",
            label: "Supplements & Health",
            to: "/industries/supplements"
          },
          {
            id: "electronics",
            label: "Electronics & Tech",
            to: "/industries/electronics"
          },
          {
            id: "beauty-personal-care",
            label: "Beauty & Personal Care",
            to: "/industries/beauty-personal-care"
          },
          {
            id: "sports-outdoors",
            label: "Sports & Outdoors",
            to: "/industries/sports-outdoors"
          },
          {
            id: "pet",
            label: "Pet Products",
            to: "/industries/pet"
          },
          {
            id: "food-beverage",
            label: "Food & Beverage",
            to: "/industries/food-beverage"
          },
          {
            id: "fashion-accessories",
            label: "Fashion & Accessories",
            to: "/industries/fashion-accessories"
          },
          {
            id: "all-industries",
            label: "All industries",
            to: "/industries",
            highlight: true
          }
        ]
      }
    },

    // Section 16 :- FAQ
    faq: {
      heading: "Frequently asked questions",
      subtext: "Don’t see your question? We’ll cover it during your free Amazon marketing plan.",
      items: [
        {
          id: "what-does-an-amazon-agency-for-baby-and-",
          question: "What does an Amazon agency for baby and kids brands do?",
          answer: "It runs the Amazon channel for baby products: a clean catalog and variations, listings that answer parents’ questions, ads judged on TACoS, stock planned around peaks, and certificates, test reports and Amazon’s compliance requests tracked per product."
        },
        {
          id: "which-baby-brands-have-you-worked-with-o",
          question: "Which baby brands have you worked with on Amazon?",
          answer: "We have run Amazon US for Ukje, a Dutch brand of baby gear covers, since October 2026. Before that we ran Parker Baby’s Amazon account, where we rebuilt a catalog of 130+ products and fixed 100% of errors with no listings taken down."
        },
        {
          id: "do-baby-products-need-a-children-s-produ",
          question: "Do baby products need a Children’s Product Certificate?",
          answer: "Products made mainly for children 12 or younger that fall under a CPSC safety rule need a certificate, based on tests from a CPSC-accepted third-party lab. Some products count as general use and follow other rules, so your testing lab or compliance adviser confirms what applies."
        },
        {
          id: "what-changed-for-children-s-product-cert",
          question: "What changed for children’s product certificates in 2026?",
          answer: "From July 8, 2026, importers of most regulated consumer products have to file certificate data with US Customs and Border Protection. We add the certificate details to the document list we keep for each product."
        },
        {
          id: "do-i-need-amazon-s-approval-to-sell-baby",
          question: "Do I need Amazon’s approval to sell baby products?",
          answer: "Some brands, categories and products need approval before they can be listed, and Seller Central shows what each product needs. We check it before a launch date is set and prepare the documents Amazon asks for."
        },
        {
          id: "what-happens-if-amazon-asks-for-complian",
          question: "What happens if Amazon asks for compliance documents?",
          answer: "Amazon can ask for test reports or certificates on any ASIN, and listings without valid documents can be deactivated. We track open requests with your account health, collect the files with your testing lab and answer before the deadline."
        },
        {
          id: "why-do-baby-brands-lose-sales-to-catalog",
          question: "Why do baby brands lose sales to catalog problems?",
          answer: "Baby brands add many sizes, colors and bundles over time. Broken variations hide products from search and split reviews across listings. We fix the structure first, then launch new products into it."
        },
        {
          id: "how-do-you-run-ppc-for-baby-products",
          question: "How do you run PPC for baby products?",
          answer: "We target searches by product, age or stage and the gear parents already own, track organic rank on the main searches and judge spend on TACoS. Terms that never sell are cut every week."
        },
        {
          id: "how-long-until-results-for-a-baby-brand-",
          question: "How long until results for a baby brand on Amazon?",
          answer: "Catalog and listing fixes can move sales within weeks, as hidden products come back into search. New products need around 60 to 90 days of ad data, with organic rank building over the months after."
        }
      ],
      sideCard: {
        avatar: "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69577a7ccb017973498f598e_alex-avatar.avif",
        name: "Alex Stoykov",
        role: "CEO @ Olifant Digital",
        heading: "Selling baby products on Amazon?",
        description: "Get a plan for your catalog, documents, listings and ads, built around your range.",
        buttonLabel: "Get your free marketing plan",
        to: "/free-marketing-plan?industry=baby-kids"
      }
    }
  },
};