import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ecommerce-account-manager.css';

const ROLE_META = [
  { label: 'EMPLOYMENT TYPE', value: 'Full time' },
  { label: 'LOCATION', value: 'Remote, work from anywhere' },
  { label: 'DEPARTMENT', value: 'Digital Marketing' },
  { label: 'SALARY', value: 'Negotiable' },
];

const HERO_PILLS = [
  'Remote',
  'Full time',
  'Digital Marketing',
  'Salary: Negotiable',
];

const WHAT_YOULL_DO = [
  'Launch, manage and optimize campaigns across Meta, Google and TikTok Ads.',
  "Review spend, budget pacing, tracking and performance daily against each client's goals.",
  'Set account targets, forecasts and monthly plans together with the CEO.',
  'Work directly with our creative strategist on new concepts, testing priorities and iterations of winning ads.',
  'Connect advertising performance with what is happening in Shopify, including conversion rate, average order value, retention and margins.',
  'Identify when an account needs changes to its offer, landing pages, email flows or website, and brief the relevant specialists.',
  'Lead client calls and own day-to-day communication in Slack.',
  "Prepare clear weekly reviews: what happened, why it happened, what we're doing and what comes next.",
  'Follow through on agreed actions and flag risks early.',
];

const WHAT_WERE_LOOKING_FOR = [
  'Hands-on experience launching and optimizing ecommerce campaigns across Meta, Google and TikTok Ads.',
  'A clear understanding of CPA, ROAS and MER, and how advertising performance connects to revenue and profit.',
  'Experience managing client relationships and several accounts at once.',
  'The ability to diagnose performance changes and recommend specific actions.',
  'Experience working closely with a creative strategist or creative team.',
  'Working knowledge of Shopify, CRO and email retention.',
  'Clear, confident English, both in writing and on client calls.',
  'Ownership, good judgment and consistent follow-through.',
];

const WHAT_YOU_GET = [
  'Fully remote, work from anywhere.',
  'Direct collaboration with the CEO and a weekly strategy review.',
  'An experienced creative strategist and specialists to work alongside.',
  '20 days paid time off, plus public holidays.',
  'A salary that grows with your results.',
  'Insurance and health insurance.',
  'Room to take on more responsibility as you grow with the company.',
];

const HOW_TO_APPLY_STEPS = [
  "Your ecommerce paid media experience across Meta, Google and TikTok, including how many client accounts you've managed simultaneously.",
  'One example of an underperforming account: what you found, what you changed and what happened.',
  'Your availability, time zone and expected monthly compensation in USD.',
];

const BENEFITS = [
  {
    id: 'remote',
    title: 'Work from anywhere',
    description:
      'Fully remote. Your day runs on Slack and short calls, not on a commute or office politics.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#19130D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M10 21v-6h4v6" />
      </svg>
    ),
  },
  {
    id: 'pay',
    title: 'Pay that grows with you',
    description:
      'A salary above the market for your level, which grows with the results you deliver for your clients.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#19130D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
  {
    id: 'brands',
    title: 'Brands worth your time',
    description:
      'Established brands that already sell, on Amazon, Walmart, Target, Google, Meta, TikTok, email and their own stores.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#19130D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 8l-9-5-9 5 9 5 9-5z" />
        <path d="M3 8v8l9 5 9-5V8" />
        <path d="M12 13v8" />
      </svg>
    ),
  },
  {
    id: 'experts',
    title: 'Learn from experts',
    description:
      'Every channel has its own department, led by a strategist with 7+ years of hands-on experience in it.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#19130D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 10 12 5 2 10l10 5 10-5z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </svg>
    ),
  },
  {
    id: 'ownership',
    title: 'Ownership, not tasks',
    description:
      "You own your clients' revenue and profit goals, and you get the freedom to decide how to hit them.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#19130D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    id: 'tools',
    title: 'Tools that save you time',
    description:
      'We build our own AI tools, so you spend your time on strategy and ideas, not on spreadsheets.',
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#19130D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="8" width="16" height="12" rx="3" />
        <path d="M12 4v4" />
        <circle cx="9" cy="14" r="1" />
        <circle cx="15" cy="14" r="1" />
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
    role: 'Account Manager',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b9aa_681b62a2587e721ce67f8e7d_4.png',
  },
  {
    name: 'Milen Stoyanov',
    role: 'PPC Specialist',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b9bc_681b6904422eb3dc99429e4b_2.png',
  },
  {
    name: 'Ivilin Ivanov',
    role: 'PPC Specialist',
    imgUrl:
      'https://cdn.prod.website-files.com/67d954d376c7cb7cb2b7ae9a/6ad63bbaa03c872aee95b9c0_681b630d7637cfdded25aa76_6.png',
  },
  {
    name: 'Cristian Sando',
    role: 'Amazon A+ content Designer',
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
];

const HIRING_STEPS = [
  {
    number: '1',
    title: 'Apply',
    description:
      'Send your CV and LinkedIn through the form below. It takes about 2 minutes.',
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

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  socialProfile: '',
  portfolio: '',
  notes: '',
  resume: '',
  referralSource: '',
};

const EcommerceAccountManager = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="eam-page">
      {/* Hero (#FFD046) */}
      <section className="eam-hero">
        <div className="eam-container eam-hero-inner">
          <nav className="eam-breadcrumb" aria-label="Breadcrumb">
            <Link to="/careers">Careers</Link>
            <span>/</span>
            <span>Digital Marketing</span>
          </nav>

          <span className="eam-eyebrow-pill">We're hiring</span>

          <h1 className="eam-hero-title">
            Ecommerce Account Manager
            <br />| Paid Media &amp; Growth
          </h1>

          <p className="eam-hero-subtext">
            Olifant Digital is looking for an experienced ecommerce account
            manager who is comfortable launching, managing and optimizing
            campaigns across Meta, Google and TikTok Ads.
          </p>

          <div className="eam-hero-pills">
            {HERO_PILLS.map((pill) => (
              <span key={pill} className="eam-meta-pill">
                {pill}
              </span>
            ))}
          </div>

          <div className="eam-hero-actions">
            <a
              href="#apply-for-this-role"
              onClick={(e) => scrollToSection(e, 'apply-for-this-role')}
              className="eam-btn eam-btn--dark"
            >
              <span>Apply now</span>
            </a>
            <a
              href="#how-we-hire"
              onClick={(e) => scrollToSection(e, 'how-we-hire')}
              className="eam-btn eam-btn--outline-dark"
            >
              <span>How we hire</span>
            </a>
          </div>
        </div>
      </section>

      <div className="eam-zigzag eam-zigzag--yellow-to-ivory" aria-hidden="true" />

      {/* Main Role Details + Sticky Left Sidebar (#FFFEF9) */}
      <section className="eam-section eam-section--ivory">
        <div className="eam-container eam-spec-layout">
          <aside className="eam-sidebar" aria-label="Role summary">
            <div className="eam-sidebar-card">
              <dl className="eam-meta-list">
                {ROLE_META.map((item) => (
                  <div key={item.label} className="eam-meta-row">
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              <a
                href="#apply-for-this-role"
                onClick={(e) => scrollToSection(e, 'apply-for-this-role')}
                className="eam-btn eam-btn--yellow eam-sidebar-btn"
              >
                <span>Apply now</span>
              </a>

              <p className="eam-sidebar-note">Takes about 2 minutes</p>
            </div>
          </aside>

          <div className="eam-spec-body">
            <div className="eam-prose-block">
              <p>
                You&apos;ll own the day-to-day growth of your client accounts,
                from paid media performance and creative testing to client
                communication and making sure the right work gets done.
              </p>
              <p>
                You&apos;ll work directly with Alex Stoykov, our founder and
                CEO, who currently leads the ecommerce department. You&apos;ll
                review account performance, strategy and priorities together
                each week, then take ownership of execution throughout the week.
              </p>
              <p>
                You&apos;ll also work directly with our creative strategist to
                identify what each account needs, develop testing priorities and
                turn winning ideas into more effective ads.
              </p>
            </div>

            <div className="eam-prose-block">
              <h2 className="eam-sub-heading">What you&apos;ll do</h2>
              <ul className="eam-dot-list">
                {WHAT_YOULL_DO.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="eam-prose-block">
              <h2 className="eam-sub-heading">What we&apos;re looking for</h2>
              <ul className="eam-dot-list">
                {WHAT_WERE_LOOKING_FOR.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                You&apos;ll be hands-on with paid media and work with
                specialists on creative, email and the website. You need to
                understand how these areas work together and recognize when
                something needs a closer look.
              </p>
            </div>

            <div className="eam-prose-block">
              <h2 className="eam-sub-heading">What you get</h2>
              <ul className="eam-dot-list">
                {WHAT_YOU_GET.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="eam-prose-block">
              <h2 className="eam-sub-heading">A long-term role</h2>
              <p>
                We want someone who can build a future with us over the years
                ahead.
              </p>
              <p>
                We use AI to help with research, analysis and repetitive work.
                We are not hiring someone to train an AI replacement and then
                eliminate their role. Your judgment, client relationships and
                ability to turn insights into results are why we&apos;re hiring.
              </p>
            </div>

            <div className="eam-prose-block">
              <h2 className="eam-sub-heading">Why join us?</h2>
              <p>The stars don&apos;t align this often.</p>
              <p>
                A fully remote role. Direct access to the founder and CEO.
                Established brands to work on. A creative strategist to build
                and test ideas with. Experienced specialists around you, and
                room to make decisions and see their impact.
              </p>
              <p>
                If you enjoy being close to the numbers, working with clients
                and turning good ideas into measurable growth, there&apos;s a
                lot here for you to build on.
              </p>
              <p>
                We&apos;re looking for someone who wants to become an important
                part of the company for years to come. If that sounds like the
                next step you&apos;ve been looking for, we&apos;d love to meet
                you.
              </p>
            </div>

            <div className="eam-prose-block">
              <h2 className="eam-sub-heading">How to apply</h2>
              <p>Please include:</p>
              <ol className="eam-numbered-list">
                {HOW_TO_APPLY_STEPS.map((item, idx) => (
                  <li key={item}>
                    <span className="eam-step-num">{idx + 1}.</span>
                    <span className="eam-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <p>
                Shortlisted candidates will be invited to complete a paid
                practical exercise using anonymized account information.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="eam-zigzag eam-zigzag--ivory-to-cream" aria-hidden="true" />

      {/* 1. Why people join Olifant (#FEF5DA) */}
      <section className="eam-section eam-section--cream">
        <div className="eam-container">
          <header className="eam-section-header">
            <h2 className="eam-section-heading">Why people join Olifant</h2>
            <p className="eam-section-subtext">
              We are building the agency we always wanted to work at.
            </p>
          </header>

          <div className="cr-why">
            {BENEFITS.map((benefit) => (
              <article key={benefit.id} className="cd stk eam-benefit-card">
                <div className="ic">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="eam-zigzag eam-zigzag--cream-to-ivory" aria-hidden="true" />

      {/* 2. The people you will work with (#FFFEF9) */}
      <section className="eam-section eam-section--ivory">
        <div className="eam-container">
          <header className="eam-section-header">
            <h2 className="eam-section-heading">
              The people you will work with
            </h2>
            <p className="eam-section-subtext">
              Strategists, PPC specialists, designers, copywriters, CRO experts
              and AI engineers.
            </p>
          </header>

          <div className="w">
            <div className="ab-tm eam-team-grid">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.name} className="p eam-team-card">
                  <div className="im eam-team-photo-box">
                    <div className="eam-team-circle-frame">
                      <img
                        src={member.imgUrl}
                        alt={`${member.name}, ${member.role}`}
                        loading="lazy"
                        className="eam-team-photo"
                      />
                    </div>
                  </div>
                  <b>{member.name}</b>
                  <span>{member.role}</span>
                </div>
              ))}

              <a
                className="p hire eam-team-card eam-team-card--cta"
                href="#apply-for-this-role"
                onClick={(e) => scrollToSection(e, 'apply-for-this-role')}
                style={{ textDecoration: 'none' }}
              >
                <div className="im eam-team-photo-box eam-team-photo-box--yellow">
                  <img
                    src={TEAM_ELEPHANT_URL}
                    alt="You can be here"
                    loading="lazy"
                    className="eam-team-elephant"
                  />
                </div>
                <b>You can be here</b>
                <span>See open roles</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="eam-zigzag eam-zigzag--ivory-to-cream" aria-hidden="true" />

      {/* 3. How we hire (#FEF5DA) */}
      <section id="how-we-hire" className="eam-section eam-section--cream">
        <div className="eam-container">
          <header className="eam-section-header">
            <h2 className="eam-section-heading">How we hire</h2>
            <p className="eam-section-subtext">
              Simple and fast. You hear back from us at every step.
            </p>
          </header>

          <div className="eam-hire-grid">
            {HIRING_STEPS.map((step) => (
              <article key={step.number} className="eam-hire-card">
                <span className="eam-hire-badge">{step.number}</span>
                <h3 className="eam-card-title">{step.title}</h3>
                <p className="eam-card-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="eam-zigzag eam-zigzag--cream-to-ivory" aria-hidden="true" />

      {/* 4. Is Olifant right for you? (#FFFEF9) — same tick/cross logic as careers.jsx */}
      <section className="eam-section eam-section--ivory">
        <div className="eam-container">
          <header className="eam-section-header">
            <h2 className="eam-section-heading">Is Olifant right for you?</h2>
            <p className="eam-section-subtext">
              Being honest early saves us both time.
            </p>
          </header>

          <div className="w eam-fit">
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

      <div className="eam-zigzag eam-zigzag--ivory-to-cream" aria-hidden="true" />

      {/* 5. Apply for this role (#FEF5DA) */}
      <section id="apply-for-this-role" className="eam-section eam-section--cream">
        <div className="eam-container">
          <header className="eam-section-header">
            <h2 className="eam-section-heading">Apply for this role</h2>
            <p className="eam-section-subtext">
              Ecommerce Account Manager | Paid Media &amp; Growth. Remote, full
              time.
            </p>
          </header>

          <div className="eam-form-card">
            {submitted ? (
              <div className="eam-form-success">
                <h3>Application received</h3>
                <p>
                  Thank you for applying for the Ecommerce Account Manager | Paid
                  Media &amp; Growth role. We reply to every application.
                </p>
                <button
                  type="button"
                  className="eam-btn eam-btn--yellow"
                  onClick={() => {
                    setFormData(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                >
                  <span>Submit another response</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="eam-form">
                <div className="eam-form-row-2">
                  <div className="eam-field">
                    <label htmlFor="eam-full-name">
                      Full name <span className="eam-req">*</span>
                    </label>
                    <input
                      id="eam-full-name"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="eam-field">
                    <label htmlFor="eam-email">
                      Email <span className="eam-req">*</span>
                    </label>
                    <input
                      id="eam-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="eam-form-row-2">
                  <div className="eam-field">
                    <label htmlFor="eam-phone">Phone number</label>
                    <input
                      id="eam-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 555 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="eam-field">
                    <label htmlFor="eam-social">
                      LinkedIn or social profile <span className="eam-req">*</span>
                    </label>
                    <span className="eam-field-hint">
                      LinkedIn preferred. Instagram and Facebook also work.
                    </span>
                    <input
                      id="eam-social"
                      name="socialProfile"
                      type="url"
                      required
                      placeholder="https://linkedin.com/in/..."
                      value={formData.socialProfile}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="eam-field">
                  <label htmlFor="eam-portfolio">Portfolio or website</label>
                  <input
                    id="eam-portfolio"
                    name="portfolio"
                    type="url"
                    placeholder="https://"
                    value={formData.portfolio}
                    onChange={handleChange}
                  />
                </div>

                <div className="eam-field">
                  <label htmlFor="eam-notes">
                    Anything else you want to share?
                  </label>
                  <span className="eam-field-hint">
                    A short cover letter, results you are proud of, or a link to
                    your work.
                  </span>
                  <textarea
                    id="eam-notes"
                    name="notes"
                    rows={5}
                    placeholder="Type here..."
                    value={formData.notes}
                    onChange={handleChange}
                  />
                </div>

                <div className="eam-field">
                  <label htmlFor="eam-resume">
                    Resume <span className="eam-req">*</span>
                  </label>
                  <input
                    id="eam-resume"
                    name="resume"
                    type="url"
                    required
                    placeholder="https://drive.google.com/..."
                    value={formData.resume}
                    onChange={handleChange}
                  />
                  <span className="eam-field-hint eam-field-hint--bottom">
                    Paste a link to your resume (Google Drive, Dropbox or a PDF
                    link). Please make sure anyone with the link can view it.
                  </span>
                </div>

                <div className="eam-field">
                  <label htmlFor="eam-referral">
                    How did you hear about this role?{' '}
                    <span className="eam-req">*</span>
                  </label>
                  <input
                    id="eam-referral"
                    name="referralSource"
                    type="text"
                    required
                    placeholder="LinkedIn, a friend, Google..."
                    value={formData.referralSource}
                    onChange={handleChange}
                  />
                </div>

                <div className="eam-form-footer">
                  <button type="submit" className="eam-btn eam-btn--yellow">
                    <span>Submit application</span>
                  </button>
                  <span className="eam-reply-note">
                    We reply to every application.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EcommerceAccountManager;