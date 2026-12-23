import React from 'react';
import CreativeStudio from '../creativestudio';
import { CREATIVE_STUDIO } from '../../../Data/creativestudioData';

const AmazonProductPhotographyVideo= () => {
  const data = CREATIVE_STUDIO.amazonProductPhotographyVideoData ;

  return (
    <CreativeStudio data={data} />
  )
};

export default AmazonProductPhotographyVideo;