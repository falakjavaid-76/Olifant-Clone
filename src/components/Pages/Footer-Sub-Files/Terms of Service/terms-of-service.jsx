import React from 'react';
import './terms-of-service.css';

const TermsOfService = () => {
  return (
    <section className="terms-page-section">
      <div className="terms-page-container">
        {/* Header */}
        <header className="terms-header">
          <h1 className="terms-title">Terms of service</h1>
          <p className="terms-meta">Olifant Digital LLC — Effective Date: June 8, 2026</p>
        </header>

        {/* 1. Introduction */}
        <section className="terms-block">
          <h2 className="terms-heading">1. Introduction</h2>
          <p className="terms-p">
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the
            website https://olifantdigital.com and any related services (collectively, the
            &ldquo;Services&rdquo;) provided by Olifant Digital LLC (&ldquo;Olifant Digital&rdquo;,
            &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing or using our
            Services, you agree to be bound by these Terms.
          </p>
          <p className="terms-p">
            Olifant Digital operates globally through legal entities in the United States and Europe,
            serving clients worldwide.
          </p>
        </section>

        {/* 2. Our Companies & Global Presence */}
        <section className="terms-block">
          <h2 className="terms-heading">2. Our Companies &amp; Global Presence</h2>
          <p className="terms-p">
            Olifant Digital provides services through multiple offices and operating entities to
            support clients internationally.
          </p>

          <div className="terms-entity-block">
            <h3 className="terms-subheading">United States — Olifant Digital LLC</h3>
            <p className="terms-p">EIN: 61-2342574 | Registered in New York, USA</p>
            <p className="terms-p">
              1795 Baseline Rd
              <br />
              Grand Island, New York 14072
              <br />
              United States
              <br />
              Phone: +1 332-291-6320
            </p>
            <p className="terms-p">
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

          <div className="terms-entity-block">
            <h3 className="terms-subheading">Europe — Olifant Digital EOOD</h3>
            <p className="terms-p">Registered in Bulgaria, EU</p>
            <p className="terms-p">
              Sofia
              <br />
              51 Cherni Vruh Blvd
              <br />
              1407 Sofia, Bulgaria
              <br />
              Phone: +359 800 210 0304
            </p>
          </div>

          <div className="terms-entity-block">
            <h3 className="terms-subheading">United Kingdom Office</h3>
            <p className="terms-p">
              13 Hawley Crescent
              <br />
              London NW1 8NP
              <br />
              United Kingdom
              <br />
              Phone: +44 7360 268750
            </p>
          </div>

          <div className="terms-entity-block">
            <h3 className="terms-subheading">Germany Office</h3>
            <p className="terms-p">
              Stresemannstraße 123
              <br />
              10963 Berlin
              <br />
              Germany
            </p>
          </div>
        </section>

        {/* 3. Eligibility */}
        <section className="terms-block">
          <h2 className="terms-heading">3. Eligibility</h2>
          <p className="terms-p">
            You must be at least 18 years old and have the legal authority to enter into binding
            agreements to use our Services.
          </p>
        </section>

        {/* 4. Services */}
        <section className="terms-block">
          <h2 className="terms-heading">4. Services</h2>
          <p className="terms-p">
            Olifant Digital provides digital marketing, advertising, and related professional
            services. The scope, pricing, and deliverables of services are defined in individual
            proposals, contracts, or statements of work agreed upon separately.
          </p>
        </section>

        {/* 5. Payments & Fees */}
        <section className="terms-block">
          <h2 className="terms-heading">5. Payments &amp; Fees</h2>
          <p className="terms-p">
            Fees, payment terms, and billing schedules are outlined in your individual agreement with
            Olifant Digital. All payments are non-refundable unless otherwise stated in writing.
          </p>
        </section>

        {/* 6. Intellectual Property */}
        <section className="terms-block">
          <h2 className="terms-heading">6. Intellectual Property</h2>
          <p className="terms-p">
            All content, materials, methodologies, and intellectual property provided by Olifant
            Digital remain our exclusive property unless explicitly transferred in writing.
          </p>
        </section>

        {/* 7. Confidentiality */}
        <section className="terms-block">
          <h2 className="terms-heading">7. Confidentiality</h2>
          <p className="terms-p">
            Both parties agree to keep confidential any non-public business, technical, or financial
            information disclosed during the course of the engagement.
          </p>
        </section>

        {/* 8. Warranties Disclaimer */}
        <section className="terms-block">
          <h2 className="terms-heading">8. Warranties Disclaimer</h2>
          <p className="terms-p">
            Our Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
            warranties of any kind, either express or implied, including but not limited to implied
            warranties of merchantability, fitness for a particular purpose, or non-infringement. We
            do not warrant that our Services will be uninterrupted, error-free, or free of harmful
            components.
          </p>
        </section>

        {/* 9. Limitation of Liability */}
        <section className="terms-block">
          <h2 className="terms-heading">9. Limitation of Liability</h2>
          <p className="terms-p">
            To the maximum extent permitted by law, Olifant Digital shall not be liable for any
            indirect, incidental, special, or consequential damages arising from the use of our
            Services. In no event shall our total liability to you exceed the fees paid by you to
            Olifant Digital in the three (3) months preceding the claim.
          </p>
        </section>

        {/* 10. Termination */}
        <section className="terms-block">
          <h2 className="terms-heading">10. Termination</h2>
          <p className="terms-p">
            Either party may terminate the engagement in accordance with the terms of the applicable
            service agreement or statement of work. Upon termination, all outstanding fees become
            immediately payable. Provisions which by their nature should survive termination
            (including intellectual property, confidentiality, limitation of liability, and governing
            law) shall survive termination.
          </p>
        </section>

        {/* 11. Force Majeure */}
        <section className="terms-block">
          <h2 className="terms-heading">11. Force Majeure</h2>
          <p className="terms-p">
            Olifant Digital shall not be liable for any failure or delay in performance resulting from
            causes beyond our reasonable control, including but not limited to acts of God, natural
            disasters, war, terrorism, labor disputes, internet outages, or government actions.
          </p>
        </section>

        {/* 12. Governing Law & Jurisdiction */}
        <section className="terms-block">
          <h2 className="terms-heading">12. Governing Law &amp; Jurisdiction</h2>
          <p className="terms-p">
            These Terms and any disputes arising from your use of the Services shall be governed by
            and construed in accordance with the laws of the State of New York, United States,
            without regard to its conflict of law provisions. Any disputes shall be resolved
            exclusively in the competent courts of the State of New York.
          </p>
        </section>

        {/* 13. Severability */}
        <section className="terms-block">
          <h2 className="terms-heading">13. Severability</h2>
          <p className="terms-p">
            If any provision of these Terms is found to be invalid, illegal, or unenforceable, the
            remaining provisions shall continue in full force and effect.
          </p>
        </section>

        {/* 14. Entire Agreement */}
        <section className="terms-block">
          <h2 className="terms-heading">14. Entire Agreement</h2>
          <p className="terms-p">
            These Terms, together with any applicable service agreement or statement of work,
            constitute the entire agreement between you and Olifant Digital with respect to the
            subject matter herein and supersede all prior discussions, representations, or
            agreements.
          </p>
        </section>

        {/* 15. Changes to These Terms */}
        <section className="terms-block">
          <h2 className="terms-heading">15. Changes to These Terms</h2>
          <p className="terms-p">
            We reserve the right to update or modify these Terms at any time. Changes will be
            effective upon posting on this page. Continued use of our Services following any changes
            constitutes your acceptance of the updated Terms.
          </p>
        </section>

        {/* 16. Contact Information */}
        <section className="terms-block">
          <h2 className="terms-heading">16. Contact Information</h2>
          <p className="terms-p">
            If you have any questions about these Terms, please contact us at:
          </p>
          <div className="terms-contact-card">
            <p className="terms-p">
              Email:{' '}
              <a href="mailto:support@olifantdigital.com" className="terms-link">
                support@olifantdigital.com
              </a>
            </p>
            <p className="terms-p">
              US Entity: Olifant Digital LLC, 1795 Baseline Rd, Grand Island, New York 14072
            </p>
            <p className="terms-p">
              EU Entity: Olifant Digital EOOD, 51 Cherni Vruh Blvd, 1407 Sofia, Bulgaria
            </p>
            <p className="terms-p terms-last-updated">Last Updated: June 8, 2026</p>
          </div>
        </section>
      </div>
    </section>
  );
};

export default TermsOfService;