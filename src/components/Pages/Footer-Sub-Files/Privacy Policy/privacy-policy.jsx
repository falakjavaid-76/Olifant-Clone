import React from 'react';
import './privacy-policy.css';

const PrivacyPolicy = () => {
  return (
    <section className="privacy-page-section">
      <div className="privacy-page-container">
        {/* Header */}
        <header className="privacy-header">
          <h1 className="privacy-title">Privacy policy</h1>
          <p className="privacy-meta">Olifant Digital LLC — Last Updated: June 8, 2026</p>
        </header>

        {/* 1. Introduction */}
        <section className="privacy-block">
          <h2 className="privacy-heading">1. Introduction</h2>
          <p className="privacy-p">
            Olifant Digital (&ldquo;Olifant Digital&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
            &ldquo;our&rdquo;) respects your privacy and is committed to protecting your personal
            data. This Privacy Policy explains how we collect, use, store, and protect your
            information when you visit our website https://olifantdigital.com or engage with our
            services.
          </p>
          <p className="privacy-p">
            Olifant Digital operates as a global digital marketing agency, serving clients worldwide
            through legal entities and offices in the United States and Europe.
          </p>
        </section>

        {/* 2. Who We Are & Data Controllers */}
        <section className="privacy-block">
          <h2 className="privacy-heading">2. Who We Are &amp; Data Controllers</h2>
          <p className="privacy-p">
            Olifant Digital provides services through multiple international offices and operating
            entities. Depending on your location, the relevant data controller is:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>For users in the United States:</strong> Olifant Digital LLC, a limited
              liability company registered in the State of New York (EIN: 61-2342574).
            </li>
            <li>
              <strong>For users in the European Economic Area and United Kingdom:</strong> Olifant
              Digital EOOD, a limited liability company registered in Bulgaria, EU.
            </li>
          </ul>

          <div className="privacy-entity-block">
            <h3 className="privacy-subheading">United States — Olifant Digital LLC</h3>
            <p className="privacy-p">EIN: 61-2342574 | Registered in New York, USA</p>
            <p className="privacy-p">
              1795 Baseline Rd
              <br />
              Grand Island, New York 14072
              <br />
              United States
              <br />
              Phone: +1 332-291-6320
            </p>
            <p className="privacy-p">
              Santa Monica, California
              <br />
              3110 Main St, Building C
              <br />
              Santa Monica, CA 90405
              <br />
              United States
              <br />
              Phone: +1 213-715-0665
            </p>
          </div>

          <div className="privacy-entity-block">
            <h3 className="privacy-subheading">Europe — Olifant Digital EOOD</h3>
            <p className="privacy-p">Registered in Bulgaria, EU</p>
            <p className="privacy-p">
              Sofia
              <br />
              51 Cherni Vruh Blvd
              <br />
              1407 Sofia, Bulgaria
              <br />
              Phone: +359 800 210 0304
            </p>
          </div>

          <div className="privacy-entity-block">
            <h3 className="privacy-subheading">United Kingdom Office</h3>
            <p className="privacy-p">
              13 Hawley Crescent
              <br />
              London NW1 8NP
              <br />
              United Kingdom
              <br />
              Phone: +44 7360 268750
            </p>
          </div>

          <div className="privacy-entity-block">
            <h3 className="privacy-subheading">Germany Office</h3>
            <p className="privacy-p">
              Stresemannstraße 123
              <br />
              10963 Berlin
              <br />
              Germany
            </p>
            <p className="privacy-p">
              For all privacy-related inquiries, including data subject requests, please contact us at:{' '}
              <a href="mailto:support@olifantdigital.com" className="privacy-link">
                support@olifantdigital.com
              </a>
            </p>
          </div>
        </section>

        {/* 3. Information We Collect */}
        <section className="privacy-block">
          <h2 className="privacy-heading">3. Information We Collect</h2>
          <p className="privacy-p">
            We may collect and process the following categories of personal data:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>Contact information</strong> — name, email address, phone number
            </li>
            <li>
              <strong>Business information</strong> — company name, role, and website
            </li>
            <li>
              <strong>Usage data</strong> — IP address, browser type, device information, pages
              visited, time spent on pages
            </li>
            <li>
              <strong>Marketing and communication preferences</strong> — opt-in status, campaign
              interactions
            </li>
            <li>
              <strong>Client account data</strong> — information provided during onboarding, contracts,
              and service delivery
            </li>
            <li>
              <strong>Payment information</strong> — billing details processed securely through our
              payment providers (we do not store card data directly)
            </li>
          </ul>
        </section>

        {/* 4. How We Use Your Information */}
        <section className="privacy-block">
          <h2 className="privacy-heading">4. How We Use Your Information</h2>
          <p className="privacy-p">We use your information to:</p>
          <ul className="privacy-list">
            <li>Provide, deliver, and manage our services</li>
            <li>Communicate with you regarding inquiries, proposals, or active agreements</li>
            <li>Improve our website, services, and internal processes</li>
            <li>
              Send marketing communications (where legally permitted and with appropriate consent)
            </li>
            <li>
              Run and optimize paid advertising campaigns on platforms including Google, Meta,
              TikTok, and Amazon
            </li>
            <li>Comply with legal, tax, and regulatory obligations</li>
            <li>Protect against fraud, misuse, or unauthorized access</li>
          </ul>
        </section>

        {/* 5. Legal Basis for Processing (GDPR) */}
        <section className="privacy-block">
          <h2 className="privacy-heading">5. Legal Basis for Processing (GDPR)</h2>
          <p className="privacy-p">
            For users located in the European Economic Area and the United Kingdom, we process
            personal data on the following legal bases:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>Performance of a contract</strong> — to deliver services you have engaged us
              for
            </li>
            <li>
              <strong>Legitimate business interests</strong> — to operate, improve, and promote our
              business, where those interests are not overridden by your rights
            </li>
            <li>
              <strong>Your consent</strong> — for marketing communications and non-essential cookies,
              which you may withdraw at any time
            </li>
            <li>
              <strong>Compliance with legal obligations</strong> — where required by applicable law
            </li>
          </ul>
        </section>

        {/* 6. Third-Party Tools & Data Processors */}
        <section className="privacy-block">
          <h2 className="privacy-heading">6. Third-Party Tools &amp; Data Processors</h2>
          <p className="privacy-p">
            We use trusted third-party platforms and service providers in the course of operating our
            business and delivering services. These may include:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>Advertising platforms</strong> — Google Ads, Meta Ads Manager, TikTok Ads,
              Amazon Advertising
            </li>
            <li>
              <strong>Analytics</strong> — Google Analytics 4, Google Tag Manager
            </li>
            <li>
              <strong>CRM &amp; communication</strong> — HubSpot, Slack, email service providers
            </li>
            <li>
              <strong>Payment processing</strong> — Stripe (ACH, credit card, SEPA)
            </li>
            <li>
              <strong>Project management &amp; operations</strong> — Asana, Google Workspace
            </li>
            <li>
              <strong>Website hosting</strong> — Webflow
            </li>
          </ul>
          <p className="privacy-p">
            All third-party processors are required to handle your data securely and in accordance
            with applicable data protection laws. We do not sell your personal data to third
            parties.
          </p>
        </section>

        {/* 7. International Data Transfers */}
        <section className="privacy-block">
          <h2 className="privacy-heading">7. International Data Transfers</h2>
          <p className="privacy-p">
            As a global company, your personal data may be transferred to and processed in countries
            outside your country of residence, including the United States and the European Union.
            Where such transfers occur, we implement appropriate safeguards including Standard
            Contractual Clauses (SCCs) approved by the European Commission, to ensure your data
            remains protected in accordance with applicable law.
          </p>
        </section>

        {/* 8. Data Retention */}
        <section className="privacy-block">
          <h2 className="privacy-heading">8. Data Retention</h2>
          <p className="privacy-p">
            We retain personal data only for as long as necessary to fulfill the purposes outlined in
            this Privacy Policy, including our legal and contractual obligations or as required by
            applicable law. Client data is typically retained for a minimum of 5 years following the
            end of an engagement for accounting and legal purposes. You may request deletion of your
            data at any time, subject to applicable legal retention requirements.
          </p>
        </section>

        {/* 9. Your Rights */}
        <section className="privacy-block">
          <h2 className="privacy-heading">9. Your Rights</h2>
          <p className="privacy-p">
            Depending on your location, you may have the following rights regarding your personal
            data:
          </p>

          <h3 className="privacy-subheading">For EEA and UK Users (GDPR / UK GDPR)</h3>
          <ul className="privacy-list">
            <li>Right to access your personal data</li>
            <li>Right to rectification of inaccurate data</li>
            <li>Right to erasure (&ldquo;right to be forgotten&rdquo;)</li>
            <li>Right to restriction of processing</li>
            <li>Right to data portability</li>
            <li>Right to object to processing based on legitimate interests</li>
            <li>Right to withdraw consent at any time</li>
            <li>Right to lodge a complaint with your local data protection authority</li>
          </ul>

          <h3 className="privacy-subheading">For California Users (CCPA / CPRA)</h3>
          <ul className="privacy-list">
            <li>Right to know what personal data we collect, use, and disclose</li>
            <li>Right to delete your personal data</li>
            <li>Right to opt out of the sale or sharing of personal data (we do not sell personal data)</li>
            <li>Right to correct inaccurate personal data</li>
            <li>Right to non-discrimination for exercising your privacy rights</li>
          </ul>

          <p className="privacy-p">
            To exercise any of these rights, please contact us at{' '}
            <a href="mailto:support@olifantdigital.com" className="privacy-link">
              support@olifantdigital.com
            </a>
            . We will respond within 30 days (or within the timeframe required by applicable law).
          </p>
        </section>

        {/* 10. Data Security */}
        <section className="privacy-block">
          <h2 className="privacy-heading">10. Data Security</h2>
          <p className="privacy-p">
            We implement appropriate technical and organizational measures to protect your personal data
            against unauthorized access, loss, alteration, or misuse. These include access controls,
            encrypted data transmission, and regular security reviews. While we take reasonable steps
            to protect your data, no method of transmission over the internet is completely secure.
          </p>
        </section>

        {/* 11. Cookies & Tracking Technologies */}
        <section className="privacy-block">
          <h2 className="privacy-heading">11. Cookies &amp; Tracking Technologies</h2>
          <p className="privacy-p">
            Our website uses cookies and similar tracking technologies. We use the following
            categories of cookies:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>Strictly necessary cookies</strong> — required for the website to function. These
              cannot be disabled.
            </li>
            <li>
              <strong>Analytics cookies</strong> — help us understand how visitors interact with our
              website (e.g., Google Analytics). These are only set with your consent.
            </li>
            <li>
              <strong>Marketing cookies</strong> — used to deliver relevant advertising and track
              campaign performance across platforms such as Google and Meta. These are only set with
              your consent.
            </li>
          </ul>
          <p className="privacy-p">
            You may manage your cookie preferences at any time through our cookie consent banner or
            through your browser settings. Withdrawing consent for non-essential cookies will not
            affect the functionality of the website.
          </p>
        </section>

        {/* 12. Changes to This Privacy Policy */}
        <section className="privacy-block">
          <h2 className="privacy-heading">12. Changes to This Privacy Policy</h2>
          <p className="privacy-p">
            We may update this Privacy Policy from time to time to reflect changes in our practices,
            legal requirements, or services. Updates will be posted on this page with an updated
            &ldquo;Last Updated&rdquo; date. We encourage you to review this page periodically.
          </p>
        </section>

        {/* 13. Contact Us */}
        <section className="privacy-block">
          <h2 className="privacy-heading">13. Contact Us</h2>
          <p className="privacy-p">
            If you have any questions about this Privacy Policy, wish to exercise your data rights,
            or have concerns about how we handle your data, please contact us:
          </p>
          <div className="privacy-contact-card">
            <p className="privacy-p">
              Email:{' '}
              <a href="mailto:support@olifantdigital.com" className="privacy-link">
                support@olifantdigital.com
              </a>
            </p>
            <p className="privacy-p">
              US Entity: Olifant Digital LLC, 1795 Baseline Rd, Grand Island, New York 14072
            </p>
            <p className="privacy-p">
              EU Entity: Olifant Digital EOOD, 51 Cherni Vruh Blvd, 1407 Sofia, Bulgaria
            </p>
            <p className="privacy-p privacy-last-updated">Last Updated: June 8, 2026</p>
          </div>
        </section>
      </div>
    </section>
  );
};

export default PrivacyPolicy;