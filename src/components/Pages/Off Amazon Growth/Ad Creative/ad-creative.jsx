import React from 'react';
import OffAmazon from '../offamazon';
import { OFF_AMAZON } from '../../../Data/offamazonData';

const AdCreative = () => {
  const data = OFF_AMAZON.adCreativeData;

  return (
  <OffAmazon data={data} />
  )
};

export default AdCreative;