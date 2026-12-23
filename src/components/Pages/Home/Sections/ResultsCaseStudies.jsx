import React from 'react';
import SmartLink from './SmartLink';
import { OswText } from './OswLink';
import { ArrowIcon } from './icons';
import './ResultsCaseStudies.css';

const casesData = {
  label: 'Case studies',
  h: 'Brands we\'ve grown on Amazon',
  p: 'See what we changed in each account and how much sales and profit it added.',
  all: '/case-studies',
  items: [
    {
      id: 'ekster',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb45_6a5a0243d4d2131a7a44839f_ekster.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a2aa69c175122bd59dbb96b_Vector%20(2).svg',
      logoAlt: 'Ekster Logo',
      href: '#',
      stat: '$688,406',
      desc: 'Increase in yearly Amazon profit for a premium smart wallet brand',
    },
    {
      id: 'wedge-guys',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769fe_6a5a0359526530197373ea15_wedgeguys.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5e61dff3969bd4886a99_Group%20339380.svg',
      logoAlt: 'Wedge Guys Logo',
      href: '#',
      stat: '$305,771',
      desc: 'Increase in monthly Amazon revenue for a golf equipment brand',
    },
    {
      id: 'chilemoy',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb2b_6a5a01ea2baa4f585989add6_chilemoy.webp',
      logo: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba2762989d89c7a46ae9_Client-Logo-178w.webp',
      logoAlt: 'CHILEMOY Logo',
      href: '#',
      stat: '$192,814',
      desc: 'Monthly Amazon revenue reached from a $20K start for a chamoy rim dip brand',
    },
    {
      id: 'matchabar',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9370cd2c1e78769d8_6a5a02c0dfe83f9cb372dc85_matcha.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68107816559c6b2219d213f5_Client-Logo-1.svg',
      logoAlt: 'MatchaBar Logo',
      href: '#',
      stat: '$114,305',
      desc: 'Increase in monthly Amazon revenue for a premium matcha brand',
    },
    {
      id: 'onsen-secret',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba370cd2c1e78769e6_6a5a02f789b0c9be321dfa03_onsen.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f23ebff8f5888f33812968_Client-Logo-2.svg',
      logoAlt: 'Onsen Secret logo',
      href: '#',
      stat: '$95,934',
      desc: 'Increase in monthly Amazon revenue for a skincare brand inspired by Japanese hot springs',
    },
    {
      id: 'hakalife',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb96eae70281218eb55_6a5a0255b20d6b01afc46a29_hakallife.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/68f77449746a2fdd7450d870_hakalife.svg',
      logoAlt: 'HakaLife Logo',
      href: '#',
      stat: '$75,216',
      desc: 'Increase in monthly Amazon revenue for a natural joint health supplement brand',
    },
    {
      id: 'ayo',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb86eae70281218eb27_6a5a01b0955e1e613e480ed9_ayo.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg',
      logoAlt: 'AYO Logo',
      href: '#',
      stat: '$70,198',
      desc: 'Monthly Amazon revenue built from zero for a light therapy tech brand',
    },
    {
      id: 'elite-jumps',
      bg: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bba6eae70281218eb87_6a5a03345c6c5640a0208e99_elitejump.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5ef6a00c0711da59753a_elite-jumps.svg',
      logoAlt: 'Elite Jumps Logo',
      href: '#',
      stat: '124%',
      desc: 'Increase in monthly Amazon revenue for a fitness equipment brand',
    },
    {
      id: 'coat-defense-amazon',
      bg: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba2cdf08aef5bb5ade52_IMG_4508-Photoroom-854w.webp',
      logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6add0c073338fa521369aa50_69ee5def93a9558e96f9d2be_coat-logo%25201.svg',
      logoAlt: 'Coat Defense Logo',
      href: '#',
      stat: '11.9%',
      desc: 'TACoS for a dog and horse care brand, down from 16.4%',
    },
  ],
};

const ResultsCaseStudies = () => {
  return (
    <section className="results-showcase-section">
      <div className="cs-zz-top is-ivory" aria-hidden="true" />

      <div className="results-showcase-container">
        {/* Heading */}
        <div className="results-showcase-header">
          <span className="home-eyebrow">{casesData.label}</span>
          <h2 className="home-h2">{casesData.h}</h2>
          <p className="home-lead">{casesData.p}</p>
        </div>

        {/* 3-column cards - each whole card is one link */}
        <div className="results-cards-grid">
          {casesData.items.map((card) => (
            <SmartLink key={card.id} to={card.href} className="results-card rs-osw-host">
              <span className="results-card-media">
                <img src={card.bg} alt="" aria-hidden="true" className="results-card-bg-img" loading="lazy" />
                <span className="results-card-logo-box">
                  <img src={card.logo} alt={card.logoAlt} className="results-card-logo-img" loading="lazy" />
                </span>
              </span>

              <span className="results-card-body">
                <span className="results-card-stat">{card.stat}</span>
                <span className="results-card-desc">{card.desc}</span>
                <OswText className="results-card-link">Read case study</OswText>
              </span>
            </SmartLink>
          ))}
        </div>

        {/* Bottom button */}
        <div className="results-showcase-footer">
          <SmartLink to={casesData.all} className="results-all-btn">
            See all case studies
            <ArrowIcon size={18} />
          </SmartLink>
        </div>
      </div>
    </section>
  );
};

export default ResultsCaseStudies;
