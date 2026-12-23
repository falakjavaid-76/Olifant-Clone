import React from 'react';
import OffAmazon from '../offamazon';
import { OFF_AMAZON } from '../../../Data/offamazonData';

const SeoAeo= () => {
  const data = OFF_AMAZON.seoAeoData;

  return (
  <OffAmazon data={data} />
  )
};

export default SeoAeo;