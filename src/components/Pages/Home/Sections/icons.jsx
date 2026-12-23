import React from 'react';

const base = (size) => ({
  'aria-hidden': 'true',
  fill: 'none',
  height: size,
  width: size,
  viewBox: '0 0 24 24',
});
const stroke = {
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 2,
};

export const ArrowIcon = ({ size = 16 }) => (
  <svg {...base(size)}>
    <path d="M5 12h14M13 6l6 6-6 6" {...stroke} />
  </svg>
);
export const TrendUpIcon = ({ size = 14 }) => (
  <svg {...base(size)}>
    <path d="M6 18L18 6M9 6h9v9" {...stroke} />
  </svg>
);
export const TrendDownIcon = ({ size = 14 }) => (
  <svg {...base(size)}>
    <path d="M6 6l12 12M18 9v9H9" {...stroke} />
  </svg>
);
export const CheckIcon = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M5 12.5l4.5 4.5L19 7.5" {...stroke} />
  </svg>
);
export const DashIcon = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M6 12h12" {...stroke} />
  </svg>
);
export const CrossIcon = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M6 6l12 12M18 6L6 18" {...stroke} />
  </svg>
);
