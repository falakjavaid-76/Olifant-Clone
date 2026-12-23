import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./case-studies.css";

const TABS = [
  { id: "amazon", label: "Amazon" },
  { id: "all", label: "All" },
];

/* quote text with <b class="op-hl"> highlighted parts */
const Quote = ({ parts }) => (
  <blockquote className="op-q">
    {"“"}
    {parts.map((p, i) => (typeof p === "string" ? p : <b className="op-hl" key={i}>{p.hl}</b>))}
    {"”"}
  </blockquote>
);

/* avatar + name + link row at the bottom of every quote card */
const Foot = ({ c }) => (
  <figcaption className="op-foot">
    <div className="op-who">
      <img className="op-av" src={c.avatar} alt={c.name} width="44" height="44" loading="lazy" />
      <div className="op-id">
        <div className="op-name">{c.name}</div>
        <div className="op-role">{c.role}</div>
      </div>
    </div>
    <Link className="op-link" to={c.href}>Read the case study<span aria-hidden="true"> →</span></Link>
  </figcaption>
);

/* ---------------- DATA (rendered with .map below) ---------------- */
const CASES = [
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb45_6a5a0243d4d2131a7a44839f_ekster.webp", "imageAlt": "Ekster Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a2aa69c175122bd59dbb96b_Vector%20(2).svg", "logoAlt": "Ekster Logo", "metric": "$688,406", "text": "Increase in yearly Amazon profit for premium smart wallet brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9370cd2c1e78769d8_6a5a02c0dfe83f9cb372dc85_matcha.webp", "imageAlt": "Matchabar Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b15be02921cd996b9a6b4c8_68107816559c6b2219d213f5_Client-Logo-1.svg", "logoAlt": "MatchaBar Logo", "metric": "$114,305", "text": "Increase in monthly Amazon revenue for premium matcha brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769fe_6a5a0359526530197373ea15_wedgeguys.webp", "imageAlt": "Wedge Guys Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b15be0596313a42d22df1d8_69ee5e61dff3969bd4886a99_Group%2520339380.svg", "logoAlt": "Wedge Guys Logo", "metric": "$305,771", "text": "Increase in monthly Amazon revenue for golf equipment brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adf08ba887ecb4d3c63ce96_6adf07df8732afcaa59a5f01_eleva-card.webp", "imageAlt": "Eleva Nutrition Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6adf08ba887ecb4d3c63ce9b_6adf07df0d49319bd6864c31_eleva-card-logo.png", "logoAlt": "Eleva Nutrition logo", "metric": "+20%", "text": "Amazon revenue growth for a supplement brand with ACoS cut from 89% to 48%"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb2b_6a5a01ea2baa4f585989add6_chilemoy.webp", "imageAlt": "Chilemoy Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b15bdfe90ade54f2a582e0f_681078f4fe72bca7aa24e11d_Client-Logo.jpeg", "logoAlt": "CHILEMOY Logo", "metric": "$192,814", "text": "Monthly Amazon revenue reached from a $20K start for a chamoy rim dip brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb41_6a5a021dc0088dcd6ab7530b_bullstrap.webp", "imageAlt": "Bullstrap Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b15bdff90ade54f2a582e1f_69ee5d5e5bbc1e4b00b79b87_image%252010140%2520(Traced).svg", "logoAlt": "Bullstrap Logo", "metric": "85%", "text": "Increase in monthly Amazon revenue in 6 months for premium leather goods brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ae1c9294c6beca3713fe520_IMG_4508-Photoroom.jpeg", "imageAlt": "Coat Defense Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add0c073338fa521369aa50_69ee5def93a9558e96f9d2be_coat-logo%25201.svg", "logoAlt": "Coat Defense logo", "metric": "11.9%", "text": "TACoS for a dog and horse care brand, down from 16.4%, with more profit from every sale"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769e6_6a5a02f789b0c9be321dfa03_onsen.webp", "imageAlt": "Onsen Secret Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b15be02921cd996b9a6b4c5_68f23ebff8f5888f33812968_Client-Logo-2.svg", "logoAlt": "Onsen Secret logo", "metric": "$95,934", "text": "Increase in monthly Amazon revenue for Japanese skincare brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769fa_6a5a0346b20d6b01afc4f7a2_beauty.webp", "imageAlt": "Beauty By Earth Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5eafa00c0711da597154_Frame.svg", "logoAlt": "Beauty by Earth Logo", "metric": "27%", "text": "Increase in monthly Amazon revenue for the #1 best seller in body self-tanners"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba6eae70281218eb87_6a5a03345c6c5640a0208e99_elitejump.webp", "imageAlt": "Elite Jumps Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5ef6a00c0711da59753a_elite-jumps.svg", "logoAlt": "Elite Jumps Logo", "metric": "124%", "text": "Increase in monthly Amazon revenue for fitness equipment brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9370cd2c1e78769d5_6a7cb3b4a417c5fee7c86269_Image.webp", "imageAlt": "Balanced Tiger Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f7748f0f021f9508ef59e6_balanced-tiger.svg", "logoAlt": "Balanced Tiger Logo", "metric": "171%", "text": "Increase in monthly Amazon revenue for vegan protein bar brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb96eae70281218eb55_6a5a0255b20d6b01afc46a29_hakallife.webp", "imageAlt": "HakaLife Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f77449746a2fdd7450d870_hakalife.svg", "logoAlt": "HakaLife Logo", "metric": "$75,216", "text": "Increase in monthly Amazon revenue for natural joint health supplement brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb96eae70281218eb52_6a5a02693060b4f90d0f4c3c_rainbowchalk.webp", "imageAlt": "Rainbow Chalk Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f7745693564063b3e2b574_rainbow-chalk-specialists.svg", "logoAlt": "Rainbow Chalk Logo", "metric": "21%", "text": "UK Amazon revenue growth in 30 days for DIY brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9370cd2c1e78769c9_6a5a027bbb0e1a4c0af90fe4_oneroot.webp", "imageAlt": "One Root Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f77467a5608fe77adb2bc2_oneroot.svg", "logoAlt": "One Root Logo", "metric": "40%", "text": "Increase in monthly Amazon revenue for a 7-figure honey brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb27_6a5a01b0955e1e613e480ed9_ayo.webp", "imageAlt": "AYO Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg", "logoAlt": "AYO Logo", "metric": "$70,198", "text": "Monthly Amazon revenue built from zero for a light therapy tech brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb1f_6a5a0186ab66d9aa4e5cfe29_better%2526better.webp", "imageAlt": "Better & Better Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a58fd8b91e1c11f48f72df3_better%20%26%20better.svg", "logoAlt": "Better & Better Logo", "metric": "$40,394", "text": "Increase in monthly Amazon revenue for premium oral care brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6b15be01921cd996b9a6b4ba_6a5a0289ab66d9aa4e5d8c64_spadetofork.webp", "imageAlt": "Spade To Fork Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f7747293564063b3e2bdb4_spade-to-fork.svg", "logoAlt": "Spade To Fork Logo", "metric": "46%", "text": "Amazon revenue growth in 44 days for organic gardening brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb22_6a5a01635c6c5640a01f5135_parker.webp", "imageAlt": "Parker Baby Amazon case study", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a58ffeb3c64818500eef6d8_Parker.svg", "logoAlt": "Parker Baby Logo", "metric": "130+", "text": "Products launched on a fully rebuilt Amazon catalog for baby gear brand"},
];

const VIDEOS = [
  {"href": "https://vimeo.com/1010185377", 
    "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp",
     "srcSet": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img-p-500.webp 500w, https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img-p-800.webp 800w, https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp 852w", "alt": "Adriano Bordoli, CEO at Balanced Tiger, video testimonial", "label": "+171% Monthly Amazon Revenue", "name": "Adriano Bordoli", "role": "CEO at Balanced Tiger"},
  {"href": "https://vimeo.com/1012316522", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img.webp", "srcSet": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img-p-500.webp 500w, https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img-p-800.webp 800w, https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img.webp 852w", "alt": "Jordan Lindstrom, CEO at Elite Jumps, video testimonial", "label": "+124% Monthly Amazon Revenue", "name": "Jordan Lindstrom", "role": "CEO at Elite Jumps"},
  {"href": "https://vimeo.com/1014287800", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img.webp", "srcSet": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img-p-500.webp 500w, https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img-p-800.webp 800w, https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img.webp 852w", "alt": "Graham Fortgang, Co-Founder at Matchabar, video testimonial", "label": "+$114,305 Monthly Amazon Revenue", "name": "Graham Fortgang", "role": "Co-Founder at MatchaBar"},
];

const FEATURED = [
  {"name": "Brian Dalton", 
   "role": "Owner at Wedge Guys", 
   "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a0daf6032eb1a477747f191_img%20(1).webp", 
   "href": "#", 
   "quote": ["Working with Olifant Digital has been a game-changer for WedgeGuys. They helped us achieve a ", {"hl": "391% increase in Amazon sales"}, " and a 17% reduction in ACOS. Their strategic approach to restructuring our ad campaigns and enhancing our product listings allowed us to reclaim our organic placements and drive profitability."], "metric": "+391%", "label": "Amazon sales, with 17% lower ACoS"
  },

  {"name": "Francisco Lobeira", 
    "role": "CEO at CHILEMOY", 
    "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a465cd89a12555b7b268810_Chilemoy%20client%20img.webp", 
    "href": "#", 
    "quote": ["Olifant Digital runs ad operations across all our brands and builds all of our listing content, from titles, bullets, and descriptions to A+, branding, and store design. Sales are up, ad spend is controlled, and our ", {"hl": "conversion rate, ROAS, and organic rankings have all improved"}, "."], "metric": "9.6x", "label": "Amazon revenue, from $20K to $192,814 a month"
  },

  {"name": "Olivier Momma", 
    "role": "Founder & Creative Director at Ekster", 
    "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e6119c46b66e1207abdb_olivier_momma_ekter_3x_132.webp", 
    "href": "#", 
    "quote": ["Olifant Digital ", {"hl": "rebuilt our Amazon channel and turned it into a real revenue and profit driver"}, ". Their team is always one step ahead, proactively monitoring performance and making smart optimizations without us having to ask or micromanage."], "metric": "$688,406", "label": "added in yearly Amazon profit"
  },


  {"name": "Vince Polentes", 
    "role": "CEO at Coat Defense", 
    "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e6111a88dda9a0b4ad73_vince_polentes_coat_defence_3x_132.webp", 
    "href": "#", 
    "quote": ["Olifant Digital has our Amazon account in great hands. Our ACoS came down month after month while we spent less, and their team catches listing, inventory and catalog issues before we have to ask."], "metric": "11.9%", "label": "TACoS, down from 16.4%"
  },
];

const REVIEWS = [
  {
    "name": "Jeff Kathrein", 
    "role": "CEO at Spade to Fork", 
    "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32d2c9d3176e0c532a41_img-4.webp", 
    "href": "#", 
    "quote": ["Olifant works extremely closely in our account and I am impressed with their support and know-how. I feel that ", {"hl": "our brand is in safe hands"}, "."], "heading": "+46% Amazon growth in 44 days"
  },

  {"name": "Claudio Conte", "role": "Co-Founder & CEO at Bullstrap", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp", "href": "#", "quote": ["Olifant Digital completely changed the way we approach growth. For the first time, ", {"hl": "our Amazon channel feels like a true extension of our brand"}, ", not just another sales channel. We're scaling with confidence, hitting consistent numbers, and still protecting margins. That's game-changing."], "heading": "Scaling while protecting margins"},
  {"name": "Jordan Lindstrom", "role": "CEO at Elite Jumps", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e610d8a6147dd0695ecf_jordan_elite_jumps__3x_132.webp", "href": "#", "quote": ["After trying dozens of different agencies and attempting to manage Amazon internally, ", {"hl": "nothing clicked until we partnered with Olifant Digital"}, ". Their strategy has driven a significant increase in sales and conversion rates. It's truly been a joy to work with them!"], "heading": "Nothing clicked until Olifant Digital"},
  {"name": "Kevin Park", "role": "CEO at OneRoot", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cfd8112d7df271806c_img-5.webp", "href": "#", "quote": ["Their deep understanding of e-commerce marketing helped us to ", {"hl": "increase our sales in Canada and expand into Japan"}, ". I highly recommend Olifant Digital to any brand looking to grow in super competitive markets."], "heading": "+40% monthly Amazon sales"},
  {"name": "Vladimir Vukicevic", "role": "CEO at Better & Better", "avatar": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4666ad3ec09e5edf23ca37_b%26b%20client%20img.webp", "href": "#", "quote": ["Working with Olifant Digital was a game changer for our Amazon channel. They deeply understood our brand and turned that into stronger visibility, better conversions, and ", {"hl": "consistent sales growth"}, "."], "heading": "Better conversions, consistent growth"},
  {"name": "Graham Fortgang", "role": "Co-Founder at MatchaBar", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e6104ae946dcb2deda16_graham_fortgang_matchabar_3x_132.webp", "href": "#", "quote": ["", {"hl": "Working with Olifant has transformed our business"}, ". They have a marketing strategy for every quarter, and it's clear what we should be working on together. We couldn't ask for better partners!"], "heading": "A strategy for every quarter"},
  {"name": "Nick Ednie", "role": "Managing Partner at Rainbow Chalk", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32d19b8c8e02f4772f34_img-7.webp", "href": "#", "quote": ["What impressed me the most were the results Olifant delivered and the way they communicate with me and my team. Their team uses Slack to keep everything clear, and ", {"hl": "the communication is super quick"}, ". They not only helped our brand grow, but also helped me understand the “why” behind the success."], "heading": "Results plus super quick communication"},
  {"name": "Andrew Casey", "role": "Co-Founder & CEO at HakaLife", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e610da84eca692212c3e_andrew_casey_hakalife__3x_132.webp", "href": "#", "quote": ["I keep seeing our sales go up every day! We can't wait to break our monthly record! ", {"hl": "Our sales are improving with a better ROI"}, ". Keep up the great work!"], "heading": "Sales go up every day"},
  {"name": "Prudence Millsap", "role": "Co-Founder at Beauty by Earth", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32d28a84f70dc3fc51f1_img-2.webp", "href": "#", "quote": ["Olifant Digital is ", {"hl": "the best agency I have ever worked with"}, "."], "heading": "+27% monthly Amazon revenue"},
  {"name": "Josue Vazquez", "role": "CEO at Eleva Nutrition", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ae5e610ef2a4383af639e5b_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutrition_132.webp", "href": "#", "quote": ["What has impressed me is their results and communication. Both have ", {"hl": "significantly exceeded my expectations"}, "."], "heading": "ACoS from 89% to 48%"},
  {"name": "Doron Santo", "role": "Founder & CEO at Onsen Secret", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf00f54dea128d1b94_img-8.webp", "href": "#", "quote": ["Systematic approach. ", {"hl": "I see them as business partners"}, " and not just an agency."], "heading": "$95,934 more monthly Amazon revenue"},
  {"name": "Adriano Bordoli", "role": "CEO at Balanced Tiger", "avatar": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b8aa_img-3.webp", "href": "#", "quote": ["Extremely effective! Excellent communication and project management on their side to ", {"hl": "implement wide spread changes over a short period of time"}, "."], "heading": "+171% Amazon revenue"},
];

const FAQ = [
  {"q": "What results does Olifant Digital get for Amazon brands?", "a": "Wedge Guys added $305,771 in monthly Amazon revenue. Ekster added $688,406 in yearly Amazon profit. CHILEMOY went from $20K to $192,814 in monthly Amazon revenue. Every result on this page links to a case study with the brand's name and numbers."},
  {"q": "How fast do results show?", "a": "It depends on where the account starts. Rainbow Chalk grew UK Amazon revenue 21% in 30 days. Spade to Fork grew Amazon revenue 46% in 44 days. Balanced Tiger grew monthly Amazon revenue 171% in 2 months."},
  {"q": "Do you work with new brands?", "a": "Yes. We built AYO to $70,198 in monthly Amazon revenue from zero, and launched 130+ products on a fully rebuilt catalog for Parker Baby."},
  {"q": "Which Amazon categories do you work with?", "a": "All Amazon categories. Our case studies include food and drink, supplements, skincare and beauty, golf and fitness, accessories, pet care and baby gear."},
  {"q": "Are these real clients?", "a": "Yes. Every case study names the brand, and the videos and quotes come from the founders and CEOs of those brands."},
];

function CaseStudies() {
  const [tab, setTab] = useState("amazon");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className="cs cs-case">
      <main className="main-wrapper">
        {/* ===== HERO — headline, CTA, credential badges ===== */}
        <section className="case_external_hero-section">
          <div className="padding-global">
            <div className="container-xl">
              <div className="case_external-wrap">
                <h1 className="case_external-h1">How we grew revenue and profit for the brands we work with</h1>
                <p className="case_external-p">
                  Every brand gets its own plan. See what we changed for each one, with real names and numbers.
                </p>
                <Link className="button" to="/resources/free-marketing-plan">
                  <div className="button_cover"></div>
                  <div className="button_text">
                    <div>Get your free marketing plan</div>
                  </div>
                </Link>
                <div className="olt-cred">
                  <a className="olt-cred-i" href="https://advertising.amazon.com/partners/directory/details/amzn1.ads1.ma1.cyppp16t1fe16evnc2dtabdrh/Olifant-Digital-LLC" target="_blank" rel="noopener noreferrer">
                    <img className="olt-cred-img" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a7c51f948da17982252542a_amz%20badge_updated%201.webp" loading="lazy" alt="Amazon Ads Partner" />
                    <div className="olt-cred-n">Amazon Ads</div>
                    <div className="olt-cred-l">Partner</div>
                  </a>
                  <a className="olt-cred-i" href="https://clutch.co/profile/olifant-digital-full-service-amazon-agency-ppc-seo-account-management" target="_blank" rel="noopener noreferrer">
                    <img className="olt-cred-img" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54cfa4d6acf999f460903a_5.webp" loading="lazy" alt="Clutch top agency 5.0 rating badge" />
                    <div className="olt-cred-n">Clutch</div>
                    <div className="olt-cred-l">#1 Amazon agency</div>
                  </a>
                  <a className="olt-cred-i" href="https://influencermarketinghub.com/amazon-marketing-agencies/" target="_blank" rel="noopener noreferrer">
                    <img className="olt-cred-img" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a54cfa55b903a2fa5027155_4.webp" loading="lazy" alt="Influencer Marketing Hub top agency badge" />
                    <div className="olt-cred-n">Influencer MH</div>
                    <div className="olt-cred-l">#1 Amazon agency</div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== RESULTS BY BRAND — tabs + case-study cards ===== */}
        <section className="section_cases is-yellow">
          <div className="olt-zz zz-FEF5DA zz-FFFEF9" aria-hidden="true"></div>
          <div className="arc-divider">
            <div className="arc-divider_shape"></div>
          </div>
          <div className="padding-global pt-arc">
            <div className="padding-section case-studies">
              <div className="container-xl results-container">
                <div className="cases">
                  <div className="section-heading">
                    <h2 className="heading-size-lg is-case-study">Results by brand</h2>
                    <p className="text-size-lg text-color-secondary is-cs">Every card links to the full case study behind the number.</p>
                  </div>
                  <div className="cases-tabs">
                    <div className="cases_tabs-menu" role="tablist">
                      {TABS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          role="tab"
                          aria-selected={tab === t.id}
                          className={"cases_tabs_menu_link is-" + t.id + (tab === t.id ? " w--current" : "")}
                          onClick={() => setTab(t.id)}
                        >
                          <div className="cases_tabs_menu_link-text">{t.label}</div>
                        </button>
                      ))}
                    </div>
                    <div className="cases_tabs-content">
                      <div className="cases_tabs_content-pane w--tab-active" role="tabpanel">
                        <div className="cases_collection">
                          <div className={"cases_list" + (showAll ? " is-open" : "")} role="list">
                            {CASES.map((c) => (
                              <div className="cases_item" role="listitem" key={tab + c.href}>
                                <div className="cases-wrap">
                                  <div className="cases_image-wrapper">
                                    <img className="cases_image" src={c.image} alt={c.imageAlt} loading="lazy" />
                                    <Link className="cases_logo-wrapper" to={c.href}>
                                      <img className="cases_logo" src={c.logo} alt={c.logoAlt} loading="lazy" />
                                    </Link>
                                  </div>
                                  <div className="cases__content">
                                    <div className="cases_content-wrapper">
                                      <div className="cases_procent"><div>{c.metric}</div></div>
                                      <div className="cases_procent-description"><div className="case_study-p">{c.text}</div></div>
                                    </div>
                                    <Link className="link" to={c.href}>
                                      <span className="case_link-text">Read Case Study</span>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        {!showAll && (
                          <div className="olt-more-wrap">
                            <button className="olt-more" type="button" onClick={() => setShowAll(true)}>
                              Show all {CASES.length} case studies
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="cases_button-wrapper"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== WHAT WE CHANGED MOST OFTEN ===== */}
        <section className="olt-wc">
          <div className="olt-wc-zz zz-FEF5DA"></div>
          <div className="olt-wc-in">
            <h2 className="olt-wc-h2">What we changed most often</h2>
            <p className="olt-wc-sub">The work behind our 18 Amazon case studies, counted from each one.</p>
            <div className="olt-wc-grid">
              <div className="olt-wc-card">
                <div className="olt-wc-num">17 of 18</div>
                <div className="olt-wc-of">Amazon case studies</div>
                <h3 className="olt-wc-h3">Amazon PPC</h3>
                <p className="olt-wc-p">Campaigns rebuilt around the keywords that convert, with wasted spend cut.</p>
                <Link className="olt-wc-link" to="/amazon-advertising/ppc">See Amazon PPC →</Link>
              </div>
              <div className="olt-wc-card">
                <div className="olt-wc-num">17 of 18</div>
                <div className="olt-wc-of">Amazon case studies</div>
                <h3 className="olt-wc-h3">Listing optimization and SEO</h3>
                <p className="olt-wc-p">Titles, bullets and backend keywords rewritten to rank and convert.</p>
                <Link className="olt-wc-link" to="/amazon-services/listing-optimization">See listing optimization →</Link>
              </div>
              <div className="olt-wc-card">
                <div className="olt-wc-num">16 of 18</div>
                <div className="olt-wc-of">Amazon case studies</div>
                <h3 className="olt-wc-h3">Catalog management</h3>
                <p className="olt-wc-p">Flat files, variations and catalog fixes handled for the brand.</p>
                <Link className="olt-wc-link" to="/amazon-services/account-management">See account management →</Link>
              </div>
              <div className="olt-wc-card">
                <div className="olt-wc-num">15 of 18</div>
                <div className="olt-wc-of">Amazon case studies</div>
                <h3 className="olt-wc-h3">A+ Content and creative</h3>
                <p className="olt-wc-p">Images, A+ Content and Brand Store built to lift conversion.</p>
                <Link className="olt-wc-link" to="/amazon-services/brand-management">See brand management →</Link>
              </div>
            </div>
            <div className="olt-wc-cta">
              <p className="olt-wc-ctap">See what we would change for your brand.</p>
              <Link className="olt-wc-btn" to="/resources/free-marketing-plan">
                <div className="button_cover"></div>
                <div className="button_text">
                  <div>Get your free marketing plan</div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* ===== VIDEO TESTIMONIALS — hear it from the founders ===== */}
        <section className="cases_external-video" id="video-testimonial">
          <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
          <div className="arc-divider">
            <div className="arc-divider_shape"></div>
          </div>
          <div className="padding-global pt-arc">
            <div className="padding-section is-video">
              <div className="container-xl">
                <div className="client-video">
                  <div className="section-heading">
                    <h2 className="heading-size-lg max-w-3xl">Hear it from the founders</h2>
                    <p className="text-size-lg text-color-secondary max-width-9-column">
                      CEOs and co-founders of brands we&apos;ve grown on Amazon, on camera, in their own words.
                    </p>
                  </div>
                  <div className="video_grid-visibility">
                    <div className="cases_external_video-grid">
                      {VIDEOS.map((v) => (
                        <a className="cases_external_video-item" href={v.href} target="_blank" rel="nofollow noopener noreferrer" key={v.href}>
                          <div className="cases_external_client-video_image">
                            <img className="image cover" src={v.img} srcSet={v.srcSet} sizes="(max-width: 479px) 92vw, (max-width: 767px) 45vw, (max-width: 991px) 46vw, 29vw" alt={v.alt} loading="lazy" />
                            <div className="client-video_play-button-wrapper"></div>
                            <div className="cases_external_client-label">
                              <div className="cases_external_client_label-text">{v.label}</div>
                            </div>
                          </div>
                          <div className="cases_external_testimonial_content-wrap">
                            <div className="cases_external_content-left">
                              <p className="cases_external_testimonial_client-name">{v.name}</p>
                              <p className="cases_external_testimonial_client_role-text">{v.role}</p>
                            </div>
                            <div className="cases_external_content-right">
                              <div className="cases_external_video-circle">
                                <img className="cases_external_video-img" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cbcfc0f8d77ac8f5fb97_Play.svg" alt="" loading="lazy" />
                              </div>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CLIENT QUOTES — proof over promises ===== */}
        <section className="testimonial_grid-section olt-tq">
          <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
          <div className="arc-divider">
            <div className="arc-divider_shape"></div>
          </div>
          <div className="padding-global bg-color-green pt-arc">
            <div className="padding-section is-testimonial">
              <div className="container-xl">
                <div className="client-video">
                  <div className="section-heading">
                    <h2 className="heading-size-lg max-w-6xl">Proof over promises</h2>
                    <p className="testimonial_grid-p">
                      Every quote below is real, and every one links to the full case study behind it.
                    </p>
                  </div>
                  <div className={"olt-proof" + (open ? " op-open" : "")} id="client-quotes">
                    <div className="op-row f">
                      {FEATURED.map((c) => (
                        <figure className="op-card op-f" key={c.name}>
                          <div className="op-metric">{c.metric}</div>
                          <div className="op-label">{c.label}</div>
                          <Quote parts={c.quote} />
                          <Foot c={c} />
                        </figure>
                      ))}
                    </div>
                    <div className="op-row g">
                      {REVIEWS.map((c) => (
                        <figure className="op-card op-g" key={c.name}>
                          <span className="op-stars" aria-label="5 out of 5 stars">★★★★★</span>
                          <div className="op-h">{c.heading}</div>
                          <Quote parts={c.quote} />
                          <Foot c={c} />
                        </figure>
                      ))}
                    </div>
                    <button className="op-more" type="button" onClick={() => setOpen(true)}>Show all client reviews</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FAQ — questions about our results ===== */}
        <section className="olt-faq-cs" id="faq">
          <div className="olt-zz zz-D0E0C9" aria-hidden="true"></div>
          <div className="arc-divider"></div>
          <div className="olt-faq-in pt-arc">
            <h2 className="heading-size-lg olt-faq-h">Questions about our results</h2>
            <div className="olt-faq-l">
              {FAQ.map((f) => (
                <details className="olt-q" key={f.q}>
                  <summary>
                    <span>{f.q}</span>
                    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                    </svg>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA — want results like these? ===== */}
        <section className="case_external_cta-section">
          <div className="olt-zz zz-FFFEF9" aria-hidden="true"></div>
          <div className="arc-divider">
            <div className="arc-divider_shape"></div>
          </div>
          <div className="padding-global pt-arc">
            <div className="container-xl">
              <div className="case_external_cta-wrapper">
                <h2 className="case_external_cta-h2">Want results like these for your brand?</h2>
                <Link className="button is-black" to="/resources/free-marketing-plan">
                  <div className="button_cover is-white"></div>
                  <div className="button_text">
                    <div>Get your free marketing plan</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CaseStudies;