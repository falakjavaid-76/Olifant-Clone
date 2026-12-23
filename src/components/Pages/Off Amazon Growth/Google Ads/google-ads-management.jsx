import React from 'react';
import OffAmazon from '../offamazon';
import { OFF_AMAZON } from '../../../Data/offamazonData';

const GoogleAdsManagement = () => {
  const data = OFF_AMAZON.googleAdsManagementData;

  return (
  <OffAmazon data={data} />
  )
};

export default GoogleAdsManagement;