import React, { useState, useEffect } from 'react';
import './founders.css';

const foundersData = [
  {
    id: 'jordan-lindstrom',
    statBadge: '+124% Monthly Revenue',
    name: 'Jordan Lindstrom',
    role: 'CEO at Elite Jumps',
    cardImage:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda788bd3c298b649aee_client4%20bg%20img.webp',
    videoUrl: 'https://vimeo.com/1012316522',
  },
  {
    id: 'graham-fortgang',
    statBadge: '+$114,305 Monthly Revenue',
    name: 'Graham Fortgang',
    role: 'Co-Founder at MatchaBar',
    cardImage:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda7d02ee576b46c2218_client5%20bg%20img.webp',
    videoUrl: 'https://vimeo.com/1014287800',
  },
  {
    id: 'adriano-bordoli',
    statBadge: '+171% Monthly Revenue',
    name: 'Adriano Bordoli',
    role: 'CEO at Balanced Tiger',
    cardImage:
      'https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cda8c0f8d77ac8f6f880_client2%20bg%20img.webp',
    videoUrl: 'https://vimeo.com/1010185377',
  },
];

const Founders = () => {
  const [activeFounder, setActiveFounder] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveFounder(null);
      }
    };
    if (activeFounder) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFounder]);

  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('vimeo.com')) {
      const id = url.split('/').pop().split('?')[0];
      return `https://player.vimeo.com/video/${id}?autoplay=1`;
    }
    if (url.includes('youtube.com/watch')) {
      const id = new URL(url).searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : url;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    return url;
  };

  const isEmbedVideo = (url) =>
    url &&
    (url.includes('vimeo.com') ||
      url.includes('youtube.com') ||
      url.includes('youtu.be') ||
      url.includes('player.vimeo.com'));

  return (
    <section className="home-founders-section">
      <div className="home-founders-container">
        {/* Section Heading */}
        <div className="home-founders-header">
          <p className="home-founders-eyebrow">CLIENT SUCCESS STORIES</p>
          <h2 className="home-founders-heading">Hear it from the founders</h2>
          <p className="home-founders-subtext">
            Brand owners on working with the team that runs their Amazon accounts.
          </p>
        </div>

        {/* 3 Founder Video Cards */}
        <div className="home-founders-grid">
          {foundersData.map((founder) => (
            <div
              key={founder.id}
              className="home-founder-card"
              onClick={() => setActiveFounder(founder)}
              role="button"
              tabIndex={0}
              aria-label={`Play video from ${founder.name}, ${founder.role}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveFounder(founder);
                }
              }}
            >
              <div className="home-founder-media">
                <img
                  src={founder.cardImage}
                  alt={`${founder.name} - ${founder.role}`}
                  className="home-founder-card-img"
                />
                <span className="home-founder-stat-pill">{founder.statBadge}</span>
              </div>

              <div className="home-founder-card-bottom">
                <div className="home-founder-info">
                  <h3 className="home-founder-name">{founder.name}</h3>
                  <p className="home-founder-role">{founder.role}</p>
                </div>

                <div className="home-founder-play-img">
                  <img
                    src="https://cdn.prod.website-files.com/67cff6141f846976c921b3aa/6a47cbcfc0f8d77ac8f5fb97_Play.svg"
                    alt={`Play ${founder.name} interview`}
                    className="home-founder-play-btn-img"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal Overlay */}
      {activeFounder && (
        <div
          className="home-video-modal-backdrop"
          onClick={() => setActiveFounder(null)}
        >
          <button
            type="button"
            className="home-video-close-btn"
            aria-label="Close video"
            onClick={() => setActiveFounder(null)}
          >
            ✕
          </button>

          <div
            className="home-video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            {activeFounder.videoUrl && !activeFounder.videoUrl.startsWith('YOUR_') ? (
              isEmbedVideo(activeFounder.videoUrl) ? (
                <iframe
                  src={getEmbedUrl(activeFounder.videoUrl)}
                  title={`${activeFounder.name} video interview`}
                  className="home-video-player"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activeFounder.videoUrl}
                  className="home-video-player"
                  controls
                  autoPlay
                  playsInline
                />
              )
            ) : (
              <div className="home-video-placeholder">
                <p>Add {activeFounder.name}&apos;s video URL in `foundersData` to play here.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Founders;