import React from 'react';
import SmartLink from './SmartLink';
import OswLink from './OswLink';
import { TrendUpIcon, TrendDownIcon } from './icons';
import './CaseStudiesGrid.css';

const caseStudies = [
  {
    id: 'coat-defense-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/69ee5def93a9558e96f9d2be_coat-logo%201.svg',
    alt: 'Coat Defense logo',
    pill: '11.9% TACoS',
    trend: 'down',
    lines: ['Amazon TACoS,', 'Down from 16.4%'],
  },
  {
    id: 'wedge-guys-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204de5e2c8a21380af89_wedgeguys.svg',
    alt: 'Wedge Guys logo',
    pill: '$305,771',
    trend: 'up',
    lines: ['Increase in Monthly', 'Amazon Revenue'],
  },
  {
    id: 'chilemoy-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba23f865f5b0e56d90a6_chilemoy_390-166w.webp',
    alt: 'CHILEMOY logo',
    pill: '$192,814',
    trend: 'up',
    lines: ['Monthly Amazon Revenue,', 'from a $20K Start'],
  },
  {
    id: 'matchabar-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204ca9d1ead9c0cd79f7_matchabar.svg',
    alt: 'MatchaBar logo',
    pill: '$114,305',
    trend: 'up',
    lines: ['Increase in Monthly', 'Amazon Revenue'],
  },
  {
    id: 'onsen-secret-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/69ef204c5330a288793dbe96_image%2010141%20(Traced).svg',
    alt: 'Onsen Secret logo',
    pill: '$95,934',
    trend: 'up',
    lines: ['Increase in Monthly', 'Amazon Revenue'],
  },
  {
    id: 'hakalife-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a462ee93fb8a3fc1fe28708_hakalife%20logo.svg',
    alt: 'HakaLife logo',
    pill: '$75,216',
    trend: 'up',
    lines: ['Increase in Monthly', 'Amazon Revenue'],
  },
  {
    id: 'bullstrap-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a43d9d118181615bcee9bda_bullstrap-logo.svg',
    alt: 'Bullstrap logo',
    pill: '85%',
    trend: 'up',
    lines: ['Increase in Monthly', 'Amazon Revenue'],
  },
  {
    id: 'ekster-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a42b000882641ff8c186741_Vector%20(1).svg',
    alt: 'Ekster logo',
    pill: '$688,406',
    trend: 'up',
    lines: ['Increase in Yearly', 'Amazon Profit'],
  },
  {
    id: 'elite-jumps-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a44f5b41598210c907281e7_Elitejumps%20logo.svg',
    alt: 'Elite Jumps logo',
    pill: '124%',
    trend: 'up',
    lines: ['Increase in Amazon', 'Revenue in 3 Months'],
  },
  {
    id: 'ayo-logo',
    href: '#',
    logo: 'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6a4635d23fb8a3fc1fe7c488_ayo.svg',
    alt: 'AYO logo',
    pill: '$70,198',
    trend: 'up',
    lines: ['Monthly Amazon Revenue,', 'Built from Zero'],
  },
];

const allCaseStudiesHref = '/case-studies';

const CaseStudiesGrid = () => {
  return (
    <section className="home-results-section">
      <div className="home-results-container">
        <div className="home-results-grid">
          {caseStudies.map((item) => (
            <SmartLink key={item.id} to={item.href} className="home-result-card">
              <span className="home-result-logo-wrap">
                <img src={item.logo} alt={item.alt} className="home-result-logo" loading="lazy" />
              </span>

              <span className="home-result-pill">
                {item.pill}
                {item.trend === 'down' ? <TrendDownIcon /> : <TrendUpIcon />}
              </span>

              <span className="home-result-label">
                {item.lines.map((line, i) => (
                  <React.Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </span>
            </SmartLink>
          ))}
        </div>

        <div className="home-results-footer">
          <OswLink to={allCaseStudiesHref} className="home-results-all-link">
            See all case studies
          </OswLink>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
