import React from "react";
import { Link } from "react-router-dom";
import "./about.css";

/* ---------------- DATA (rendered with .map below) ---------------- */
const LOGOS = [
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg", "alt": "Wedge Guys"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20481a54c01df097280d_coatdefence.svg", "alt": "Coat Defense"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204730d1aae32ea2fd86_elite-jumps.svg", "alt": "Elite Jumps"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204ca9d1ead9c0cd79f7_matchabar.svg", "alt": "Matchabar"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef2049a0bea80de3ac87ce_hakalife-nutrition.svg", "alt": "HakaLife"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4ca6b42e12c7a90b33e1_chilemoy.svg", "alt": "Chilemoy"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20497c73e9b6f499b402_image%2010007%20(Traced).svg", "alt": "Wildride"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20485429b3a2df1eab96_cocsolis-organic.svg", "alt": "Cocosolis"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef20499691c5a2fb1d5f12_freshtrends.svg", "alt": "FreshTrends"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfcefd48cb36486d1_the-magic-scent.svg", "alt": "The Magic Scent"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a4e4cabaa97a9f303d8f709_lyfefuel.svg", "alt": "LyfeFuel"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204dfddc2a87ecb362ae_Precise%20Logo.svg", "alt": "Precise"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce52021e4c41acb3d7_fmp-logo-car-guys.png", "alt": "Car Guys"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ced9e7d5954cfd36c5_fmp-logo-alpine-hearing-protection.svg", "alt": "Alpine Hearing Protection"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb4b_fmp-logo-beauty-by-earth.svg", "alt": "Beauty by Earth"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce47995bc4e749280c_fmp-logo-dreamfarm.svg", "alt": "Dreamfarm"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb6c_fmp-logo-bullstrap.svg", "alt": "Bullstrap"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75ce00136c53c70bcb81_fmp-logo-ekster.svg", "alt": "Ekster"},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add2e7307eeb71686b8c8e7_Logo.png", "alt": "Eleva Nutrition"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e67_fmp-logo-parker-baby.svg", "alt": "Parker Baby"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cfdd38ecf53e759e7e_fmp-logo-onsen-secret.svg", "alt": "Onsen Secret"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb9055c5_fmp-logo-balanced-tiger.svg", "alt": "Balanced Tiger"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf988ad2640841142d_fmp-logo-rainbow-chalk.svg", "alt": "Rainbow Chalk"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75cf804509e5cb905618_fmp-logo-benchfoods.svg", "alt": "BenchFoods"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d052021e4c41acb4b7_fmp-logo-bare-botanics.svg", "alt": "Bare Botanics"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d02793aa7a509ba937_fmp-logo-cyclingdeal.svg", "alt": "Cyclingdeal"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d1b591d03330b98c35_fmp-logo-ultrahuman.svg", "alt": "Ultrahuman"},
  {"src": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade75d148f2f4531abbe788_fmp-logo-inito.svg", "alt": "Inito"},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg", "alt": "AYO"},
  {"src": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a46616a1fe931955050fa4f_better%20%26%20better.svg", "alt": "Better & Better"},
];

const CASES = [
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb45_6a5a0243d4d2131a7a44839f_ekster.webp", "imageAlt": "Ekster Amazon case study results", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a2aa69c175122bd59dbb96b_Vector%20(2).svg", "logoAlt": "Ekster Logo", "metric": "$688,406", "text": "Increase in yearly Amazon profit for 8-figure accessories brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769fe_6a5a0359526530197373ea15_wedgeguys.webp", "imageAlt": "Wedge Guys Amazon case study results", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5e61dff3969bd4886a99_Group%20339380.svg", "logoAlt": "Wedge Guys Logo", "metric": "$305,771", "text": "Increase in monthly Amazon revenue for golf equipment brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb2b_6a5a01ea2baa4f585989add6_chilemoy.webp", "imageAlt": "Chilemoy Amazon case study results", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/681078f4fe72bca7aa24e11d_Client-Logo.jpg", "logoAlt": "CHILEMOY Logo", "metric": "$192,814", "text": "Monthly Amazon revenue reached from a $20K start for a chamoy rim dip brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9370cd2c1e78769d8_6a5a02c0dfe83f9cb372dc85_matcha.webp", "imageAlt": "Matchabar Amazon case study results", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68107816559c6b2219d213f5_Client-Logo-1.svg", "logoAlt": "MatchaBar Logo", "metric": "$114,305", "text": "Increase in monthly Amazon revenue for premium matcha brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769e6_6a5a02f789b0c9be321dfa03_onsen.webp", "imageAlt": "Onsen Secret Amazon case study results", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f23ebff8f5888f33812968_Client-Logo-2.svg", "logoAlt": "Onsen Secret logo", "metric": "$95,934", "text": "Increase in monthly Amazon revenue for Japanese skincare brand"},
  {"href": "#", "image": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb96eae70281218eb55_6a5a0255b20d6b01afc46a29_hakallife.webp", "imageAlt": "HakaLife Amazon case study results", "logo": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f77449746a2fdd7450d870_hakalife.svg", "logoAlt": "HakaLife Logo", "metric": "$75,216", "text": "Increase in monthly Amazon revenue for natural joint health supplement brand"},
];

const FACTS = [
  {"term": "Company", "desc": "Olifant Digital (Olifant Digital LLC)"},
  {"term": "What we are", "desc": "Full-service Amazon agency"},
  {"term": "Founded", "desc": "2018"},
  {"term": "Founder and CEO", "desc": "Alex Stoykov"},
  {"term": "Headquarters", "desc": "Grand Island, New York, United States"},
  {"term": "Team", "desc": "Experienced specialists, each with 7+ years of experience"},
  {"term": "Services", "desc": "Amazon account management, Amazon PPC, Amazon DSP, Amazon SEO and listing optimization, A+ Content and Brand Store design, product launches, catalog and inventory planning"},
  {"term": "Account types", "desc": "Seller Central (3P) and Vendor Central (1P)"},
  {"term": "Marketplaces", "desc": "United States, Canada, United Kingdom, Europe and Australia"},
  {"term": "Scale", "desc": "$100M+ in annual client revenue across 50+ Amazon accounts"},
  {"term": "Technology", "desc": "Olifant AI, our in-house platform for daily Amazon account reviews"},
  {"term": "Research", "desc": "Olifant Research, a study of 66 Amazon ad accounts across 11 marketplaces (September 2026)"},
  {"term": "Pricing", "desc": "From $2,000 per month, custom for each project"},
  {"term": "Contract", "desc": "Month to month, no lock-in"},
  {"term": "Guarantee", "desc": "If performance does not improve in 60 days, we refund our management fees"},
  {"term": "Client retention", "desc": "98%"},
  {"term": "Reviews", "desc": "Rated 5.0 on Clutch"},
  {"term": "Partner status", "desc": "Amazon Ads Partner"},
  {"term": "Best fit", "desc": "Brands already selling on Amazon, and brands with proven demand on their own store launching on Amazon"},
  {"term": "Contact", "desc": "alex@olifantdigital.com, +1 332-291-6320"},
];

const TEAM = [
  {"name": "Alex Stoykov", "role": "Founder & CEO", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b180240e19babf6b2816893_team-681b628a7375f14a00805af2_1.webp", "alt": "Alex Stoykov, Founder & CEO"},
  {"name": "Michael Todorov", "role": "Director of Amazon Growth", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/681b6294ea5e698f6829d2af_2.avif", "alt": "Michael Todorov, Director of Amazon Growth"},
  {"name": "Stanimir Kirchev", "role": "Account Manager", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b18023fa6d5913b233db8af_team-681b629a2841e2e598212ca4_3.webp", "alt": "Stanimir Kirchev, Account Manager"},
  {"name": "Victoria Dimitrova", "role": "Creative Strategist", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b18024119fcf14346d8948f_team-681b62a2587e721ce67f8e7d_4.webp", "alt": "Victoria Dimitrova, Creative Strategist"},
  {"name": "Alina Sheludiak", "role": "Amazon Account Manager", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af183f49d717012e88b11d3_Alina-team.webp", "alt": "Alina Sheludiak, Amazon Account Manager"},
  {"name": "Milen Stoyanov", "role": "PPC Specialist", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b18024219fcf14346d8953a_team-681b6904422eb3dc99429e4b_2.webp", "alt": "Milen Stoyanov, PPC Specialist"},
  {"name": "Ivilin Ivanov", "role": "Amazon PPC Specialist", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b180243e7ef7a9c408c7f76_team-681b630d7637cfdded25aa76_6.webp", "alt": "Ivilin Ivanov, Amazon PPC Specialist"},
  {"name": "Daria Kolesnikova", "role": "Amazon PPC Specialist", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af183f47b859a62c5e8e251_Daria-team.webp", "alt": "Daria Kolesnikova, Amazon PPC Specialist"},
  {"name": "Cristian Sandor", "role": "Amazon A+ Content Designer", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1802446bb64213d575f36d_team-6821f9ec86a8cb87c482dc9d_Image.webp", "alt": "Cristian Sandor, Amazon A+ Content Designer"},
  {"name": "Serhii Shlyk", "role": "Lead Designer", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6821f9bfffd2bbf390f806fe_Image.avif", "alt": "Serhii Shlyk, Lead Designer"},
  {"name": "Alexander Vramentsaliev", "role": "Video Editor", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b1802467c307af81312554f_team-681b634e1877e8339251609c_9.webp", "alt": "Alexander Vramentsaliev, Video Editor"},
  {"name": "Faraz Ali", "role": "Video Editor", "img": "https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af183f49d717012e88b124c_Faraz-team.webp", "alt": "Faraz Ali, Video Editor"},
  {"name": "Vy Nguyen", "role": "Graphic Designer", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9a03c872aee95b988_6a46ab3b59a6011b69ff3c6e_VY%2520img.webp", "alt": "Vy Nguyen, Graphic Designer"},
  {"name": "Amina Aitaliyeva", "role": "Project Manager", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9a03c872aee95b98d_6a46ad21463c7b52165e9be3_Amina.webp", "alt": "Amina Aitaliyeva, Project Manager"},
  {"name": "Saida Zahidova", "role": "Digital Product Designer", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9a03c872aee95b971_6a46ad569bdc43770cd9e137_Saida.webp", "alt": "Saida Zahidova, Digital Product Designer"},
  {"name": "George Khoshtaria", "role": "Positioning and Messaging Expert", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b964_6a46ad762eb3d7f2b41e0444_George.webp", "alt": "George Khoshtaria, Positioning and Messaging Expert"},
  {"name": "Stefan Momcilovic", "role": "Conversion Rate Expert", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b961_6a46ad9b3ca8180aca105672_Stefan.webp", "alt": "Stefan Momcilovic, Conversion Rate Expert"},
  {"name": "Luka Mirnic", "role": "Webflow Brand Manager", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b95b_6a46adb9bd926dbdb4392742_Luka.webp", "alt": "Luka Mirnic, Webflow Brand Manager"},
  {"name": "Yekoko Oo", "role": "Full Stack AI Engineer", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b94b_6a46add44b91a0fede6712d7_Yekoko.webp", "alt": "Yekoko Oo, Full Stack AI Engineer"},
  {"name": "Koba Molenaar", "role": "Direct Response Copywriter", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b946_6a46adf22eb3d7f2b41e46ee_Koba.webp", "alt": "Koba Molenaar, Direct Response Copywriter"},
  {"name": "Radica Maneva", "role": "Direct Response Copywriter", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b943_6a46ae0f42d933bdc5bafbe4_Radica.webp", "alt": "Radica Maneva, Direct Response Copywriter"},
  {"name": "Leslie Ann", "role": "Amazon Brand Manager", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb91d94cabac54457aa_6a46ae3246fea6d215b67836_Leslie.webp", "alt": "Leslie Ann, Amazon Brand Manager"},
  {"name": "You can be here", "role": "See open roles", "img": "https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbba03c872aee95b9cc_681c788dc493cae9943468d1_team-elephant.png", "alt": "", "href": "/careers"},
];

const FAQ = [
  {"q": "What is Olifant Digital?", "a": "Olifant Digital is a full-service Amazon agency founded in 2018 by Alex Stoykov. Its specialists manage PPC, listings, A+ Content, catalog and inventory for brands selling on Amazon. The agency manages $100M+ in annual client revenue across 50+ Amazon accounts."},
  {"q": "What does Olifant Digital do?", "a": "Olifant Digital runs the whole Amazon account: product strategy, Amazon PPC and DSP, SEO and listing optimization, A+ Content and Brand Store design, promotions, inventory planning, catalog fixes and Seller Central cases. It works with Seller Central (3P) and Vendor Central (1P) accounts."},
  {"q": "Who is Olifant Digital a good fit for?", "a": "Brands selling on Amazon that want a dedicated team to manage the whole account, and brands with proven demand on their own store preparing to launch on Amazon. Brands under $20,000/month on Amazon start with consulting. Pre-launch brands can work with our specialists through consulting. Products with poor reviews need those issues resolved before scaling."},
  {"q": "How much does Olifant Digital cost?", "a": "Services start from $2,000 per month and are custom for each project, based on the complexity and workload required. Contracts are month to month. The scope and fee are confirmed in a free marketing plan before you sign."},
  {"q": "How does the 60-day refund on our fees work?", "a": "Performance is measured against the goal agreed in your plan, revenue or profit. If performance does not improve in 60 days, Olifant Digital refunds its management fees."},
  {"q": "Where can I read reviews of Olifant Digital?", "a": "Olifant Digital is rated 5.0 on Clutch from verified client reviews, and 98% of its clients stay with the agency. Published case studies show the numbers and the work behind each result."},
];

const OswUnderline = () => (
  <svg
    className="rs-osw-svg"
    viewBox="0 0 153 4"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M70.96 0C72.83 0 74.68 0 76.5 0C78.32 0 80.17 0 82.04 0C122.4 0 146.16 2.67 153 4C135.26 2.5 114.19 1.5 82.04 1.5C80.18 1.5 78.34 1.51 76.5 1.52C74.66 1.51 72.82 1.5 70.96 1.5C38.81 1.5 17.74 2.5 0 4C6.84 2.67 30.6 0 70.96 0Z" />
  </svg>
);

function About() {
  return (
    /* ROOT WRAPPER: .cs = theme tokens, .pz/.ab = section system + page scope */
    <div className="cs pz ab cs-about">
      {/* ===== HERO — page title + intro ===== */}
      <section className="pz-hero ab-hero">
        <div className="w c">
          <p className="ab-eyebrow">Full-Service Amazon Agency</p>
          <h1 className="ab-title">
            About
            {" "}
            <span className="hl">Olifant Digital</span>
          </h1>
          <p className="sub">
            Olifant Digital is a full-service Amazon agency founded in 2018 by Alex Stoykov. We manage $100M+ in annual client revenue across 50+ Amazon accounts. Experienced specialists grow revenue and profit for brands selling on Amazon, guided by our own research and a daily account check with Olifant AI. If performance does not improve in 60 days, we refund our management fees.
          </p>
          <div></div>
        </div>
      </section>
      {/* ===== FOUNDER LETTER — photo card + letter ===== */}
      <section className="sec pz-paper">
        <div className="zz up zz-FFD046"></div>
        <div className="w">
          <div className="ab-let">
            <div className="ph stk">
              <img alt="Alex Stoykov, Founder and CEO of Olifant Digital" src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b180240e19babf6b2816893_team-681b628a7375f14a00805af2_1.webp" />
              <b>Alex Stoykov</b>
              <span>Founder &amp; CEO</span>
              <a className="li" href="https://www.linkedin.com/in/alex-stoykov" rel="noopener" target="_blank">
                <svg aria-hidden="true" height={18} viewBox="0 0 24 24" width={18}>
                  <rect fill="#0A66C2" height={24} rx="4" width={24} />
                  <path d="M7.1 9.5H4.6V19h2.5V9.5zM5.85 5.5a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19.4 13.6c0-2.6-1.4-4.3-3.6-4.3-1.3 0-2.2.7-2.6 1.4V9.5h-2.4V19h2.5v-4.9c0-1.3.5-2.3 1.8-2.3 1.2 0 1.7.9 1.7 2.3V19h2.6v-5.4z" fill="#fff" />
                </svg>
                Connect on LinkedIn
              </a>
            </div>
            <div className="ab-paper stk">
              <h2>Dear business builder,</h2>
              <p>
                I know I am probably not the first agency founder you have talked to. Maybe not even the second.
              </p>
              <p>
                Most owners I meet have been burned before.
                {" "}
                <span className="pain">
                  A junior account manager learning on their budget. Monthly reports with missed revenue and profit goals, creative excuses and no clear plan to turn it around. Margins shrinking
                </span>
                , and the same invoice every month.
              </p>
              <p>
                I didn&apos;t build Olifant Digital to be another mediocre agency that sends invoices and stops caring once the first one is paid. I built it to be the highest performing agency our clients have ever worked with.
              </p>
              <p>
                Unlike many agency founders,
                {" "}
                <span className="mark">this is not a lifestyle business for me. This is my life.</span>
                {" "}
                My name and my reputation are on every brand we work with, so I hold our work to the highest standard there is.
              </p>
              <p>
                You should never have to chase your agency for answers or wonder if anyone is thinking about your business.
              </p>
              <p>That is why I built Olifant Digital the way I did:</p>
              <ul className="ab-pts">
                <li>
                  <span>
                    <b>Experienced specialists only.</b>
                    {" "}
                    As CEO, I spend most of my time hunting for the best people in the world to join Olifant Digital. We get hundreds of applications every month for every position, and I hand-pick the best.
                  </span>
                </li>
                <li>
                  <span>
                    <b>Profit first.</b>
                    {" "}
                    We measure success by your revenue and profit.
                  </span>
                </li>
                <li>
                  <span>
                    <b>A dedicated team for your whole Amazon account.</b>
                    {" "}
                    PPC, listings, A+ Content, catalog and inventory are run together by specialists with 7+ years of Amazon experience.
                  </span>
                </li>
                <li>
                  <span>
                    <b>No lock-in.</b>
                    {" "}
                    I have never believed in long-term contracts. Some of our clients have been with us since 2018, because we hit their revenue and profit goals.
                  </span>
                </li>
                <li>
                  <span>
                    <b>60-day refund on our fees.</b>
                    {" "}
                    I put our money on the line. If performance does not improve in 60 days, we refund our management fees.
                  </span>
                </li>
              </ul>
              <p>98% of our clients stay with us. That is the only proof I need that this works.</p>
              <p>
                If this sounds like the partner you have been looking for, I would love to show you what we can do for your brand.
              </p>
              <div className="ab-sig">Alex Stoykov</div>
              <div className="ab-sig2">Founder &amp; CEO, Olifant Digital</div>
            </div>
          </div>
        </div>
      </section>
      {/* ===== LOGOS + RESULTS — client logos and case-study cards ===== */}
      <section className="sec pz-cream ab-logos-results" style={{ padding: "4.5rem 0 5rem" }}>
        <div className="zz up zz-FFFEF9"></div>
        <div className="w c">
          <p className="heading-size-lg">Brands that grow with us</p>
          <div className="pz-logos">
            {LOGOS.map((logo) => (
              <img key={logo.alt} src={logo.src} alt={logo.alt} loading="lazy" />
            ))}
          </div>
        </div>
        <div className="ab-results-review c">
          <h2 className="heading-size-lg">Brands we&apos;ve grown on Amazon</h2>
          <div className="cases_list ab-cases-v2" role="list">
            {CASES.map((c) => (
              <div className="cases_item" role="listitem" key={c.href}>
                <Link className="cases_item-inner" to={c.href}>
                  <div className="cases_image-wrapper">
                    <img className="cases_image" src={c.image} alt={c.imageAlt} loading="lazy" />
                    <div className="cases_logo-wrapper">
                      <img className="cases_logo" src={c.logo} alt={c.logoAlt} loading="lazy" />
                    </div>
                  </div>
                  <div className="cases__content">
                    <div className="cases_content-wrapper">
                      <div className="cases_procent"><div>{c.metric}</div></div>
                      <div className="cases_procent-description"><div className="case_study-p">{c.text}</div></div>
                    </div>
                    <span className="rs-osw-wrap">
                      <span className="case_link-text">Read Case Study</span>
                      <OswUnderline />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <p className="ab-review-all">
            <Link className="oh-ul rs-osw-wrap" to="/case-studies">
              <span>See all client results →</span>
              <OswUnderline />
            </Link>
          </p>
        </div>
      </section>
      {/* ===== COMPANY FACTS — "at a glance" table ===== */}
      <section className="sec pz-cream ab-facts-review">
        <div className="w">
          <h2 className="h2 c">Olifant Digital at a glance</h2>
          <div className="ab-facts stk ab-facts-v2">
            <dl className="ab-facts-group">
              {FACTS.map((f) => (
                <div className="ab-fact" key={f.term}>
                  <dt>{f.term}</dt>
                  <dd>{f.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      {/* ===== SWITCH — why brands switch ===== */}
      <section className="sec pz-paper">
        <div className="zz up zz-FEF5DA"></div>
        <div className="w c">
          <h2 className="h2">Why brands switch to Olifant Digital</h2>
          <p className="sub">
            What owners tell us about their last agency, and what changes when they work with us.
          </p>
        </div>
        <div className="w">
          <div className="ab-sw">
            <div className="cd stk">
              <div className="was">Before</div>
              <p className="q">&quot;There was no real strategy.&quot;</p>
              <div className="now">With Olifant Digital</div>
              <p className="fx">You get a 90-day roadmap with clear targets before we change a single campaign.</p>
            </div>
            <div className="cd stk">
              <div className="was">Before</div>
              <p className="q">&quot;Juniors were running my account.&quot;</p>
              <div className="now">With Olifant Digital</div>
              <p className="fx">Experienced specialists only, each with 7+ years of Amazon experience.</p>
            </div>
            <div className="cd stk">
              <div className="was">Before</div>
              <p className="q">&quot;We kept missing our goals.&quot;</p>
              <div className="now">With Olifant Digital</div>
              <p className="fx">Goals are set in revenue and profit, and we review them with you every week.</p>
            </div>
            <div className="cd stk">
              <div className="was">Before</div>
              <p className="q">&quot;I had to chase them for answers.&quot;</p>
              <div className="now">With Olifant Digital</div>
              <p className="fx">A shared Slack channel and weekly calls.</p>
            </div>
            <div className="cd stk">
              <div className="was">Before</div>
              <p className="q">&quot;I was locked into a long contract.&quot;</p>
              <div className="now">With Olifant Digital</div>
              <p className="fx">Month to month, plus a 60-day refund on our fees.</p>
            </div>
            <div className="cd stk">
              <div className="was">Before</div>
              <p className="q">&quot;I had one agency for ads and another for listings.&quot;</p>
              <div className="now">With Olifant Digital</div>
              <p className="fx">
                A dedicated team that owns your whole Amazon account: ads, listings, content, catalog and inventory.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ===== HOW WE RUN YOUR ACCOUNT — 3 steps + links ===== */}
      <section className="sec pz-paper ab-how-review">
        <div className="w">
          <h2 className="h2 c">How we run your Amazon account</h2>
          <div className="ab-pr">
            <div className="cd stk">
              <h3>1. A plan for every product.</h3>
              <p>
                We set revenue, profit and TACoS targets for each product, based on its margin, organic rank and stock.
              </p>
            </div>
            <div className="cd stk">
              <h3>2. Daily work on the account.</h3>
              <p>
                Your specialists review the ad account every day with Olifant AI. They keep and scale what works, cut waste and launch campaigns for converting search terms not yet targeted. The same team manages your listings, A+ Content, catalog and inventory.
              </p>
            </div>
            <div className="cd stk">
              <h3>3. A weekly review against your goals.</h3>
              <p>
                Every week you see what we changed, why, and what it did to your revenue and profit.
              </p>
            </div>
          </div>
          <div className="ab-review-links">
            <Link className="oh-ul rs-osw-wrap" to="/services/amazon-account-management">
              <span>Amazon account management</span>
              <OswUnderline />
            </Link>
            <Link className="oh-ul rs-osw-wrap" to="/services/amazon-ppc-management">
              <span>Amazon PPC management</span>
              <OswUnderline />
            </Link>
            <Link className="oh-ul rs-osw-wrap" to="/tech">
              <span>Olifant AI</span>
              <OswUnderline />
            </Link>
            <Link className="oh-ul rs-osw-wrap" to="/research">
              <span>Original research</span>
              <OswUnderline />
            </Link>
          </div>
        </div>
      </section>
      {/* ===== PRINCIPLES — six values ===== */}
      <section className="sec pz-cream">
        <div className="zz up zz-FFFEF9"></div>
        <div className="w c">
          <h2 className="h2">The principles behind every decision</h2>
          <p className="sub">How we make decisions for your brand, every day.</p>
        </div>
        <div className="w">
          <div className="ab-pr">
            <div className="cd stk">
              <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1764f4fa010642968e06_1.svg" alt="" />
              <h3>Customer obsession</h3>
              <p>
                Your goals become our goals. Every decision starts with one question: will this grow your revenue and profit?
              </p>
            </div>
            <div className="cd stk">
              <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e17649bb4dbaa57e10d01_2.svg" alt="" />
              <h3>Ownership</h3>
              <p>We act in your best interest and own the results, good or bad.</p>
            </div>
            <div className="cd stk">
              <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1763efb958f6f784fb75_3.svg" alt="" />
              <h3>Exceptional communication</h3>
              <p>
                We work like your in-house team. Quick, clear and proactive, with Slack for day-to-day and regular calls to review performance and plan what comes next.
              </p>
            </div>
            <div className="cd stk">
              <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e1763d50a4c5ee5e610a0_4.svg" alt="" />
              <h3>We take hiring seriously</h3>
              <p>
                What wins is the quality of the team. We only hire experienced people, and they are the reason 98% of our clients stay with us.
              </p>
            </div>
            <div className="cd stk">
              <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e2a58a83e64cdbbe22ed6_5%20(2).svg" alt="" />
              <h3>Unmatched excellence</h3>
              <p>
                We care about the details. From strategy to execution, we do the work at a level we are proud of.
              </p>
            </div>
            <div className="cd stk">
              <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5e176366c7f01f57505a60_6.svg" alt="" />
              <h3>Independence</h3>
              <p>
                We think for ourselves. We don&apos;t copy the industry or our competitors. We test, measure and keep what works for your brand.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ===== TEAM — the experts ===== */}
      <section className="sec pz-paper">
        <div className="zz up zz-FEF5DA"></div>
        <div className="w c">
          <h2 className="h2">The experts behind your growth</h2>
          <p className="sub">
            Strategists, PPC specialists, designers, copywriters, CRO and AI engineers. Every client works with true professionals from day one.
          </p>
        </div>
        <div className="w">
          <div className="ab-tm">
            {TEAM.map((m) =>
              m.href ? (
                <Link className="p hire" to={m.href} key={m.name}>
                  <div className="im"><img src={m.img} alt={m.alt} loading="lazy" /></div>
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                </Link>
              ) : (
                <div className="p" key={m.name}>
                  <div className="im"><img src={m.img} alt={m.alt} loading="lazy" /></div>
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
      {/* ===== NOT FOR EVERYONE — qualifying list ===== */}
      <section className="sec pz-cream">
        <div className="zz up zz-FFFEF9"></div>
        <div className="w c">
          <h2 className="h2">We&apos;re not the right fit for everyone</h2>
          <p className="sub">Saying no early saves us both time. We&apos;re probably not for you if:</p>
        </div>
        <div className="w">
          <div className="ab-nf">
            <div className="row stk">
              <div className="x">✕</div>
              <div>
                <b>You want full management before you have sales.</b>
                <p>
                  If you are pre-launch or still finding product-market fit, start with consulting. We move to full management once the product sells.
                </p>
              </div>
            </div>
            <div className="row stk">
              <div className="x">✕</div>
              <div>
                <b>Your products have poor reviews.</b>
                <p>
                  Ads can&apos;t fix products customers don&apos;t love. We scale products with proven demand and happy customers.
                </p>
              </div>
            </div>
            <div className="row stk">
              <div className="x">✕</div>
              <div>
                <b>You want the cheapest option.</b>
                <p>
                  Our plans start from $2,000/month, because experienced specialists cost more than juniors.
                </p>
              </div>
            </div>
            <div className="row stk">
              <div className="x">✕</div>
              <div>
                <b>You want growth at any cost.</b>
                <p>We grow revenue while protecting your margin.</p>
              </div>
            </div>
          </div>
          <p className="ab-fit">
            If you sell on Amazon and want to grow your sales and profit,
            {" "}
            <Link to="/free-marketing-plan">get your free marketing plan →</Link>
          </p>
        </div>
      </section>
      {/* ===== CREDENTIALS — badges ===== */}
      <section className="sec pz-paper" style={{ padding: "5rem 0" }}>
        <div className="zz up zz-FEF5DA"></div>
        <div className="w c">
          <h2 className="h2">The credentials</h2>
          <p className="sub">
            Amazon Ads partner, rated 5.0 and ranked #1 on Clutch&apos;s Top Amazon Marketing &amp; Advertising Agencies list, and #1 on Influencer Marketing Hub.
          </p>
        </div>
        <div className="w">
          <div className="ab-cr">
            <a className="cr stk" href="https://advertising.amazon.com/partners/directory/details/amzn1.ads1.ma1.cyppp16t1fe16evnc2dtabdrh/Olifant-Digital-LLC?sref_=user" target="_blank" rel="nofollow noopener">
              <div className="lg">
                <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade8c7347995bc4e74dee62_cred-amazon.svg" alt="Amazon Ads Partner" style={{ height: "30px" }} />
              </div>
              <b>Amazon Ads</b>
              <span>Partner</span>
            </a>
            <a className="cr stk" href="https://clutch.co/profile/olifant-digital-full-service-amazon-agency-ppc-seo-account-management" target="_blank" rel="nofollow noopener">
              <div className="lg">
                <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a55214e4a89a2e36804bd47_clutch.svg" alt="Clutch #1 Top Amazon Agencies list, rated 5.0" style={{ height: "44px" }} />
              </div>
              <b>Clutch</b>
              <span>#1 Top Amazon Agencies list</span>
            </a>
            <a className="cr stk" href="https://influencermarketinghub.com/amazon-marketing-agencies/" target="_blank" rel="nofollow noopener">
              <div className="lg">
                <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade8c73f5506d04aca22c43_cred-imh.svg" alt="Influencer Marketing Hub #1 Amazon Agency" style={{ height: "34px" }} />
              </div>
              <b>Influencer Marketing Hub</b>
              <span>#1 Amazon Agency</span>
            </a>
          </div>
        </div>
      </section>
      {/* ===== FAQ — questions about the company ===== */}
      <section className="sec pz-paper" id="about-company-faq">
        <div className="w">
          <h2 className="h2 c">Questions about Olifant Digital</h2>
          <div className="ab-company-faq">
            {FAQ.map((f) => (
              <details className="stk" key={f.q}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* ===== CTA — dark call to action ===== */}
      <section className="pz-dark pz-cta" style={{ position: "relative" }}>
        <div className="zz up zz-FFFEF9"></div>
        <div className="w">
          <img src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6ade3cc3520e38f0507a9f68_pricing-box.webp" alt="Your free marketing plan" style={{ width: "170px", marginBottom: "-1.05rem" }} />
          <h2>Ready to see what we can do for your brand?</h2>
          <p>
            Answer 5 quick questions and get your free marketing plan in 24 hours:
            <br className="pz-br" />
            {" "}
            what is wrong, what to fix first and the results you can expect.
          </p>
          <Link className="pz-btn" to="/resources/free-marketing-plan">Get your free marketing plan</Link>
          <p style={{ fontSize: "1rem", marginTop: "1.25rem" }}>
            Want to join the team?
            {" "}
            <Link to="/careers" style={{ color: "#FFD046" }}>See open roles</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;