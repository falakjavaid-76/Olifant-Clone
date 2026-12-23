import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import "./blog.css";

// ============================================================================
// UPWARD ARROW IMAGE URL (SHOWN ON ALL LATEST ARTICLE VIEWS: All, Amazon, Off-Amazon Growth)
// Paste your upward arrow image URL in `SCROLL_TOP_ARROW_IMAGE_URL` below.
// Clicking it scrolls smoothly back to the "Browse by topic" section.
// ============================================================================
const SCROLL_TOP_ARROW_IMAGE_URL = "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a69eaba6e9b661ef45fe2a6_ArrowUp%20(1).svg";

const LINK_DECORATION_SRC =
  "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/67e150d0c8ff4ec13350fad9_link-svg.svg";

// ============================================================================
// 1. FEATURED HERO ARTICLE (IMAGE ON THE LEFT, READ ARTICLE LINK)
// Replace `imageUrl` below with your own image URL for the featured card.
// ============================================================================
const FEATURED_ARTICLE = {
  // ADD YOUR FEATURED ARTICLE IMAGE URL HERE:
  imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b16b992399ffcecc7c8_6a95b667aabf9242232ba7be_amazon-ads-benchmarks-2026.webp",
  badge: "AMAZON",
  title:
    "Amazon advertising benchmarks 2026: CTR, conversion rate, and CPM by category",
  to: "#",
};

// ============================================================================
// 2. BROWSE BY TOPIC TABS & ARTICLES
// Add your `imageUrl` to each article object in the comments/fields below.
// ============================================================================
const TOPIC_TABS = [
  { id: "start-here", label: "Start here", count: 6 },
  { id: "amazon-ppc-ads", label: "Amazon PPC & ads", count: 37 },
  { id: "listings-seo", label: "Listings & SEO", count: 23 },
  { id: "operations-growth", label: "Operations & growth", count: 43 },
  { id: "choosing-agency", label: "Choosing an agency", count: 12 },
  { id: "off-amazon-growth", label: "Off-Amazon Growth", count: 21 },
];

const TOPIC_ARTICLES = {
  "start-here": [
    {
      id: "sh-1",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada639d11e9e9c92e927d49_6ada5b113c199d3db324c0b0_amazon-ppc-guide-cover.webp",
      date: "Nov 11, 2026",
      readTime: "50 min read",
      title: "Amazon PPC guide: how to increase your profit",
      to: "#",
    },
    {
      id: "sh-2",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada639d11e9e9c92e927d46_6ada5b11092f0d6202dfc272_amazon-account-management-guide-cover.webp",
      date: "Nov 11, 2026",
      readTime: "32 min read",
      title: "Amazon account management: the complete guide",
      to: "#",
    },
    {
      id: "sh-3",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada639d11e9e9c92e927d3a_6ada5b118dde23ea4374b605_amazon-seo-cover.webp",
      date: "Dec 15, 2025",
      readTime: "40 min read",
      title: "Amazon SEO: The Definitive Guide",
      to: "#",
    },
    {
      id: "sh-4",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada63a8e19e0a6f4ffe0542_6a832af33e1fd5fade34517b_listing-optimization-guide.webp",
      date: "Nov 11, 2026",
      readTime: "19 min read",
      title: "Amazon listing optimization: a step-by-step guide",
      to: "#",
    },
    {
      id: "sh-5",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b11b992399ffcecc74f_6abcb5a838c0193aae641e6f_choose-amazon-agency-buyers-guide-2026.webp",
      date: "Nov 11, 2026",
      readTime: "16 min read",
      title: "How to choose an Amazon agency: the complete buyer's guide",
      to: "#",
    },
    {
      id: "sh-6",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1671c01b2b3834c9f9_6a7d9bd3f152e8f87bbbbabf_How%2520Much%2520Does%2520Amazon%2520Agency%2520Management%2520%2520Cost%2520in%25202026.webp",
      date: "Nov 11, 2026",
      readTime: "25 min read",
      title: "Amazon agency pricing: What PPC and full-service management cost",
      to: "#",
    },
  ],
  "amazon-ppc-ads": [
    {
      id: "ppc-1",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af64c9b6436bdff2b970ad3_6af64c519ca263a5314c9e28_amazon-top-of-search-placement-benchmarks.webp",
      date: "Nov 13, 2026",
      readTime: "12 min read",
      title:
        "Amazon Top of Search vs product pages: placement benchmarks from 60 ad accounts",
      to: "#",
    },
    {
      id: "ppc-2",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada639d11e9e9c92e927d4f_6ada5b117de0a2cbf2a4191b_amazon-sponsored-products-management-cover.webp",
      date: "Nov 13, 2026",
      readTime: "20 min read",
      title: "Amazon sponsored products management: What it looks like today",
      to: "#",
    },
    {
      id: "ppc-3",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1171c01b2b3834c94e_6a7f3393c9ce79f77f6281bd_hidden-cost-scaling-ppc.webp",
      date: "Nov 11, 2026",
      readTime: "25 min read",
      title:
        "The hidden cost of scaling Amazon PPC past $100K/month in ad spend",
      to: "#",
    },
    {
      id: "ppc-4",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae0513188a1f6053595edfb_6ae04fd85a5c4b8a368e5eaa_tacos-vs-acos-v2.webp",
      date: "Nov 11, 2026",
      readTime: "26 min read",
      title:
        "TACoS vs ACoS: what each metric shows and which one your agency should report (2026)",
      to: "#",
    },
    {
      id: "ppc-5",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae12b6f477db977aeee541a_6ae121926d06f07d34d2a97a_reduce-amazon-acos-v3.webp",
      date: "Nov 11, 2026",
      readTime: "21 min read",
      title: "How to lower ACoS without losing sales: our 10-step system",
      to: "#",
    },
    {
      id: "ppc-6",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6acc176bb1d55e5793004e17_6acc1723e26dfa0f337b8781_prime-big-deal-days-vs-black-friday-budget.webp",
      date: "Nov 11, 2026",
      readTime: "19 min read",
      title:
        "Prime Big Deal Days vs Black Friday: how we split Q4 Amazon budget",
      to: "#",
    },
  ],
  "listings-seo": [
    {
      id: "seo-1",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af80943994d262a71f61acb_6af8092d8f711d0fd86cd754_long-tail-keywords-amazon-data.webp",
      date: "Nov 14, 2026",
      readTime: "16 min read",
      title:
        "Do long-tail keywords convert better on Amazon? Search term data from 58 ad accounts",
      to: "#",
    },
    {
      id: "seo-2",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1371c01b2b3834c9a9_6a7f49a033199f8ccc615621_rank-1-on-amazon.webp",
      date: "Nov 10, 2026",
      readTime: "18 min read",
      title: "Amazon organic ranking: how to rank #1 on Amazon in 10 steps",
      to: "#",
    },
    {
      id: "seo-3",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae0513088a1f6053595edc9_6ae04fd7d8cff4fbbebd6eea_how-to-get-reviews-on-amazon-v2.webp",
      date: "Nov 11, 2026",
      readTime: "21 min read",
      title: "How to get reviews on Amazon: 13 compliant strategies",
      to: "#",
    },
    {
      id: "seo-4",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae0513088a1f6053595edc0_6ae04fd6929535675a17eddf_how-to-fix-suppressed-merged-amazon-listings-v2.webp",
      date: "Nov 11, 2026",
      readTime: "16 min read",
      title: "How to fix suppressed and merged Amazon listings",
      to: "#",
    },
    {
      id: "seo-5",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae12b6f477db977aeee542e_6ae1218a10f440fcc499ed84_find-competitor-keywords-amazon-v3.webp",
      date: "Nov 11, 2026",
      readTime: "23 min read",
      title: "How to find competitor keywords on Amazon: 10 methods",
      to: "#",
    },
    {
      id: "seo-6",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae12b6f477db977aeee5420_6ae1218a58e162681b13a076_create-attractive-amazon-storefront-v3.webp",
      date: "Nov 11, 2026",
      readTime: "15 min read",
      title: "How to design an Amazon storefront that converts: 10 steps",
      to: "#",
    },
  ],
  "operations-growth": [
    {
      id: "ops-1",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd1a6ed18ed9686b5e75f_6afdd1a521e29807fbaad7b9_amazon-sales-january-post-holiday-data.webp",
      date: "Nov 20, 2026",
      readTime: "11 min read",
      title:
        "Amazon sales in January: how big is the post-holiday drop, really?",
      to: "#",
    },
    {
      id: "ops-2",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd194f9075c68acb72cea_6afdd1938381adfb3264638b_amazon-seasonality-best-months-to-sell.webp",
      date: "Nov 19, 2026",
      readTime: "13 min read",
      title:
        "Amazon seasonality: the best and worst months to sell, from 20 brands' sales data",
      to: "#",
    },
    {
      id: "ops-3",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b13b992399ffcecc782_6aaceef835dc7d1d47d08df4_amazon-account-suspended.webp",
      date: "Nov 19, 2026",
      readTime: "15 min read",
      title: "Amazon account suspended? The steps to take before you appeal",
      to: "#",
    },
    {
      id: "ops-4",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b14b992399ffcecc791_6aace172bb1bb5f8ae62bcbb_sfp-vs-fba-2026.webp",
      date: "Nov 11, 2026",
      readTime: "14 min read",
      title: "Seller Fulfilled Prime vs. FBA: Which should you use in 2026?",
      to: "#",
    },
    {
      id: "ops-5",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad5c0f653c6ae7c9c7a06dd_6ad5c0cedb7a23afe64b8d48_raise-amazon-price-without-losing-sales.webp",
      date: "Nov 11, 2026",
      readTime: "14 min read",
      title:
        "How to raise your Amazon price without losing sales or the Buy Box",
      to: "#",
    },
    {
      id: "ops-6",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b17b992399ffcecc7de_6a953c2a1ae5d937322617b0_amazon-brand-registry-setup.webp",
      date: "Nov 11, 2026",
      readTime: "21 min read",
      title: "How to set up Amazon Brand Registry: a step-by-step guide",
      to: "#",
    },
  ],
  "choosing-agency": [
    {
      id: "ag-1",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b19b992399ffcecc80f_6a7f2621d7d18f55278d23d3_when-to-fire-your-amazon-ppc-agency.webp",
      date: "Nov 9, 2026",
      readTime: "12 min read",
      title: "When to fire your Amazon PPC agency",
      to: "#",
    },
    {
      id: "ag-2",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1971c01b2b3834ca39_6a82d3bfc5ebbe94fc44f315_what-is-an-amazon-ppc-agency.webp",
      date: "Nov 9, 2026",
      readTime: "26 min read",
      title: "What is an Amazon PPC agency and why brands need one in 2026",
      to: "#",
    },
    {
      id: "ag-3",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b14b992399ffcecc794_6aa81e8b42b12e1a70431655_true-cost-diy-vs-agency.webp",
      date: "Nov 9, 2026",
      readTime: "18 min read",
      title: "The true cost of managing Amazon yourself vs. hiring an agency",
      to: "#",
    },
    {
      id: "ag-4",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1971c01b2b3834ca2f_6a82d39347aab4371353c359_in-house-vs-agency.webp",
      date: "Nov 11, 2026",
      readTime: "16 min read",
      title: "In-House Amazon Team vs Agency: How to Decide",
      to: "#",
    },
    {
      id: "ag-5",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b11b992399ffcecc74f_6abcb5a838c0193aae641e6f_choose-amazon-agency-buyers-guide-2026.webp",
      date: "Nov 11, 2026",
      readTime: "16 min read",
      title: "How to choose an Amazon agency: the complete buyer's guide",
      to: "#",
    },
    {
      id: "ag-6",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b1671c01b2b3834c9ee_6a7f506bfec40c50edcd79c6_full-service-agency-checklist.webp",
      date: "Nov 11, 2026",
      readTime: "21 min read",
      title:
        "What to look for in an Amazon full-service agency: the complete checklist (2026)",
      to: "#",
    },
  ],
  "off-amazon-growth": [
    {
      id: "off-1",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b12b992399ffcecc761_6abb873f4cbe5f2136a5b26e_50-best-shopify-cro-agencies-2026.webp",
      date: "Nov 30, 2026",
      readTime: "17 min read",
      title:
        "Best Shopify development agencies (2026): 12 Shopify partners compared on builds, migrations, support/retainers and pricing",
      to: "#",
    },
    {
      id: "off-2",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd184f9075c68acb72a71_6afdd1827951408baf116fc8_best-shopify-development-agencies.webp",
      date: "Nov 18, 2026",
      readTime: "14 min read",
      title:
        "How many creatives should you test on Facebook ads? What our ecommerce ad data shows",
      to: "#",
    },
    {
      id: "off-3",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af994eaa71bb99943a07b57_6af994d3a66569d302272b10_how-many-creatives-to-test-facebook-ads.webp",
      date: "Nov 18, 2026",
      readTime: "13 min read",
      title: "Best time to run Facebook ads in 2026: hour and day data",
      to: "#",
    },
    {
      id: "off-4",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b15b992399ffcecc7b0_6aa7db3bf43dc1e96738feae_prevent-channel-conflict.webp",
      date: "Nov 18, 2026",
      readTime: "16 min read",
      title:
        "Google Ads benchmarks for ecommerce brands: Search, Shopping and Performance Max (2026)",
      to: "#",
    },
    {
      id: "off-5",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ada5b12b992399ffcecc765_6ab1560a0cf57915d2e49722_50-best-ecommerce-agencies-2026%2520(1).webp",
      date: "Nov 5, 2026",
      readTime: "18 min read",
      title:
        "Shopify checkout optimization: How to reduce drop-off on the last step",
      to: "#",
    },
    {
      id: "off-6",
      // ADD YOUR IMAGE URL HERE:
      imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae986ce927b80aeed631d73_6ae674dc0075375c1fe573ea_meta-advantage-plus-shopping-campaigns.webp",
      date: "Nov 2, 2026",
      readTime: "20 min read",
      title:
        "Best ecommerce Google Ads agency for scaling brands: top 9 for 2026",
      to: "#",
    },
  ],
};

// ============================================================================
// 3. LATEST ARTICLES
// Add `imageUrl` to each article object below.
// ============================================================================
const LATEST_ARTICLES = [
  {
    id: "la-amz-1",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b0365fe980b2b4c3239cc58_6b0365fa3bec822b5513cce2_best-day-to-sell-on-amazon.webp",
    date: "Nov 22, 2026",
    readTime: "12 min read",
    title: "Which day of the week sells most on Amazon? Data from 24 brands",
    to: "#",
  },
  {
    id: "la-amz-2",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd1a6ed18ed9686b5e75f_6afdd1a521e29807fbaad7b9_amazon-sales-january-post-holiday-data.webp",
    date: "Nov 20, 2026",
    readTime: "11 min read",
    title:
      "Amazon sales in January: how big is the post-holiday drop, really?",
    to: "#",
  },
  {
    id: "la-amz-3",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd194f9075c68acb72cea_6afdd1938381adfb3264638b_amazon-seasonality-best-months-to-sell.webp",
    date: "Nov 19, 2026",
    readTime: "13 min read",
    title:
      "Amazon seasonality: the best and worst months to sell, from 20 brands' sales data",
    to: "#",
  },
  {
    id: "la-amz-4",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af80943994d262a71f61acb_6af8092d8f711d0fd86cd754_long-tail-keywords-amazon-data.webp",
    date: "Nov 14, 2026",
    readTime: "16 min read",
    title:
      "Do long-tail keywords convert better on Amazon? Search term data from 58 ad accounts",
    to: "#",
  },
  {
    id: "la-amz-5",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aeb9c6f27498684f19e3f85_6aeb9c6e0d82cd2c3d2ec8f2_sponsored-products-vs-sponsored-brands-vs-sponsored-display.webp",
    date: "Nov 13, 2026",
    readTime: "12 min read",
    title:
      "Amazon Top of Search vs product pages: placement benchmarks from 60 ad accounts",
    to: "#",
  },
  {
    id: "la-amz-6",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aebc452a1e1339d4b09e5b5_6aebc44f37759af8ece8ecb0_amazon-black-friday-sales-data-sage-v2.webp",
    date: "Nov 13, 2026",
    readTime: "14 min read",
    title: "Auto vs manual campaigns: What 65 Amazon Ad Accounts Show",
    to: "#",
  },
  {
    id: "la-amz-7",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aebc5f65795de18d35700e0_6aebc5f53811755cf6b296f3_amazon-marketing-cloud-sage-v2.webp",
    date: "Nov 11, 2026",
    readTime: "15 min read",
    title: "Amazon match types compared: broad vs phrase vs exact 2026",
    to: "#",
  },
  {
    id: "la-amz-8",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aeaec80b10707c78ab358f8_6ae675b1f24e56ce6c7baf69_amazon-account-health-rating.webp",
    date: "Nov 11, 2026",
    readTime: "16 min read",
    title:
      "Amazon Sponsored Products vs Sponsored Brands vs Sponsored Display: what our ad accounts show",
    to: "#",
  },
  {
    id: "la-amz-9",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae83af130de6dda0dd7b5bb_6ae67480941410206082b861_amazon-inventory-received-vs-available.webp",
    date: "Nov 11, 2026",
    readTime: "15 min read",
    title: "Amazon Black Friday Sales: What Our Brands Sold in 2025",
    to: "#",
  },
  {
    id: "la-amz-10",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae67a2c5b3920002b6586e3_6ae673bbfc2b8fda60da8439_amazon-competitor-asin-targeting.webp",
    date: "Nov 10, 2026",
    readTime: "14 min read",
    title: "Amazon Marketing Cloud: What Brands Can Learn From Data",
    to: "#",
  },
  {
    id: "la-amz-11",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae67307d4009cfb94faae3d_6ae672aef105094f5b46db8a_amazon-auto-campaigns.webp",
    date: "Nov 9, 2026",
    readTime: "10 min read",
    title: "Amazon account health rating: What lowers it and how to fix it",
    to: "#",
  },
  {
    id: "la-amz-12",
    category: "Amazon",
    badge: "AMAZON",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adda961bd3ee2a36de604a5_6adc8433971c550f76864436_amazon-subscribe-and-save.webp",
    date: "Nov 9, 2026",
    readTime: "11 min read",
    title: "Amazon inventory received vs available: FC transfer delays",
    to: "#",
  },
  {
    id: "la-off-1",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6afdd184f9075c68acb72a71_6afdd1827951408baf116fc8_best-shopify-development-agencies.webp",
    date: "Nov 30, 2026",
    readTime: "17 min read",
    title:
      "Best Shopify development agencies (2026): 12 Shopify partners compared on builds, migrations, support/retainers and pricing",
    to: "#",
  },
  {
    id: "la-off-2",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af994eaa71bb99943a07b57_6af994d3a66569d302272b10_how-many-creatives-to-test-facebook-ads.webp",
    date: "Nov 18, 2026",
    readTime: "14 min read",
    title:
      "How many creatives should you test on Facebook ads? What our ecommerce ad data shows",
    to: "#",
  },
  {
    id: "la-off-3",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6af39497d0a713f956c960e7_6af3949520278f6c679f8ea9_best-time-to-run-facebook-ads.webp",
    date: "Nov 18, 2026",
    readTime: "13 min read",
    title: "Best time to run Facebook ads in 2026: hour and day data",
    to: "#",
  },
  {
    id: "la-off-4",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aeb9c75fca0b0cadb5dd86e_6aeb9c732036553b903c6378_google-ads-benchmarks-ecommerce.webp",
    date: "Nov 18, 2026",
    readTime: "16 min read",
    title:
      "Google Ads benchmarks for ecommerce brands: Search, Shopping and Performance Max (2026)",
    to: "#",
  },
  {
    id: "la-off-5",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aec3b5cf937fda4d9375016_6ae675b3a7c7319279e5866c_shopify-checkout-optimization.webp",
    date: "Nov 5, 2026",
    readTime: "18 min read",
    title:
      "Shopify checkout optimization: How to reduce drop-off on the last step",
    to: "#",
  },
  {
    id: "la-off-6",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6aebc450b4e1339775270007_6aebc44fd19c711362fe4237_black-friday-ad-costs-meta-google-sage-v2.webp",
    date: "Nov 10, 2026",
    readTime: "15 min read",
    title: "Black Friday CPM and CPC Data: Meta and Google, 2024 vs 2025",
    to: "#",
  },
  {
    id: "la-off-7",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae986ce927b80aeed631d73_6ae674dc0075375c1fe573ea_meta-advantage-plus-shopping-campaigns.webp",
    date: "Nov 10, 2026",
    readTime: "13 min read",
    title: "How to prevent channel conflict between Amazon and Shopify",
    to: "#",
  },
  {
    id: "la-off-8",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adefae9adfa8df2dbeae31d_6adc8433186b689dd85a1d95_google-merchant-center-feed-optimization.webp",
    date: "Nov 11, 2026",
    readTime: "30 min read",
    title: "The 50 best E-commerce Marketing Agencies: Scored & Priced (2026)",
    to: "#",
  },
  {
    id: "la-off-9",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adc537a3996bb0ef5d9c98b_6adc533b25fc21ec3b0b5cf2_increase-aov-shopify.webp",
    date: "Nov 11, 2026",
    readTime: "14 min read",
    title:
      "Meta Advantage+ shopping campaigns: When they work and when they burn budget",
    to: "#",
  },
  {
    id: "la-off-10",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad5c747930fcce9ac459227_6ad5c72d34fab66abb88b686_abandoned-cart-recovery-shopify.webp",
    date: "Oct 28, 2026",
    readTime: "16 min read",
    title:
      "Google Merchant Center feed optimization: the fixes that move Shopping performance",
    to: "#",
  },
  {
    id: "la-off-11",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae0512f88a1f6053595eda4_6ae04fd4a9731443ef66a51e_best-ecommerce-agencies-7-9-figure-brands-v2.webp",
    date: "Oct 27, 2026",
    readTime: "15 min read",
    title:
      "How to increase AOV on Shopify: bundles, upsells and free-shipping thresholds",
    to: "#",
  },
  {
    id: "la-off-12",
    category: "Off-Amazon Growth",
    badge: "OFF-AMAZON GROWTH",
    // ADD YOUR IMAGE URL HERE:
    imageUrl: "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae0512f88a1f6053595edab_6ae04fd5be1d56aafdd845e5_best-ecommerce-google-ads-agency-established-brands-v2.webp",
    date: "Oct 27, 2026",
    readTime: "14 min read",
    title:
      "Abandoned cart recovery for Shopify: the email, SMS and retargeting mix we use",
    to: "#",
  },
];

const INITIAL_VISIBLE_COUNT = 9;

const ArticleCardImage = ({ src, alt, className = "" }) => {
  if (!src) {
    return (
      <div className={`amb-img-placeholder ${className}`} aria-hidden="true">
        <span>ADD IMAGE URL</span>
      </div>
    );
  }

  return <img src={src} alt={alt} className={`amb-card-img ${className}`} />;
};

const ScrollToBrowseTopicButton = ({
  arrowImageUrl = SCROLL_TOP_ARROW_IMAGE_URL,
}) => {
  const handleScrollToBrowseTopic = () => {
    const topicSection = document.getElementById("browse-by-topic");
    if (topicSection) {
      topicSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <button
      type="button"
      className="amb-up-arrow-btn"
      aria-label="Scroll back to Browse by topic"
      title="Back to Browse by topic"
      onClick={handleScrollToBrowseTopic}
    >
      {arrowImageUrl ? (
        <img
          src={arrowImageUrl}
          alt="Scroll up to Browse by topic"
          className="amb-up-arrow-img"
        />
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      )}
    </button>
  );
};

const Blog = ({ arrowImageUrl = SCROLL_TOP_ARROW_IMAGE_URL }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [activeTopic, setActiveTopic] = useState("start-here");
  const [topicExpanded, setTopicExpanded] = useState(false);

  const [latestFilter, setLatestFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const handleSelectTopic = (topicId) => {
    setActiveTopic(topicId);
    setTopicExpanded(false);
  };

  const currentTopicMeta = useMemo(
    () => TOPIC_TABS.find((t) => t.id === activeTopic) || TOPIC_TABS[0],
    [activeTopic]
  );

  const currentTopicArticles = useMemo(() => {
    const list = TOPIC_ARTICLES[activeTopic] || [];
    if (topicExpanded) return list;
    return list.slice(0, 6);
  }, [activeTopic, topicExpanded]);

  const filteredLatestArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LATEST_ARTICLES.filter((item) => {
      const matchesCategory =
        latestFilter === "All" || item.category === latestFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [latestFilter, searchQuery]);

  const displayedLatestArticles = useMemo(
    () => filteredLatestArticles.slice(0, visibleCount),
    [filteredLatestArticles, visibleCount]
  );

  const hasMoreLatest = visibleCount < filteredLatestArticles.length;

  return (
    <div className="amb-page">
      {/* SECTION 1: HERO + NEWSLETTER */}
      <section className="amb-hero">
        <div className="amb-container">
          <div className="amb-hero-top">
            <p className="amb-eyebrow">GUIDES FROM OUR SPECIALISTS</p>
            <h1 className="amb-hero-title">
              <b className="amb-hero-title-b">Amazon</b>
              <br />
              <span className="amb-title-highlight">Marketing Blog</span>
            </h1>
            <p className="amb-hero-subtitle">
              How-to guides written by the specialists who run our clients&apos;
              Amazon accounts every day, plus what works off Amazon on Meta,
              Google and your own store. For the numbers behind them, see our{" "}
              <Link to="/resources/research" className="amb-inline-link">
                research
              </Link>
              .
            </p>

            <form className="amb-subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="amb-subscribe-input"
                placeholder="Email address"
                aria-label="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
              />
              <button type="submit" className="amb-subscribe-btn">
                Subscribe
              </button>
            </form>

            {subscribed && (
              <p className="amb-subscribe-confirm">
                Thanks for subscribing to the Amazon Marketing Blog.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED CARD */}
      <section className="amb-featured-section">
        <div className="amb-container">
          <div className="amb-double-frame amb-featured-frame">
            <article className="amb-double-frame-inner amb-featured-card">
              <div className="amb-featured-left">
                {/* ADD YOUR FEATURED IMAGE URL IN `FEATURED_ARTICLE.imageUrl` */}
                <ArticleCardImage
                  src={FEATURED_ARTICLE.imageUrl}
                  alt={FEATURED_ARTICLE.title}
                  className="amb-featured-img"
                />
              </div>

              <div className="amb-featured-right">
                <span className="amb-category-pill">
                  {FEATURED_ARTICLE.badge}
                </span>
                <h2 className="amb-featured-title">{FEATURED_ARTICLE.title}</h2>
                <Link to={FEATURED_ARTICLE.to} className="amb-read-article-link">
                        <div className="blog_cta_insights-text">
                          Read article
                        </div>
                        <img
                          loading="lazy"
                          src={LINK_DECORATION_SRC}
                          alt=""
                          className="blog_insights_cta-decoration"
                          style={{ opacity: 1 }}/>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: BROWSE BY TOPIC */}
      <section id="browse-by-topic" className="amb-section amb-section--light">
        <div className="amb-container">
          <h2 className="amb-section-title">Browse by topic</h2>
          <p className="amb-section-sub">
            173 articles written by{" "}
            <Link to="/about/alex-stoykov" className="amb-inline-link">
              Alex Stoykov
            </Link>{" "}
            and the Olifant Digital team, based on the Amazon and ecommerce
            accounts we manage every week.
          </p>

          <div
            className="amb-topic-pills"
            role="tablist"
            aria-label="Browse articles by topic"
          >
            {TOPIC_TABS.map((tab) => {
              const isActive = activeTopic === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`amb-pill-btn ${
                    isActive ? "amb-pill-btn--active" : ""
                  }`}
                  onClick={() => handleSelectTopic(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="amb-pill-count">{tab.count}</span>
                </button>
              );
            })}
          </div>

          <div className="amb-secondary-pills">
            <Link to="/compare" className="amb-secondary-pill">
              <span>Comparisons</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/research" className="amb-secondary-pill">
              <span>Research</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/guides-and-templates" className="amb-secondary-pill">
              <span>Guides</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="amb-grid-3">
            {currentTopicArticles.map((article) => (
              <article key={article.id} className="amb-article-card">
                <div className="amb-article-thumb-wrap">
                  {/* ADD YOUR TOPIC CARD IMAGE URL IN `article.imageUrl` */}
                  <ArticleCardImage
                    src={article.imageUrl}
                    alt={article.title}
                  />
                </div>

                <div className="amb-article-body">
                  <div className="amb-article-meta">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="amb-article-title">
                    <Link to={article.to}>{article.title}</Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>

          {!topicExpanded &&
            (TOPIC_ARTICLES[activeTopic] || []).length > 6 && (
              <div className="amb-center-action">
                <button
                  type="button"
                  className="amb-show-all-btn"
                  onClick={() => setTopicExpanded(true)}
                >
                  Show all {currentTopicMeta.count} articles
                </button>
              </div>
            )}

          <div className="amb-double-frame amb-mid-cta-frame">
            <div className="amb-double-frame-inner amb-mid-cta-box">
              <div className="amb-mid-cta-copy">
                <h3>Want this applied to your brand?</h3>
                <p>
                  Get a free 40 to 70 page marketing plan built by our
                  specialists, with 3 pricing options, by email within 24 hours.
                  You can use it even if you never hire us.
                </p>
              </div>
              <Link
                to="/resources/free-marketing-plan"
                className="amb-mid-cta-btn"
              >
                Get your free marketing plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: LATEST ARTICLES */}
      <section className="amb-section amb-section--cream">
        <div className="amb-container">
          <h2 className="amb-section-title amb-section-title--lg">
            Latest articles
          </h2>

          <div className="amb-latest-toolbar">
            <div
              className="amb-latest-filters"
              role="group"
              aria-label="Filter latest articles"
            >
              {["All", "Amazon", "Off-Amazon Growth"].map((filterName) => {
                const active = latestFilter === filterName;
                return (
                  <button
                    key={filterName}
                    type="button"
                    className={`amb-pill-btn ${
                      active ? "amb-pill-btn--active" : ""
                    }`}
                    onClick={() => {
                      setLatestFilter(filterName);
                      setVisibleCount(INITIAL_VISIBLE_COUNT);
                    }}
                  >
                    {filterName}
                  </button>
                );
              })}
            </div>

            <div className="amb-search-wrap">
              <input
                type="search"
                className="amb-search-input"
                placeholder="Search..."
                aria-label="Search latest articles"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
              />
              <span className="amb-search-icon" aria-hidden="true">
                ⌕
              </span>
            </div>
          </div>

          {displayedLatestArticles.length === 0 ? (
            <div className="amb-empty-box">
              No articles matched your filter or search.
            </div>
          ) : (
            <div className="amb-grid-3">
              {displayedLatestArticles.map((article) => (
                <article
                  key={article.id}
                  className="amb-article-card amb-article-card--latest"
                >
                  <div className="amb-article-thumb-wrap">
                    {/* ADD YOUR LATEST ARTICLE IMAGE URL IN `article.imageUrl` */}
                    <ArticleCardImage
                      src={article.imageUrl}
                      alt={article.title}
                    />
                  </div>

                  <div className="amb-article-body">
                    <span className="amb-category-pill amb-category-pill--sm">
                      {article.badge}
                    </span>
                    <div className="amb-article-meta">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="amb-article-title">
                      <Link to={article.to}>{article.title}</Link>
                    </h3>

                    <div className="amb-card-hover-reveal">
                      <Link to={article.to} className="amb-card-cta-link">
                        <div className="blog_cta_insights-text">
                          Read article
                        </div>
                        <img
                          loading="lazy"
                          src={LINK_DECORATION_SRC}
                          alt=""
                          className="blog_insights_cta-decoration"
                          style={{ opacity: 1 }}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="amb-latest-bottom-bar">
            {hasMoreLatest ? (
              <button
                type="button"
                className="amb-load-more-btn"
                onClick={() =>
                  setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)
                }
              >
                <span>Load More</span>
                <span aria-hidden="true">↓</span>
              </button>
            ) : (
              <span className="amb-load-more-spacer" aria-hidden="true" />
            )}

            <ScrollToBrowseTopicButton arrowImageUrl={arrowImageUrl} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;