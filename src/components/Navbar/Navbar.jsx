import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

/* --------------------------------------------------------------------------
   SVG Icons (Inline for zero external dependencies)
   -------------------------------------------------------------------------- */
const Icons = {
  layers: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 10 5-10 5L2 7z" />
      <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  megaphone: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3 11 18-5v12L3 14z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  lifebuoy: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" />
    </svg>
  ),
  gift: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  image: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-3.9A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z" />
      <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
    </svg>
  ),
  trending: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3z" />
      <path d="M9 3v15M15 6v15" />
    </svg>
  ),
  store: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m2 7 1.5-4h17L22 7M2 7h20v3a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2zM4 12v9h16v-9M10 21v-5h4v5" />
    </svg>
  ),
  clipboard: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4" />
    </svg>
  ),
  monitor: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  ),
  book: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  ),
  layout: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3" />
    </svg>
  ),
  unlock: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  ),
  alert: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3zM12 9v4M12 17h.01" />
    </svg>
  ),
  pulse: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m22 8-6 4 6 4z" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  ),
  sparkle: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
    </svg>
  ),
  bot: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 8V4H8" />
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
    </svg>
  ),
  wrench: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" />
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v8M18 9h2a2 2 0 0 1 2 2v11M10 6h4M10 10h4M10 14h4M10 18h4" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="14" x="2" y="7" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  arrowRight: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  chevronRight: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  ),
  chevronLeft: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 6-6 6 6 6" />
    </svg>
  ),
  hamburger: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.5h18M3 12h18M3 17.5h18" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  ),
};

/* Hand-drawn underline SVG for nav links & CTA */
const NavUnderline = ({ bold = false }) => (
  <svg
    className={`odn-underline ${bold ? 'odn-underline-bold' : ''}`}
    viewBox="0 0 120 10"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d={
        bold
          ? 'M2 7 C 32 2, 88 2, 118 6'
          : 'M2 6 C 35 3, 85 4, 118 6'
      }
      fill="none"
      stroke="currentColor"
      strokeWidth={bold ? '3.2' : '1.6'}
      strokeLinecap="round"
    />
  </svg>
);

/* --------------------------------------------------------------------------
   Navigation Data
   -------------------------------------------------------------------------- */
const SERVICES_CATEGORIES = [
  {
    id: 'core',
    label: 'Core Amazon Services',
    count: '12 services',
    icon: Icons.layers,
    heading: 'Core Amazon Services',
    desc: 'Your entire Amazon account or one service, on a plan built on your revenue and profit goals.',
    items: [
      {
        title: 'Account Management',
        desc: 'PPC, listings, inventory, account health',
        to: '/amazon-services/account-management',
        icon: Icons.grid,
        badge: 'Most chosen',
        badgeType: 'gold',
      },
      {
        title: 'Listing Optimization',
        desc: 'Titles, bullets, backend keywords and A+ copy',
        to: '/amazon-services/listing-optimization',
        icon: Icons.image,
      },
      {
        title: 'Amazon PPC Management',
        desc: 'Sponsored Products, Brands and Display',
        to: '/amazon-advertising/ppc',
        icon: Icons.target,
      },
      {
        title: 'Product Launch',
        desc: 'A launch plan for rank, reviews and sales',
        to: '/amazon-services/product-launch',
        icon: Icons.rocket,
      },
      {
        title: 'Product Photography & Video',
        desc: 'Main images, infographics and video',
        to: '/creative-studio/product-photo-video',
        icon: Icons.camera,
      },
      {
        title: 'International Expansion',
        desc: 'Europe, the UK, Canada, Japan and more',
        to: '/amazon-services/international-expansion',
        icon: Icons.globe,
      },
      {
        title: 'Amazon SEO',
        desc: 'Rank higher for your top keywords',
        to: '/amazon-services/seo',
        icon: Icons.trending,
      },
      {
        title: 'Inventory Management',
        desc: 'Stock planning, FBA limits and AWD',
        to: '/amazon-services/inventory-management',
        icon: Icons.box,
      },
      {
        title: 'Brand Management',
        desc: 'Brand Registry, Brand Store and protection',
        to: '/amazon-services/brand-management',
        icon: Icons.shield,
      },
      {
        title: 'Amazon Consulting',
        desc: 'Expert advice and a written plan',
        to: '/amazon-services/consultingg',
        icon: Icons.map,
      },
      {
        title: 'Amazon Vendor Central',
        desc: 'Catalog, ads and content for 1P vendors',
        to: '/amazon-services/vendor-central-management',
        icon: Icons.store,
      },
      {
        title: 'Account Audit',
        desc: 'Find where your account loses profit',
        to: '/amazon-services/account-audit',
        icon: Icons.clipboard,
        badge: 'Free',
        badgeType: 'free',
      },
    ],
  },
  {
    id: 'ads',
    label: 'Amazon Advertising',
    count: '3 services',
    icon: Icons.megaphone,
    heading: 'Amazon Advertising',
    desc: 'Sponsored ads and DSP managed daily. Olifant AI cuts wasted ad spend and puts your budget where it earns the most.',
    items: [
      {
        title: 'Amazon PPC Management',
        desc: 'Sponsored Products, Brands and Display',
        to: '/amazon-advertising/ppc',
        icon: Icons.target,
      },
      {
        title: 'Amazon DSP Management',
        desc: 'Retarget shoppers on and off Amazon',
        to: '/amazon-advertising/dsp',
        icon: Icons.monitor,
      },
      {
        title: 'Amazon PPC Audit',
        desc: 'Find where your ad budget is wasted',
        to: '/amazon-advertising/ppc-audit',
        icon: Icons.search,
        badge: 'Free',
        badgeType: 'free',
      },
    ],
  },
  {
    id: 'cs',
    label: 'Creative Studio',
    count: '5 services',
    icon: Icons.camera,
    heading: 'Creative Studio',
    desc: 'Photos, video and content that make shoppers click and buy.',
    items: [
      {
        title: 'Brand Guidelines',
        desc: 'One set of brand rules for every listing',
        to: '/creative-studio/brand-guidelines',
        icon: Icons.book,
      },
      {
        title: 'Product Photography & Video',
        desc: 'Main images, infographics and video',
        to: '/creative-studio/product-photo-video',
        icon: Icons.camera,
      },
      {
        title: 'A+ Content',
        desc: 'A+ and Premium A+ that tell your story',
        to: '/creative-studio/a-plus-content',
        icon: Icons.layout,
      },
      {
        title: 'Brand Store Design',
        desc: 'A Brand Store built to sell',
        to: '/creative-studio/storefront-design',
        icon: Icons.store,
      },
      {
        title: 'Conversion Rate Optimization',
        desc: 'Find why shoppers leave and fix it',
        to: '/creative-studio/conversion-rate-optimization',
        icon: Icons.chart,
      },
    ],
  },
  {
    id: 'rec',
    label: 'Account Recovery',
    count: '3 services',
    icon: Icons.lifebuoy,
    heading: 'Account Recovery',
    desc: 'Suspended accounts, blocked listings and Seller Central errors, fixed by people who know the system.',
    items: [
      {
        title: 'Suspension & Reinstatement',
        desc: 'Appeals, plans of action and listings back live',
        to: '/amazon-recovery/account-reinstatement',
        icon: Icons.unlock,
      },
      {
        title: 'Listing Reinstatement',
        desc: 'Get blocked or suppressed listings back live',
        to: '/amazon-recovery/account-reinstatement',
        icon: Icons.alert,
      },
      {
        title: 'Account Health',
        desc: 'Weekly checks, warnings and catalog fixes',
        to: '/amazon-recovery/account-health',
        icon: Icons.pulse,
      },
    ],
  },
  {
    id: 'off',
    label: 'Off-Amazon Growth',
    count: '5 services',
    icon: Icons.globe,
    heading: 'Off-Amazon Growth',
    desc: 'For Amazon brands that also sell on their own store.',
    items: [
      {
        title: 'Meta Ads',
        desc: 'Facebook and Instagram ads',
        to: '/off-amazon-growth/meta-ads',
        icon: Icons.users,
      },
      {
        title: 'Google Ads',
        desc: 'Search, Shopping and Performance Max',
        to: '/off-amazon-growth/google-ads',
        icon: Icons.search,
      },
      {
        title: 'TikTok Ads',
        desc: 'Short video ads that sell',
        to: '/off-amazon-growth/tiktok-ads',
        icon: Icons.video,
      },
      {
        title: 'Ad Creative',
        desc: 'Static and video ads for every channel',
        to: '/off-amazon-growth/ad-creative',
        icon: Icons.sparkle,
      },
      {
        title: 'SEO & AEO',
        desc: 'Rank in Google and AI answers',
        to: '/off-amazon-growth/seo-aeo',
        icon: Icons.bot,
      },
    ],
  },
  {
    id: 'free',
    label: 'Free Tools',
    count: 'Free library',
    icon: Icons.gift,
    heading: 'Free Tools',
    desc: 'Free plans, calculators and guides to grow on Amazon.',
    items: [
      {
        title: 'Free Marketing Plan',
        desc: "What we'd do and what it costs",
        to: '/resources/free-marketing-plan',
        icon: Icons.map,
      },
      {
        title: 'Seller Tools',
        desc: 'ACoS, TACoS and ROAS calculators',
        to: '/resources/free-tools',
        icon: Icons.wrench,
      },
      {
        title: 'Guides & Templates',
        desc: 'Free playbooks and templates',
        to: '/resources/guides',
        icon: Icons.book,
      },
      {
        title: 'Research',
        desc: 'Original studies from 50+ Amazon accounts',
        to: '/resources/research',
        icon: Icons.chart,
      },
    ],
  },
];

const INDUSTRIES_ITEMS = [
  {
    title: 'Supplements & Health',
    desc: 'Vitamins, gummies, protein',
    to: '/industries/supplements',
    img: 'https://m.media-amazon.com/images/I/713Eq41Cb4L._SL400_.jpg',
    alt: 'Citrus bergamot supplement bottle',
  },
  {
    title: 'Beauty & Personal Care',
    desc: 'Skincare, hair care',
    to: '/industries/beauty-personal-care',
    img: 'https://m.media-amazon.com/images/I/71LX3u3NYVL._SL400_.jpg',
    alt: 'Skin cover patch pack',
  },
  {
    title: 'Food & Beverage',
    desc: 'Snacks, drinks, tea',
    to: '/industries/food-beverage',
    img: 'https://m.media-amazon.com/images/I/81i9F2tjGgL._SL400_.jpg',
    alt: 'Yerba mate energy drink sticks',
  },
  {
    title: 'Pet Products',
    desc: 'Supplements, grooming',
    to: '/industries/pet',
    img: 'https://m.media-amazon.com/images/I/71qCexvPVRL._SL400_.jpg',
    alt: 'Pet supplement powder with a cat and a dog',
  },
  {
    title: 'Home & Kitchen',
    desc: 'Kitchen, home goods',
    to: '/industries/home-kitchen',
    img: 'https://m.media-amazon.com/images/I/61fGotksHKL._SL400_.jpg',
    alt: 'Champagne cork catcher',
  },
  {
    title: 'Sports & Outdoors',
    desc: 'Golf, fitness, outdoor',
    to: '/industries/sports-outdoors',
    img: 'https://m.media-amazon.com/images/I/8185E8-W7fL._SL400_.jpg',
    alt: 'Golf grip regripping kit',
  },
  {
    title: 'Fashion & Accessories',
    desc: 'Leather goods, watches',
    to: '/industries/fashion-accessories',
    img: 'https://m.media-amazon.com/images/I/61zcl3cdWWL._SL400_.jpg',
    alt: 'Leather phone case',
  },
  {
    title: 'Electronics & Tech',
    desc: 'Wearables, light therapy',
    to: '/industries/electronics',
    img: 'https://m.media-amazon.com/images/I/51PeAkke5cL._SL400_.jpg',
    alt: 'Light therapy glasses',
  },
  {
    title: 'Baby & Kids',
    desc: 'Baby gear, nursery',
    to: '/industries/baby-kids',
    img: 'https://m.media-amazon.com/images/I/81zjcPm5zmL._SL400_.jpg',
    alt: 'Felt diaper caddy',
  },
];

const COMPANY_ITEMS = [
  {
    title: 'About Us',
    desc: 'Learn about our global team.',
    to: '/about',
    icon: Icons.building,
  },
  {
    title: 'Careers',
    desc: 'Join bold thinkers shaping digital marketing.',
    to: '/careers',
    icon: Icons.briefcase,
  },
];

const RESOURCES_ITEMS = [
  {
    title: 'Blog',
    desc: 'Insights, stories and updates from our team.',
    to: '/resources/blog',
    icon: Icons.book,
  },
  {
    title: 'Research',
    desc: 'Original research and data studies.',
    to: '/resources/research',
    icon: Icons.search,
  },
  {
    title: 'Guides & Templates',
    desc: 'Free playbooks, templates and calculators.',
    to: '/resources/guides',
    icon: Icons.clipboard,
  },
];

/* --------------------------------------------------------------------------
   Navbar Component
   -------------------------------------------------------------------------- */
const Navbar = () => {
  const location = useLocation();
  const navRef = useRef(null);

  const [bannerVisible, setBannerVisible] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'services' | 'industries' | 'company' | 'resources' | null
  const [activeServiceTab, setActiveServiceTab] = useState('core');

  // Mobile menu state
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null); // null | 'svc' | 'com' | 'res'

  // Close dropdowns on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileSub(null);
  }, [location.pathname]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  // Close dropdowns when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileSub(null);
  };

  const isServicesActive =
    activeDropdown === 'services' || location.pathname.startsWith('/services');
  const isIndustriesActive =
    activeDropdown === 'industries' || location.pathname.startsWith('/industries');
  const isCaseStudiesActive = location.pathname.startsWith('/case-studies');
  const isTechActive = location.pathname.startsWith('/tech');
  const isPricingActive = location.pathname.startsWith('/pricing');
  const isCompanyActive =
    activeDropdown === 'company' ||
    ['/about', '/careers', '/contact'].some((p) => location.pathname.startsWith(p));
  const isResourcesActive =
    activeDropdown === 'resources' ||
    ['/resources/blog', '/resources/research', '/resources/guides', '/resources/compare'].some((p) =>
      location.pathname.startsWith(p)
    );

  const currentServiceCategory =
    SERVICES_CATEGORIES.find((cat) => cat.id === activeServiceTab) || SERVICES_CATEGORIES[0];

  return (
    <header className="odn" id="odn" ref={navRef}>
      {/* Top Announcement Banner */}
      {bannerVisible && (
        <div className="odn-banner">
          <Link className="odn-bn-a" to="/resources/guides">
            Free Amazon profit guide
            <span className="odn-bn-dot" aria-hidden="true">
              ·
            </span>
            <u>Download →</u>
          </Link>
          <button
            className="odn-bn-x"
            type="button"
            aria-label="Close banner"
            onClick={() => setBannerVisible(false)}
          >
            ×
          </button>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div className="odn-bar">
        <div className="odn-in">
          {/* Logo */}
          <Link
            className="odn-logo"
            to="/"
            aria-label="Olifant Digital home"
            onClick={closeAll}
          >
            <img
              src="/Images/Logo.svg"
              alt="Olifant Digital"
              width="113"
              height="40"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="odn-nav" aria-label="Main">
            <ul className="odn-links">
              {/* SERVICES */}
              <li className={`odn-it ${activeDropdown === 'services' ? 'open' : ''}`}>
                <button
                  type="button"
                  className={`odn-top ${isServicesActive ? 'is-active' : ''}`}
                  aria-expanded={activeDropdown === 'services'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('services')}
                >
                  <span className="odn-sw">
                    Services
                    <NavUnderline />
                  </span>
                </button>

                {activeDropdown === 'services' && (
                  <div className="odn-pan odn-mega odn3" role="region" aria-label="Services menu">
                    <div className="o3-g">
                      <ul className="o3-rail" role="tablist" aria-orientation="vertical">
                        {SERVICES_CATEGORIES.map((cat) => (
                          <li role="presentation" key={cat.id}>
                            <button
                              type="button"
                              role="tab"
                              aria-selected={activeServiceTab === cat.id}
                              className={`o3-r ${activeServiceTab === cat.id ? 'on' : ''}`}
                              onMouseEnter={() => setActiveServiceTab(cat.id)}
                              onFocus={() => setActiveServiceTab(cat.id)}
                            >
                              <span className="o3-ri">{cat.icon}</span>
                              <span>
                                <b>{cat.label}</b>
                                <small>{cat.count}</small>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>

                      <div className="o3-p on" role="tabpanel">
                        <p className="o3-h">{currentServiceCategory.heading}</p>
                        <p className="o3-pd">{currentServiceCategory.desc}</p>
                        <ul className="o3-l">
                          {currentServiceCategory.items.map((item) => (
                            <li key={item.title}>
                              <Link className="o3-it" to={item.to} onClick={closeAll}>
                                <span className="o3-ic">{item.icon}</span>
                                <span>
                                  <span className="o3-t">
                                    {item.title}
                                    {item.badge && (
                                      <span
                                        className={`odn2-b ${
                                          item.badgeType === 'free' ? 'f' : ''
                                        }`}
                                      >
                                        {item.badge}
                                      </span>
                                    )}
                                  </span>
                                  <span className="o3-d">{item.desc}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="odn2-bar">
                      <span>
                        <b>#1 on Clutch&apos;s Top Amazon Marketing &amp; Advertising Agencies list</b>{' '}
                        · Amazon Ads partner
                      </span>
                      <span className="o3-bl">
                        <Link to="/services" onClick={closeAll}>
                          See all services
                          {Icons.arrowRight}
                        </Link>
                      </span>
                    </div>
                  </div>
                )}
              </li>

              {/* INDUSTRIES */}
              <li className={`odn-it ${activeDropdown === 'industries' ? 'open' : ''}`}>
                <button
                  type="button"
                  className={`odn-top ${isIndustriesActive ? 'is-active' : ''}`}
                  aria-expanded={activeDropdown === 'industries'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('industries')}
                >
                  <span className="odn-sw">
                    Industries
                    <NavUnderline />
                  </span>
                </button>

                {activeDropdown === 'industries' && (
                  <div className="odn-pan odn-mega odn-ind" role="region" aria-label="Industries menu">
                    <div className="oi-scroll">
                      <div className="oi-g">
                        <div className="oi-in">
                          <p className="oi-e">Industries</p>
                          <p className="oi-h">Amazon playbooks by category</p>
                          <p className="oi-p">
                            Ad costs and listing rules change by category. Pick yours to see how we run it.
                          </p>
                        </div>

                        {INDUSTRIES_ITEMS.map((ind) => (
                          <Link className="oi-t" to={ind.to} key={ind.title} onClick={closeAll}>
                            <span className="oi-im">
                              <img src={ind.img} alt={ind.alt} loading="lazy" />
                            </span>
                            <span className="oi-l">
                              <b>
                                {ind.title}
                                {Icons.arrowRight}
                              </b>
                              <small>{ind.desc}</small>
                            </span>
                          </Link>
                        ))}
                      </div>

                      <div className="oi-f">
                        <Link className="oi-fc y" to="/industries/supplements" onClick={closeAll}>
                          <p className="oi-e">Supplements &amp; Health</p>
                          <b>Scale without claim takedowns</b>
                          <span>
                            Compliant listing claims, Subscribe &amp; Save and high-CPC keywords on one plan.
                          </span>
                          <i>Learn more {Icons.arrowRight}</i>
                        </Link>
                        <Link
                          className="oi-fc s"
                          to="/industries/beauty-personal-care"
                          onClick={closeAll}
                        >
                          <p className="oi-e">Beauty &amp; Personal Care</p>
                          <b>Stand out in a crowded aisle</b>
                          <span>
                            Main images, A+ and variations that turn a first order into a repeat buyer.
                          </span>
                          <i>Learn more {Icons.arrowRight}</i>
                        </Link>
                      </div>
                    </div>

                    <div className="oi-bar">
                      <span>
                        <b>Amazon Ads partner</b> · 50+ Amazon accounts managed
                      </span>
                      <Link to="/industries" onClick={closeAll}>
                        See all industries {Icons.arrowRight}
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              {/* CASE STUDIES */}
              <li className="odn-it">
                <Link
                  className={`odn-top ${isCaseStudiesActive ? 'is-active' : ''}`}
                  to="/case-studies"
                  onClick={closeAll}
                >
                  <span className="odn-sw">
                    Case Studies
                    <NavUnderline />
                  </span>
                </Link>
              </li>

              {/* OLIFANT AI */}
              <li className="odn-it">
                <Link
                  className={`odn-top ${isTechActive ? 'is-active' : ''}`}
                  to="/tech"
                  onClick={closeAll}
                >
                  <span className="odn-sw">
                    Olifant AI
                    <NavUnderline />
                  </span>
                </Link>
              </li>

              {/* PRICING */}
              <li className="odn-it">
                <Link
                  className={`odn-top ${isPricingActive ? 'is-active' : ''}`}
                  to="/pricing"
                  onClick={closeAll}
                >
                  <span className="odn-sw">
                    Pricing
                    <NavUnderline />
                  </span>
                </Link>
              </li>

              {/* COMPANY */}
              <li className={`odn-it odn-ddw ${activeDropdown === 'company' ? 'open' : ''}`}>
                <button
                  type="button"
                  className={`odn-top ${isCompanyActive ? 'is-active' : ''}`}
                  aria-expanded={activeDropdown === 'company'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('company')}
                >
                  <span className="odn-sw">
                    Company
                    <NavUnderline />
                  </span>
                </button>

                {activeDropdown === 'company' && (
                  <div className="odn-pan odn-dd" role="region" aria-label="Company menu">
                    {COMPANY_ITEMS.map((item) => (
                      <Link className="odn-card" to={item.to} key={item.title} onClick={closeAll}>
                        <span className="odn-ic">{item.icon}</span>
                        <span>
                          <b>
                            {item.title}
                            {Icons.arrowRight}
                          </b>
                          <small>{item.desc}</small>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>

              {/* RESOURCES */}
              <li className={`odn-it odn-ddw ${activeDropdown === 'resources' ? 'open' : ''}`}>
                <button
                  type="button"
                  className={`odn-top ${isResourcesActive ? 'is-active' : ''}`}
                  aria-expanded={activeDropdown === 'resources'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('resources')}
                >
                  <span className="odn-sw">
                    Resources
                    <NavUnderline />
                  </span>
                </button>

                {activeDropdown === 'resources' && (
                  <div className="odn-pan odn-dd" role="region" aria-label="Resources menu">
                    {RESOURCES_ITEMS.map((item) => (
                      <Link className="odn-card" to={item.to} key={item.title} onClick={closeAll}>
                        <span className="odn-ic">{item.icon}</span>
                        <span>
                          <b>
                            {item.title}
                            {Icons.arrowRight}
                          </b>
                          <small>{item.desc}</small>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            </ul>
          </nav>

          {/* Right CTA */}
          <Link className="odn-cta" to="/resources/free-marketing-plan" onClick={closeAll}>
            <span className="odn-sw">
              Free Marketing Plan
              <NavUnderline bold />
            </span>
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="odn-ham"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileSub(null);
              setMobileOpen(true);
            }}
          >
            {Icons.hamburger}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`odn-m om ${mobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!mobileOpen ? '' : undefined}
      >
        <div className="odn-mh">
          <Link className="odn-logo" to="/" onClick={closeAll}>
            <img src="/Images/Logo.svg" alt="Olifant Digital" width="102" height="36" />
          </Link>
          <button
            type="button"
            className="odn-ham odn-x"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            {Icons.close}
          </button>
        </div>

        <div className="om-vp">
          {!mobileSub && (
            <div className="om-root">
              <button type="button" className="om-r" onClick={() => setMobileSub('svc')}>
                Services {Icons.chevronRight}
              </button>
              <Link className="om-r" to="/industries" onClick={closeAll}>
                Industries {Icons.chevronRight}
              </Link>
              <Link className="om-r" to="/case-studies" onClick={closeAll}>
                Case Studies {Icons.chevronRight}
              </Link>
              <Link className="om-r" to="/tech" onClick={closeAll}>
                Olifant AI {Icons.chevronRight}
              </Link>
              <Link className="om-r" to="/pricing" onClick={closeAll}>
                Pricing {Icons.chevronRight}
              </Link>
              <button type="button" className="om-r" onClick={() => setMobileSub('com')}>
                Company {Icons.chevronRight}
              </button>
              <button type="button" className="om-r" onClick={() => setMobileSub('res')}>
                Resources {Icons.chevronRight}
              </button>

              <div className="om-proof">
                <span className="om-st" aria-hidden="true">
                  ★★★★★
                </span>{' '}
                Rated 5.0 on Clutch
                <br />
                <span>$100M+ in annual client revenue managed</span>
              </div>
            </div>
          )}

          {mobileSub === 'svc' && (
            <div className="om-p">
              <button type="button" className="om-back" onClick={() => setMobileSub(null)}>
                {Icons.chevronLeft} Services
              </button>
              <div className="om-pt">Services</div>
              {SERVICES_CATEGORIES.map((cat, idx) => (
                <details className="om-g" key={cat.id} open={idx === 0}>
                  <summary>
                    {cat.label}
                    <span className="om-gn">{cat.items.length}</span>
                  </summary>
                  {cat.items.map((item) => (
                    <Link className="om-l" to={item.to} key={item.title} onClick={closeAll}>
                      {item.title} {Icons.chevronRight}
                    </Link>
                  ))}
                </details>
              ))}
              <Link className="om-all" to="/services" onClick={closeAll}>
                All services {Icons.arrowRight}
              </Link>
            </div>
          )}

          {mobileSub === 'com' && (
            <div className="om-p">
              <button type="button" className="om-back" onClick={() => setMobileSub(null)}>
                {Icons.chevronLeft} Company
              </button>
              <div className="om-pt">Company</div>
              {COMPANY_ITEMS.map((item) => (
                <Link className="om-c" to={item.to} key={item.title} onClick={closeAll}>
                  <b>
                    {item.title} {Icons.chevronRight}
                  </b>
                  <small>{item.desc}</small>
                </Link>
              ))}
            </div>
          )}

          {mobileSub === 'res' && (
            <div className="om-p">
              <button type="button" className="om-back" onClick={() => setMobileSub(null)}>
                {Icons.chevronLeft} Resources
              </button>
              <div className="om-pt">Resources</div>
              {RESOURCES_ITEMS.map((item) => (
                <Link className="om-c" to={item.to} key={item.title} onClick={closeAll}>
                  <b>
                    {item.title} {Icons.chevronRight}
                  </b>
                  <small>{item.desc}</small>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="om-f">
          <Link className="om-cta" to="/resources/free-marketing-plan" onClick={closeAll}>
            Get your free marketing plan
          </Link>
          <p>Exact scope and price, after a short call.</p>
        </div>
      </div>
    </header>
  );
};

export default Navbar;