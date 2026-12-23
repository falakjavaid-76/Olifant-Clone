import React from 'react';
import CreativeStudio from '../creativestudio';
import { CREATIVE_STUDIO } from '../../../Data/creativestudioData';

const AmazonStorefrontDesign = () => {
  const data = CREATIVE_STUDIO.amazonStorefrontDesignData ;

  return (
    <CreativeStudio data={data} />
  )
};

export default AmazonStorefrontDesign;