import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// Navbar and Footer
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Home Pages
import Home from './components/Pages/Home/home';

//Company Pages 
import About from './components/Pages/Company/About Us/about';
import Services from './components/Pages/Company/All services/services';
import Tech from './components/Pages/Company/Olifant AI/tech';
import CaseStudies from './components/Pages/Company/Case-Studies/case-studies';
import Pricing from './components/Pages/Company/Pricing/pricing';
import Careers from './components/Pages/Company/Careers/careers';
import Contact from './components/Pages/Company/Contact Us/contact';


//Carrers Sub-Page 
import EcommerceAccountManager from './components/Pages/Company/Careers/ecommerce-account-manager';


// Sub-Footer Files
import PrivacyPolicy from './components/Pages/Footer-Sub-Files/Privacy Policy/privacy-policy';
import TermsOfService from './components/Pages/Footer-Sub-Files/Terms of Service/terms-of-service';

// Amazon Services 
import AmazonAccountAudit from './components/Pages/Amazon/Amazon Services/Account Audit/amazon-account-audit';
import AmazonAccountManagement from './components/Pages/Amazon/Amazon Services/Account Management/amazon-account-management';
import AmazonBrandManagement from './components/Pages/Amazon/Amazon Services/Brand Management/amazon-brand-management';
import AmazonConsulting from './components/Pages/Amazon/Amazon Services/Amazon Consulting/amazon-consulting';
import AmazonInternationalExpansion from './components/Pages/Amazon/Amazon Services/International Expansion/amazon-international-expansion';
import AmazonInventoryManagement from './components/Pages/Amazon/Amazon Services/Inventory Management/amazon-inventory-management';
import AmazonListingOptimization from './components/Pages/Amazon/Amazon Services/Listing Optimization/amazon-listing-optimization';
import AmazonProductLaunch from './components/Pages/Amazon/Amazon Services/Product Launch/amazon-product-launch';
import AmazonSeo from './components/Pages/Amazon/Amazon Services/Amazon SEO/amazon-seo';
import AmazonVendorCentralManagement from './components/Pages/Amazon/Amazon Services/Vendor Central/amazon-vendor-central-management';


// Amazon Advertising
import AmazonPpcManagement from './components/Pages/Amazon/Amazon Advertising/Amazon PPC/amazon-ppc-management';
import AmazonDspManagement from './components/Pages/Amazon/Amazon Advertising/Amazon DSP/amazon-dsp-management';
import AmazonPpcAudit from './components/Pages/Amazon/Amazon Advertising/PPC Audit/amazon-ppc-audit';

//Account Recovery 
import AmazonAccountReinstatement from './components/Pages/Amazon/Account Recovery/Account Reinstatement/amazon-account-reinstatement';
import AmazonAccountHealth from './components/Pages/Amazon/Account Recovery/Account Health/amazon-account-health';

// Creative Studio 
import AmazonAPlusContent from './components/Pages/Creative Studio/A+ Content/amazon-a-plus-content';
import AmazonStorefrontDesign from './components/Pages/Creative Studio/Storefront Design/amazon-storefront-design';
import AmazonProductPhotographyVideo from './components/Pages/Creative Studio/Product Photo & Video/amazon-product-photography-video';
import AmazonBrandGuidlelines from './components/Pages/Creative Studio/Brand Guidelines/amazon-brand-guidelines';
import AmazonConversionRateOptimization from './components/Pages/Creative Studio/Conversion Rate Optimization/amazon-conversion-rate-optimization';

// Industries 
import Industries from './components/Pages/Industries/industries';

// All Industries Sub-Pages
import Supplements from './components/Pages/Industries/Supplements & Health/supplements';
import BeautyPersonalCare from './components/Pages/Industries/Beauty & Personal Care/beauty-personal-care';
import FoodBeverage from './components/Pages/Industries/Food & Beverage/food-beverage';
import Pet from './components/Pages/Industries/Pet Products/pet';
import HomeKitchen from './components/Pages/Industries/Home & Kitchen/home-kitchen';
import SportsOutdoors from './components/Pages/Industries/Sports & Outdoors/sports-outdoors';
import FashionAccessories from './components/Pages/Industries/Fashions & Accessories/fashion-accessories';
import Electronics from './components/Pages/Industries/Electonics & Tech/electronics';
import BabyKids from './components/Pages/Industries/Baby & Kids/baby-kids';


// Resources Pages
import Blog from './components/Pages/Resources/Blog/blog';
import Research from './components/Pages/Resources/Original Research/research';
import Guides from './components/Pages/Resources/Guides/guides';
import Compare from './components/Pages/Resources/Agency Comparsions/compare';
import FreeMarketingPlan from './components/Pages/Resources/Free Marketing Plan/free-marketing-plan';
import Tools from './components/Pages/Resources/Free Tools/tools';

// Free Tools Sub-Pages
import AmazonTacosCalculator from './components/Pages/Resources/Free Tools/TACoS calculator/amazon-tacos-calculator';
import AmazonAcosCalculator from './components/Pages/Resources/Free Tools/ACoS calculator/amazon-acos-calculator';
import AmazonRoasCalculator from './components/Pages/Resources/Free Tools/ROAS calculator/amazon-roas-calculator';
import AmazonKeywordResearchTool from './components/Pages/Resources/Free Tools/Keyword research tool/amazon-keyword-research-tool'; 

// Off Amazon Growth 
import MetaAdsManagement from './components/Pages/Off Amazon Growth/Meta Ads/meta-ads-management';
import GoogleAdsManagement from './components/Pages/Off Amazon Growth/Google Ads/google-ads-management';
import TiktokAdsManagement from './components/Pages/Off Amazon Growth/TikTok Ads/tiktok-ads-management';
import AdCreative from './components/Pages/Off Amazon Growth/Ad Creative/ad-creative';
import SeoAeo from './components/Pages/Off Amazon Growth/SEO & AEO/seo-aeo';



function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  const { pathname } = useLocation();
  const hideChrome = pathname === '/resources/free-marketing-plan';

  return (
    <>
      <ScrollToTop />
      {!hideChrome && <Navbar />}
      <main>
        <Routes>

          {'Home Page'}
          <Route path="/" element={<Home />} />

          {'Company Pages'}
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/tech" element={<Tech />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact/>}/>
          
          {'Carrers Sub-Page'}
          <Route path="/careers/ecommerce-account-manager" element={<EcommerceAccountManager/>}/>


          {'Footer Sub-Files'}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />

          {'Amazon Services'}
          <Route path="/amazon-services/account-audit" element={<AmazonAccountAudit />} />
          <Route path="/amazon-services/account-management" element={<AmazonAccountManagement />} />
          <Route path="/amazon-services/brand-management" element={<AmazonBrandManagement />} />
          <Route path="/amazon-services/consulting" element={<AmazonConsulting />} />
          <Route path="/amazon-services/international-expansion" element={<AmazonInternationalExpansion />} />
          <Route path="/amazon-services/inventory-management" element={<AmazonInventoryManagement />} />
          <Route path="/amazon-services/listing-optimization" element={<AmazonListingOptimization />} />
          <Route path="/amazon-services/product-launch" element={<AmazonProductLaunch />} />
          <Route path="/amazon-services/seo" element={<AmazonSeo />} />
          <Route path="/amazon-services/vendor-central-management" element={<AmazonVendorCentralManagement />} />

          {'Amazon Advertising'}
          <Route path="/amazon-advertising/ppc"  element={<AmazonPpcManagement/>}/>
          <Route path="/amazon-advertising/dsp"  element={<AmazonDspManagement/>}/>
          <Route path="/amazon-advertising/ppc-audit"  element={<AmazonPpcAudit/>}/>

          {'Account Recovery'}
          <Route path="/amazon-recovery/account-reinstatement"  element={<AmazonAccountReinstatement/>}/>
          <Route path="/amazon-recovery/account-health"  element={<AmazonAccountHealth/>}/>

          {'Creative Studio Page'}
          <Route path="/creative-studio/a-plus-content"  element={<AmazonAPlusContent/>}/>
          <Route path="/creative-studio/storefront-design"  element={<AmazonStorefrontDesign/>}/>
          <Route path="/creative-studio/product-photo-video"  element={<AmazonProductPhotographyVideo/>}/>
          <Route path="/creative-studio/brand-guidelines"  element={<AmazonBrandGuidlelines/>}/>
          <Route path="/creative-studio/conversion-rate-optimization"  element={<AmazonConversionRateOptimization/>}/>

          {'Resources Pages'}
          <Route path="/resources/blog" element={<Blog />} />
          <Route path="/resources/research" element={<Research />} />
          <Route path="/resources/guides" element={<Guides />} />
          <Route path="/resources/compare" element={<Compare />} />
          <Route path="/resources/free-marketing-plan" element={<FreeMarketingPlan />} />
          <Route path="/resources/free-tools" element={<Tools />} />

          {'Industries'}
          <Route path="/industries" element={<Industries />} />

          {'All Industries Sub-Pages'}
          <Route path="/industries/supplements" element={<Supplements />} />
          <Route path="/industries/beauty-personal-care" element={<BeautyPersonalCare/>}/>
          <Route path="/industries/food-beverage" element={<FoodBeverage/>}/>
          <Route path="/industries/pet" element={<Pet/>}/>
          <Route path="/industries/home-kitchen" element={<HomeKitchen/>}/>
          <Route path="/industries/sports-outdoors" element={<SportsOutdoors/>}/>
          <Route path="/industries/fashion-accessories" element={<FashionAccessories/>}/>
          <Route path="/industries/electronics" element={<Electronics/>}/>
          <Route path="/industries/baby-kids" element={<BabyKids/>}/>
          

          {'Resources Free Tools Sub-Pages'}
          <Route path="/tools/amazon-tacos-calculator" element={<AmazonTacosCalculator />} />
          <Route path="/tools/amazon-acos-calculator" element={<AmazonAcosCalculator />} />
          <Route path="/tools/amazon-roas-calculator" element={<AmazonRoasCalculator />} />
          <Route path="/tools/amazon-keyword-research-tool" element={<AmazonKeywordResearchTool />} />


          {'Off Amazon Growth'}
          <Route path="/off-amazon-growth/meta-ads" element={<MetaAdsManagement />} />
          <Route path="/off-amazon-growth/google-ads" element={<GoogleAdsManagement />} />
          <Route path="/off-amazon-growth/tiktok-ads" element={<TiktokAdsManagement />} />
          <Route path="/off-amazon-growth/ad-creative" element={<AdCreative />} />
          <Route path="/off-amazon-growth/seo-aeo" element={<SeoAeo />} />


        </Routes>
      </main>
      {!hideChrome && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;