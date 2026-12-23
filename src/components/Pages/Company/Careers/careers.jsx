import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './careers.css';

const STATS = [
  { value: '50+', label: 'accounts under management' },
  { value: '$100M+', label: 'annual client revenue managed' },
  { value: '98%', label: 'client retention rate' },
  { value: '7+ years', label: 'experience in every department lead' },
  { value: '2018', label: 'the year our longest client joined' },
];

const BENEFITS = [
  {
    id: 'remote',
    title: 'Work from anywhere',
    description:
      'Fully remote. Your day runs on Slack and short calls, not on a commute or office politics.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M9.5 20v-6h5v6" />
      </svg>
    ),
  },
  {
    id: 'pay',
    title: 'Pay that grows with you',
    description:
      'A salary above the market for your level, which grows with the results you deliver for your clients.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    id: 'brands',
    title: 'Brands worth your time',
    description:
      'Brands that already sell on Amazon and want to scale.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    id: 'experts',
    title: 'Learn from experts',
    description:
      'Every channel has its own department, led by a strategist with 7+ years of hands-on experience in it.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    id: 'ownership',
    title: 'Ownership, not tasks',
    description:
      "You own your clients' revenue and profit goals, and you get the freedom to decide how to hit them.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    id: 'tools',
    title: 'Tools that save you time',
    description:
      'We build our own AI tools, so you spend your time on strategy and ideas, not on spreadsheets.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="8" width="18" height="11" rx="3" />
        <path d="M12 8V4" />
        <circle cx="12" cy="3" r="1" />
        <circle cx="9" cy="13.5" r="1" />
        <circle cx="15" cy="13.5" r="1" />
      </svg>
    ),
  },
];

const TEAM_ELEPHANT_URL =
  'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbba03c872aee95b9cc_681c788dc493cae9943468d1_team-elephant.png';

const TEAM_MEMBERS = [
  {
    name: 'Alex Stoykov',
    role: 'Founder & CEO',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b996_681b628a7375f14a00805af2_1.png',
  },
  {
    name: 'Michael Todorov',
    role: 'Director of Amazon Growth',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/681b6294ea5e698f6829d2af_2.avif',
  },
  {
    name: 'Stanimir Kirchev',
    role: 'Account Manager',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b993_681b629a2841e2e598212ca4_3.png',
  },
  {
    name: 'Victoria Dimitrova',
    role: 'Creative Strategist',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b9aa_681b62a2587e721ce67f8e7d_4.png',
  },
  {
    name: 'Alina Sheludiak',
    role: 'Amazon Account Manager',
    imgUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af183f49d717012e88b11d3_Alina-team.webp',
  },
  {
    name: 'Milen Stoyanov',
    role: 'PPC Specialist',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b9bc_681b6904422eb3dc99429e4b_2.png',
  },
  {
    name: 'Ivilin Ivanov',
    role: 'Amazon PPC Specialist',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b9c0_681b630d7637cfdded25aa76_6.png',
  },
  {
    name: 'Daria Kolesnikova',
    role: 'Amazon PPC Specialist',
    imgUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af183f47b859a62c5e8e251_Daria-team.webp',
  },
  {
    name: 'Cristian Sandor',
    role: 'Amazon A+ Content Designer',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbba03c872aee95b9c8_6821f9ec86a8cb87c482dc9d_Image.png',
  },
  {
    name: 'Serhii Shlyk',
    role: 'Lead Designer',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6821f9bfffd2bbf390f806fe_Image.avif',
  },
  {
    name: 'Alexander Vramentsaliev',
    role: 'Video Editor',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbba03c872aee95b9cf_681b634e1877e8339251609c_9.png',
  },
  {
    name: 'Faraz Ali',
    role: 'Video Editor',
    imgUrl:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6af183f49d717012e88b124c_Faraz-team.webp',
  },
  {
    name: 'Vy Nguyen',
    role: 'Graphic Designer',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9a03c872aee95b988_6a46ab3b59a6011b69ff3c6e_VY%2520img.webp',
  },
  {
    name: 'Amina Aitaliyeva',
    role: 'Project Manager',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9a03c872aee95b98d_6a46ad21463c7b52165e9be3_Amina.webp',
  },
  {
    name: 'Saida Zahidova',
    role: 'Digital Product Designer',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb9a03c872aee95b971_6a46ad569bdc43770cd9e137_Saida.webp',
  },
  {
    name: 'George Khoshtaria',
    role: 'Positioning and Messaging Expert',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b964_6a46ad762eb3d7f2b41e0444_George.webp',
  },
  {
    name: 'Stefan Momcilovic',
    role: 'Conversion Rate Expert',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b961_6a46ad9b3ca8180aca105672_Stefan.webp',
  },
  {
    name: 'Luka Mirnic',
    role: 'Webflow Brand Manager',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b95b_6a46adb9bd926dbdb4392742_Luka.webp',
  },
  {
    name: 'Yekoko Oo',
    role: 'Full Stack AI Engineer',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b94b_6a46add44b91a0fede6712d7_Yekoko.webp',
  },
  {
    name: 'Koba Molenaar',
    role: 'Direct Response Copywriter',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b946_6a46adf22eb3d7f2b41e46ee_Koba.webp',
  },
  {
    name: 'Radica Maneva',
    role: 'Direct Response Copywriter',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb8a03c872aee95b943_6a46ae0f42d933bdc5bafbe4_Radica.webp',
  },
  {
    name: 'Leslie Ann',
    role: 'Amazon Brand Manager',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bb91d94cabac54457aa_6a46ae3246fea6d215b67836_Leslie.webp',
  },
];

const HIRING_STEPS = [
  {
    number: '1',
    title: 'Apply',
    description:
      'Send your CV and LinkedIn through the form on the role page. It takes about 2 minutes.',
  },
  {
    number: '2',
    title: 'Intro call',
    description:
      'A short call to get to know you, your experience and what you want next.',
  },
  {
    number: '3',
    title: 'Practical task',
    description:
      'A short task based on real work, so you can show how you think, and see the work you would do.',
  },
  {
    number: '4',
    title: 'Final talk and offer',
    description:
      'A final conversation with the team lead and Alex, our CEO, then an offer.',
  },
];

const FIT_YES = [
  'You care about numbers and like to see your work move revenue and profit.',
  'You want to own results, not wait for someone to tell you what to do next.',
  'You communicate clearly and fast, in writing and on calls.',
  'You keep learning, because ecommerce and advertising change every month.',
];

const FIT_NO = [
  'You are just starting out and need hands-on training from zero.',
  'You prefer slow processes and long approval chains.',
  "You are happy as long as tasks get done, even if the numbers don't move.",
  'You want a 9 to 5 where nobody notices the quality of your work.',
];

const FAQ_ITEMS = [
  {
    id: 'remote',
    question: 'Are all roles remote?',
    answer:
      'Yes. Every role at Olifant Digital is fully remote and full time. We work together on Slack and video calls.',
  },
  {
    id: 'pay',
    question: 'How is pay set?',
    answer:
      'Each role shows its salary range or says negotiable. Your offer depends on your experience, and your pay grows with the results you deliver.',
  },
  {
    id: 'experience',
    question: 'Do you hire people without experience?',
    answer:
      'Our clients trust us with real budgets, so we hire people who already have hands-on experience in their field.',
  },
  {
    id: 'team',
    question: 'Who will I work with?',
    answer:
      'You join a team of experts across Amazon, paid ads, creative, CRO and AI, with a department lead who has 7+ years in the channel.',
  },
  {
    id: 'open-application',
    question: "I don't see my role. Can I still apply?",
    answer:
      'Yes. We always want to meet great people. Send us your CV and a short note about what you do best.',
  },
];

const Careers = () => {
  const [openFaqs, setOpenFaqs] = useState({});

  const toggleFaq = (id) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const scrollToRoles = (e) => {
    e.preventDefault();
    const el = document.getElementById('open-roles');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="cr-page">
      {/* Section 1: Hero */}
      <section className="cr-hero">
        <div className="cr-container cr-hero-inner">
          <span className="cr-eyebrow-pill">We're hiring</span>
          <h1 className="cr-hero-title">
            Do the best work of your career
            <br />
            on brands that <span className="cr-highlight-word">matter</span>
          </h1>
          <p className="cr-hero-subtext">
            Olifant Digital is a fully remote team of Amazon experts. We grow
            brands on Amazon, with most clients in the USA and UK.
          </p>

          <a
            href="#open-roles"
            onClick={scrollToRoles}
            className="cr-slide-btn cr-slide-btn--dark"
          >
            <span>See open roles</span>
          </a>

          <div className="cr-hero-pills">
            <span className="cr-meta-pill">100% remote</span>
            <span className="cr-meta-pill">Full time</span>
            <span className="cr-meta-pill">Pay that grows with your results</span>
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #ffd046 -> #fffef9 */}
      <div className="cr-zigzag cr-zigzag--yellow-to-ivory" aria-hidden="true" />

      {/* Section 2: Open Roles */}
      <section id="open-roles" className="cr-section cr-section--ivory">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">Open roles</h2>
            <p className="cr-subtext">
              All roles are full time and remote. Pick one and apply in about 2
              minutes.
            </p>
          </div>

          <div className="cr-roles-list">
            <div className="cr-role-card">
              <div className="cr-role-info">
                <h3 className="cr-role-title">
                  Ecommerce Account Manager | Paid Media &amp; Growth
                </h3>
                <p className="cr-role-desc">
                  Olifant Digital is looking for an experienced ecommerce
                  account manager with a hands-on paid media background to take
                  ownership of the day-to-day management of our DTC client
                  accounts.
                </p>
                <div className="cr-role-tags">
                  <span className="cr-role-tag">Digital Marketing</span>
                  <span className="cr-role-tag">Remote</span>
                  <span className="cr-role-tag">Full time</span>
                  <span className="cr-role-tag">Salary: Negotiable</span>
                </div>
              </div>

              <div className="cr-role-action">
                <Link
                  to="/careers/ecommerce-account-manager"
                  className="cr-apply-btn"
                >
                  Apply <span className="cr-apply-arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #fffef9 -> #FEF5DA */}
      <div className="cr-zigzag cr-zigzag--ivory-to-cream" aria-hidden="true" />

      {/* Section 3: The Work You Will Do Here */}
      <section className="cr-section cr-section--cream">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">The work you will do here</h2>
            <p className="cr-subtext">
              Real brands, real budgets and clients who stay for years.
            </p>
          </div>

          <div className="cr-stats-grid">
            {STATS.map((stat) => (
              <div key={stat.label} className="cr-stat-card">
                <div className="cr-stat-value">{stat.value}</div>
                <p className="cr-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #FEF5DA -> #fffef9 */}
      <div className="cr-zigzag cr-zigzag--cream-to-ivory" aria-hidden="true" />

      {/* Section 4: Why People Join Olifant Digital */}
      <section className="cr-section cr-section--ivory">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">Why people join Olifant Digital</h2>
            <p className="cr-subtext">
              We are building the agency we always wanted to work at.
            </p>
          </div>

          <div className="cr-benefits-grid">
            {BENEFITS.map((benefit) => (
              <div key={benefit.id} className="cr-benefit-card">
                <div className="cr-benefit-icon">{benefit.icon}</div>
                <h3 className="cr-benefit-title">{benefit.title}</h3>
                <p className="cr-benefit-desc">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #fffef9 -> #FEF5DA */}
      <div className="cr-zigzag cr-zigzag--ivory-to-cream" aria-hidden="true" />

      {/* Section 5: The People You Will Work With */}
      <section className="cr-section cr-section--cream">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">The people you will work with</h2>
            <p className="cr-subtext">
              Strategists, PPC specialists, designers, copywriters, CRO experts
              and AI engineers.
            </p>
          </div>

          <div className="cr-team-grid">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="cr-team-card">
                <div className="cr-team-photo-box">
                  <div className="cr-team-circle-frame">
                    <img
                      src={member.imgUrl}
                      alt={`${member.name}, ${member.role}`}
                      loading="lazy"
                      className="cr-team-photo"
                    />
                  </div>
                </div>
                <h3 className="cr-team-name">{member.name}</h3>
                <p className="cr-team-role">{member.role}</p>
              </div>
            ))}

            {/* 23rd Card: "You can be here" */}
            <a
              href="#open-roles"
              onClick={scrollToRoles}
              className="cr-team-card cr-team-card--cta"
            >
              <div className="cr-team-photo-box cr-team-photo-box--yellow">
                <img
                  src={TEAM_ELEPHANT_URL}
                  alt="You can be here"
                  loading="lazy"
                  className="cr-team-elephant"
                />
              </div>
              <h3 className="cr-team-name">You can be here</h3>
              <p className="cr-team-role">See open roles</p>
            </a>
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #FEF5DA -> #fffef9 */}
      <div className="cr-zigzag cr-zigzag--cream-to-ivory" aria-hidden="true" />

      {/* Section 6: How We Hire */}
      <section className="cr-section cr-section--ivory">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">How we hire</h2>
            <p className="cr-subtext">
              Simple and fast. You hear back from us at every step.
            </p>
          </div>

          <div className="cr-hire-grid">
            {HIRING_STEPS.map((step) => (
              <div key={step.number} className="cr-hire-card">
                <span className="cr-hire-step-badge">{step.number}</span>
                <h3 className="cr-hire-title">{step.title}</h3>
                <p className="cr-hire-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #fffef9 -> #FEF5DA */}
      <div className="cr-zigzag cr-zigzag--ivory-to-cream" aria-hidden="true" />

      {/* Section 7: Is Olifant Digital Right For You? */}
      <section className="cr-section cr-section--cream">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">Is Olifant Digital right for you?</h2>
            <p className="cr-subtext">Being honest early saves us both time.</p>
          </div>

          <div className="w cr-fit">
            <div className="cd stk yes">
              <h3>You will love it here if</h3>
              <ul>
                {FIT_YES.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cd stk no">
              <h3>It is probably not for you if</h3>
              <ul>
                {FIT_NO.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #FEF5DA -> #fffef9 */}
      <div className="cr-zigzag cr-zigzag--cream-to-ivory" aria-hidden="true" />

      {/* Section 8: Questions People Ask Us */}
      <section className="cr-section cr-section--ivory">
        <div className="cr-container">
          <div className="cr-section-header">
            <h2 className="cr-heading">Questions people ask us</h2>
          </div>

          <div className="cr-faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = !!openFaqs[item.id];
              return (
                <div
                  key={item.id}
                  className={`cr-faq-card ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="cr-faq-trigger"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                  >
                    <span className="cr-faq-question">{item.question}</span>
                    <span className="cr-faq-symbol" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="cr-faq-body">
                      <p className="cr-faq-answer">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Zig-zag divider: #fffef9 -> #0f0b08 */}
      <div className="cr-zigzag cr-zigzag--ivory-to-dark" aria-hidden="true" />

      {/* Section 9: Bottom Dark CTA */}
      <section className="cr-bottom-cta">
        <div className="cr-container cr-bottom-cta-inner">
          <h2 className="cr-bottom-cta-title">Don't see your role?</h2>
          <p className="cr-bottom-cta-subtext">
            We always want to meet great people. Send your CV and a short note
            about what you do best, and we will be in touch if there is a match.
          </p>

          <Link
            to="/careers/ecommerce-account-manager"
            className="cr-slide-btn cr-slide-btn--yellow"
          >
            <span>Send your CV</span>
          </Link>

          <p className="cr-bottom-cta-note">
            Looking for an agency, not a job?{' '}
            <Link
              to="/resources/free-marketing-plan"
              className="cr-bottom-cta-link"
            >
              Get your free marketing plan
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Careers;