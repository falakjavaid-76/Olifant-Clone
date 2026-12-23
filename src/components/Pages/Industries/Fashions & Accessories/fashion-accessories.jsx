import React from 'react';
import { INDUSTRY_PLAYBOOKS } from '../../../Data/industryPlaybooks';
import PlaybookHero from '../Shared/PlaybookHero';
import PlaybookOperations from '../Shared/PlaybookOperations';
import PlaybookKeyFacts from '../Shared/PlaybookKeyFacts';
import PlaybookCategoryDifferences from '../Shared/PlaybookCategoryDifferences';
import PlaybookSupplementData from '../Shared/PlaybookSupplementData';
import PlaybookBrandResults from '../Shared/PlaybookBrandResults';
import PlaybookApproach from '../Shared/PlaybookApproach';
import PlaybookTeamProof from '../Shared/PlaybookTeamProof';
import PlaybookProcess from '../Shared/PlaybookProcess';
import PlaybookOlifantAi from '../Shared/PlaybookOlifantAi';
import PlaybookFounders from '../Shared/PlaybookFounders';
import PlaybookTeam from '../Shared/PlaybookTeam';
import PlaybookWhyUs from '../Shared/PlaybookWhyUs';
import PlaybookCta from '../Shared/PlaybookCta';
import PlaybookRelated from '../Shared/PlaybookRelated';
import PlaybookFaq from '../Shared/PlaybookFaq';
import IndustriesCta from '../Sections/CTA/cta';

const FashionAccessories = () => {
  const data = INDUSTRY_PLAYBOOKS.fashionAccessories;

  return (
    <div className="playbook-page">
      <PlaybookHero
        categoryName={data.categoryName}
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        ctaTo={data.hero.ctaTo}
        guaranteeText={data.hero.guaranteeText}
      />
      <PlaybookOperations operations={data.operations} />
      <PlaybookKeyFacts keyFacts={data.keyFacts} />
      <PlaybookCategoryDifferences differences={data.categoryDifferences} />
      {/* Same data-table section as supplements, fed with the beauty numbers */}
      <PlaybookSupplementData supplementData={data.fashionData} />
      <PlaybookBrandResults brandResults={data.brandResults} />
      <PlaybookApproach approach={data.approach} />
      <PlaybookTeamProof teamProof={data.teamProof} />
      <PlaybookProcess processData={data.process} />
      <PlaybookOlifantAi olifantAi={data.olifantAi} />
      <PlaybookFounders founders={data.founders} />
      <PlaybookTeam team={data.team} />
      <PlaybookWhyUs whyUs={data.whyUs} />
      <PlaybookCta cta={data.cta} />
      <PlaybookRelated related={data.related} />
      <PlaybookFaq faq={data.faq} />
      <IndustriesCta />
    </div>
  );
};

export default FashionAccessories;