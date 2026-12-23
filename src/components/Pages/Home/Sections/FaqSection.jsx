import React, { useState } from 'react';
import './FaqSection.css';

const faqData = {
  h2: 'Questions about Olifant Digital',
  items: [
    {
      id: 'faq-1',
      q: 'What is Olifant Digital?',
      a: [
        'Olifant Digital is a full-service Amazon agency where experienced specialists grow revenue and profit for brands selling on Amazon. If performance does not improve in 60 days, we refund our management fees.',
        'We run Amazon PPC, listing optimization, Amazon SEO, DSP and full Amazon account management, and our specialists review every account daily with Olifant AI. Founded in 2018, we manage $100M+ in annual client revenue across 50+ Amazon accounts and are ranked #1 on Clutch\'s Top Amazon Marketing &amp; Advertising Agencies list.',
      ],
    },
    {
      id: 'faq-2',
      q: 'What does a full-service Amazon agency do?',
      a: [
        'We run your whole Amazon channel. That means full-service management of your entire account, on Seller Central or Vendor Central: advertising (Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP), listings and SEO, A+ Content, catalog, inventory and brand protection, with our Amazon team accountable for revenue and profit.',
      ],
    },
    {
      id: 'faq-3',
      q: 'Is Olifant Digital an Amazon PPC agency?',
      a: [
        'Yes. Amazon PPC is the core of our full-service Amazon work. PPC specialists with 7+ years of experience manage Sponsored Products, Sponsored Brands, Sponsored Display and Amazon DSP, review every account daily with Olifant AI and set bids and budgets against your profit targets. You can hire us for PPC only or for full Amazon account management.',
        'Plans start from $2,000/month. Onboarding takes one week: we audit the account, cut wasted spend and set ACoS targets from your margins. Campaigns that already work stay and get scaled, and we launch new campaigns for converting search terms you are not actively targeting yet.',
      ],
    },
    {
      id: 'faq-4',
      q: 'What is Olifant AI?',
      a: [
        'Olifant AI is Olifant Digital\'s in-house platform. Every day it checks each Amazon account we manage against the brand\'s contribution margin target and flags wasted spend, campaigns running out of budget and winners worth scaling.',
        'Our specialists review every flag and act the same day.',
      ],
    },
    {
      id: 'faq-5',
      q: 'How do you use research in my account?',
      a: [
        'We publish benchmarks and studies built from the Amazon accounts we manage, anonymized and aggregated. The same data sets the targets, bids and budgets in your account, so decisions come from what works across real accounts.',
      ],
    },
    {
      id: 'faq-6',
      q: 'How much does Olifant Digital cost?',
      a: [
        'From $2,000/month, depending on complexity and workload. You get the exact scope and monthly fee in your free marketing plan, before you sign anything.',
      ],
    },
    {
      id: 'faq-7',
      q: 'Is there a contract, and do you offer a refund?',
      a: [
        'We work month to month, with no lock-in. If performance does not improve in 60 days, we refund our management fees. Performance is measured against the goal we agree in your plan, revenue or profit.',
      ],
    },
    {
      id: 'faq-8',
      q: 'Which brands do you work with?',
      a: [
        'Brands selling on Amazon at every stage, from pre-launch to eight-figure accounts. We work in three ways: full service, where we run your Amazon account end to end; Amazon PPC management, where our specialists run your ads; and consulting, where our specialists guide your team from launch to scale.',
        'Brands selling under $20K a month start with consulting, unless they already have strong demand on their own store or social channels.',
      ],
    },
    {
      id: 'faq-9',
      q: 'Which marketplaces do you manage?',
      a: [
        'Amazon across North America, Europe and Australia.',
      ],
    },
    {
      id: 'faq-10',
      q: 'How is Olifant Digital rated?',
      a: [
        'Olifant Digital is ranked #1 on Clutch\'s Top Amazon Marketing &amp; Advertising Agencies list, rated 5.0, and is an Amazon Ads partner. We keep 98% of our clients.',
      ],
    },
  ],
};

const FaqSection = () => {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="home-faq-section">
      <div className="home-faq-container">
        <h2 className="home-h2 home-faq-title">{faqData.h2}</h2>

        <div className="home-faq-list">
          {faqData.items.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className={`home-faq-item ${isOpen ? 'is-open' : ''}`}>
                <h3 className="home-faq-heading">
                  <button
                    type="button"
                    className="home-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="home-faq-question">{item.q}</span>
                    <span className="home-faq-icon" aria-hidden="true" />
                  </button>
                </h3>

                {isOpen && (
                  <div id={`${item.id}-panel`} className="home-faq-answer-wrap">
                    {item.a.map((paragraph, index) => (
                      <p key={index} className="home-faq-answer">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
