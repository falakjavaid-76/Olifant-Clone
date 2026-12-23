import React from 'react';
import SmartLink from './SmartLink';

/* Hand-drawn underline (rs-osw-svg). It is visible by default and
   fades out on hover (see Home.css). */
export const OswSvg = () => (
  <svg
    className="rs-osw-svg"
    viewBox="0 0 153 4"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M70.96 0C72.83 0 74.68 0 76.5 0C78.32 0 80.17 0 82.04 0C122.4 0 146.16 2.67 153 4C135.26 2.5 114.19 1.5 82.04 1.5C80.18 1.5 78.34 1.51 76.5 1.52C74.66 1.51 72.82 1.5 70.96 1.5C38.81 1.5 17.74 2.5 0 4C6.84 2.67 30.6 0 70.96 0Z" />
  </svg>
);

/* Stand-alone link with the underline */
const OswLink = ({ to, className = '', children, ...rest }) => (
  <SmartLink to={to} className={`rs-osw-link ${className}`} {...rest}>
    <span className="rs-osw-text">{children}</span>
    <OswSvg />
  </SmartLink>
);

/* Same look, but as a <span> - use it INSIDE a card that is already a link
   (a link can not contain another link). Put "rs-osw-host" on the card. */
export const OswText = ({ className = '', children }) => (
  <span className={`rs-osw-link ${className}`}>
    <span className="rs-osw-text">{children}</span>
    <OswSvg />
  </span>
);

export default OswLink;
