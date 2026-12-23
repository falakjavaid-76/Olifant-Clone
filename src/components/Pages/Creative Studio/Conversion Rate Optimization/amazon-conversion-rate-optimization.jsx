import React from 'react';
import CreativeStudio from '../creativestudio';
import { CREATIVE_STUDIO } from '../../../Data/creativestudioData';

const AmazonConversionRateOptimization = () => {
  const data = CREATIVE_STUDIO.amazonConversionRateOptimizationData ;

  return (
    <CreativeStudio data={data} />
  )
};

export default AmazonConversionRateOptimization;