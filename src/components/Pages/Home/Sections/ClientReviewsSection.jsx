import React from 'react';
import SmartLink from './SmartLink';
import { ArrowIcon } from './icons';
import './ClientReviewsSection.css';

const reviewsData = {
  label: 'Client reviews',
  h2: 'What our clients say',
  p: 'Founders on camera, and every quote linked to the full case study behind it.',
  vids: [
    {
      id: 'adriano-bordoli',
      href: 'https://vimeo.com/1010185377',
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp',
      alt: 'Adriano Bordoli, CEO at Balanced Tiger, video testimonial',
      badge: '+171% Amazon Revenue in 2 Months',
      name: 'Adriano Bordoli',
      role: 'CEO at Balanced Tiger',
      play: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cbcfc0f8d77ac8f5fb97_Play.svg',
    },
    {
      id: 'jordan-lindstrom',
      href: 'https://vimeo.com/1012316522',
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img.webp',
      alt: 'Jordan Lindstrom, CEO at Elite Jumps, video testimonial',
      badge: '+124% Monthly Amazon Revenue',
      name: 'Jordan Lindstrom',
      role: 'CEO at Elite Jumps',
      play: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cbcfc0f8d77ac8f5fb97_Play.svg',
    },
    {
      id: 'graham-fortgang',
      href: 'https://vimeo.com/1014287800',
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img.webp',
      alt: 'Graham Fortgang, Co-Founder at Matchabar, video testimonial',
      badge: '+$114,305 Monthly Amazon Revenue',
      name: 'Graham Fortgang',
      role: 'Co-Founder at MatchaBar',
      play: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cbcfc0f8d77ac8f5fb97_Play.svg',
    },
  ],
  proof: [
    {
      id: 'brian-dalton',
      metric: '+391%',
      label: 'Amazon sales, with 17% lower ACoS',
      q: [
        {
          t: '“Working with Olifant Digital has been a game-changer for WedgeGuys. They helped us achieve a ',
          hl: false,
        },
        {
          t: '391% increase in Amazon sales',
          hl: true,
        },
        {
          t: ' and a 17% reduction in ACOS. Their strategic approach to restructuring our ad campaigns and enhancing our product listings allowed us to reclaim our organic placements and drive profitability.”',
          hl: false,
        },
      ],
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba2940cf61720002fa18_img-1--88w.webp',
      alt: 'Brian Dalton',
      name: 'Brian Dalton',
      role: 'Owner at Wedge Guys',
      href: '#',
    },
    {
      id: 'josue-vazquez',
      metric: '+20%',
      label: 'Amazon revenue, with ACoS cut from 89% to 48%',
      q: [
        {
          t: '“What has impressed me is their results and communication. Both have ',
          hl: false,
        },
        {
          t: 'significantly exceeded my expectations',
          hl: true,
        },
        {
          t: '. They have delivered strong, measurable improvements while maintaining clear, consistent, and proactive communication throughout the engagement.”',
          hl: false,
        },
      ],
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba2a62989d89c7a46c1b_6add321e53fa4aaf37decab4_josue-vazquez-eleva-nutri-88w.webp',
      alt: 'Josue Vazquez',
      name: 'Josue Vazquez',
      role: 'CEO at Eleva Nutrition',
      href: '#',
    },
    {
      id: 'francisco-lobeira',
      metric: '$192,814',
      label: 'Monthly Amazon revenue, from a $20K start',
      q: [
        {
          t: '“Olifant Digital runs ad operations across all our brands and builds all of our listing content, from titles, bullets, and descriptions to A+, branding, and store design. Sales are up, ad spend is controlled, and our ',
          hl: false,
        },
        {
          t: 'conversion rate, ROAS, and organic rankings have all improved',
          hl: true,
        },
        {
          t: '.”',
          hl: false,
        },
      ],
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6b17ba2d9c308f11c952bb6e_Chilemoy-client-img-88w.webp',
      alt: 'Francisco Lobeira',
      name: 'Francisco Lobeira',
      role: 'CEO at CHILEMOY',
      href: '#',
    },
    {
      id: 'claudio-conte',
      metric: '+85%',
      label: 'Monthly Amazon revenue',
      q: [
        {
          t: '“Olifant Digital completely changed the way we approach growth. For the first time, ',
          hl: false,
        },
        {
          t: 'our Amazon channel feels like a true extension of our brand',
          hl: true,
        },
        {
          t: ', not just another sales channel. We\'re scaling with confidence, hitting consistent numbers, and still protecting margins. That\'s game-changing.”',
          hl: false,
        },
      ],
      img: 'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a5a32cf6891b7db5a99b860_img-1.webp',
      alt: 'Claudio Conte',
      name: 'Claudio Conte',
      role: 'Co-Founder & CEO at Bullstrap',
      href: '#',
    },
  ],
  more: '/case-studies',
  moreText: 'See all client results',
};

const ClientReviewsSection = () => {
  return (
    <section className="home-reviews-section">
      <div className="cs-zz-top is-sage" aria-hidden="true" />

      <div className="home-reviews-container">
        {/* Header */}
        <div className="home-reviews-header">
          <span className="home-eyebrow">{reviewsData.label}</span>
          <h2 className="home-h2">{reviewsData.h2}</h2>
          <p className="home-lead">{reviewsData.p}</p>
        </div>

        {/* 3 founder video cards - whole card opens the video */}
        <div className="home-video-grid">
          {reviewsData.vids.map((video) => (
            <SmartLink
              key={video.id}
              to={video.href}
              className="home-video-card"
              aria-label={`Watch ${video.name}, ${video.role}`}
            >
              <span className="home-video-media">
                <img src={video.img} alt={video.alt} className="home-video-img" loading="lazy" />
                <span className="home-video-badge">{video.badge}</span>
              </span>

              <span className="home-video-bottom">
                <span className="home-video-info">
                  <span className="home-video-name">{video.name}</span>
                  <span className="home-video-role">{video.role}</span>
                </span>
                <span className="home-video-play">
                  <img src={video.play} alt="" aria-hidden="true" />
                </span>
              </span>
            </SmartLink>
          ))}
        </div>

        {/* 4 dark quote cards - whole card is the link */}
        <div className="home-dark-reviews-grid">
          {reviewsData.proof.map((item) => (
            <SmartLink key={item.id} to={item.href} className="home-dark-review-card">
              <span className="home-dark-review-top">
                <span className="home-dark-review-stat">{item.metric}</span>
                <span className="home-dark-review-stat-label">{item.label}</span>
                <span className="home-dark-review-quote">
                  {item.q.map((part, i) =>
                    part.hl ? (
                      <span key={i} className="home-review-hl">
                        {part.t}
                      </span>
                    ) : (
                      <React.Fragment key={i}>{part.t}</React.Fragment>
                    )
                  )}
                </span>
              </span>

              <span className="home-dark-review-footer">
                <span className="home-review-author">
                  <img src={item.img} alt={item.alt} className="home-review-avatar" loading="lazy" />
                  <span className="home-review-author-info">
                    <span className="home-review-name">{item.name}</span>
                    <span className="home-review-role">{item.role}</span>
                  </span>
                </span>
                <span className="home-dark-read-link">
                  Read the case study
                  <ArrowIcon size={14} />
                </span>
              </span>
            </SmartLink>
          ))}
        </div>

        {/* Button */}
        <div className="home-reviews-toggle-wrap">
          <SmartLink to={reviewsData.more} className="home-show-all-btn">
            {reviewsData.moreText}
          </SmartLink>
        </div>
      </div>
    </section>
  );
};

export default ClientReviewsSection;
