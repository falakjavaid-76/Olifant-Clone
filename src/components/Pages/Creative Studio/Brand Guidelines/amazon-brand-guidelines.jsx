import React from 'react';
import CreativeStudio from '../creativestudio';
import { CREATIVE_STUDIO } from '../../../Data/creativestudioData';

const AmazonBrandGuidlelines = () => {
  const data = CREATIVE_STUDIO.amazonBrandGuidelinesData;

  return (
    <CreativeStudio data={data} />
  )
};

export default AmazonBrandGuidlelines;