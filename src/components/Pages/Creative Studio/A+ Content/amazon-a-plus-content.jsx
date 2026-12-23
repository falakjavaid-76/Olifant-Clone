import React from 'react';
import CreativeStudio from '../creativestudio';
import { CREATIVE_STUDIO } from '../../../Data/creativestudioData';

const AmazonAPlusContent = () => {
  const data = CREATIVE_STUDIO.amazonAPlusContentData ;

  return (
    <CreativeStudio data={data} />
  )
};

export default AmazonAPlusContent;