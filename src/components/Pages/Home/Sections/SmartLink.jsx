import React from 'react';
import { Link } from 'react-router-dom';

/* Internal paths use <Link> (no page reload).
   Full URLs (Clutch, Vimeo, LinkedIn ...) can not go through the router,
   so they fall back to a normal anchor that opens in a new tab. */
const isExternal = (to = '') =>
  /^(https?:)?\/\//.test(to) || to.startsWith('mailto:') || to.startsWith('tel:');

const SmartLink = ({ to, children, className, ...rest }) => {
  if (!to) return <span className={className}>{children}</span>;

  if (isExternal(to)) {
    return (
      <a
        href={to}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className} {...rest}>
      {children}
    </Link>
  );
};

export default SmartLink;
