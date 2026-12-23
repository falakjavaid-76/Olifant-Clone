import React from 'react';
import OffAmazon from '../offamazon';
import { OFF_AMAZON } from '../../../Data/offamazonData';

const TiktokAdsManagement = () => {
  const data = OFF_AMAZON.tiktokAdsManagementData;

  return (
  <OffAmazon data={data} />
  )
};

export default TiktokAdsManagement;