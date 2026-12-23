import React from 'react';
import OffAmazon from '../offamazon';
import { OFF_AMAZON } from '../../../Data/offamazonData';

const MetaAdsManagement = () => {
  const data = OFF_AMAZON.metaAdsManagementData;

  return (
  <OffAmazon data={data} />
  )
};

export default MetaAdsManagement;