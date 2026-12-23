import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

/* colour of the zig-zag edge at the top of the footer, per page.
   Pages that are not listed keep the default yellow edge. */
const FOOTER_ZZ_BY_PATH = {
  '/about': 'zz-dark',
  '/tech': 'zz-dark',
  '/pricing': 'zz-dark',
  '/careers': 'zz-dark',
  '/resources/research': 'zz-dark',
  '/resources/guides': 'zz-dark',
  '/resources/compare': 'zz-dark',

  '/amazon-services/account-audit': 'zz-dark',
  '/amazon-services/account-management': 'zz-dark',
  '/amazon-services/brand-management': 'zz-dark',
  '/amazon-services/consulting': 'zz-dark',
  '/amazon-services/international-expansion': 'zz-dark','/about': 'zz-dark',
  '/amazon-services/inventory-management': 'zz-dark',
  '/amazon-services/listing-optimization': 'zz-dark',
  '/amazon-services/product-launch': 'zz-dark',
  '/amazon-services/seo': 'zz-dark',
  '/amazon-services/vendor-central-management': 'zz-dark',

  '/amazon-advertising/ppc': 'zz-dark',
  '/amazon-advertising/dsp': 'zz-dark',
  '/amazon-advertising/ppc-audit': 'zz-dark',
  '/amazon-recovery/account-reinstatement': 'zz-dark',
  '/amazon-recovery/account-health': 'zz-dark',

  

  '/contact': 'zz-cream',
  '/resources/blog': 'zz-ivory',
};

const Footer = () => {
  const { pathname } = useLocation();
  const cleanPath = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const zzClass = FOOTER_ZZ_BY_PATH[cleanPath] || '';

  return (
    <footer className={`site-footer ${zzClass}`.trim()}>
      <div className="footer-container">
        {/* Top Row: Logo + Clutch Rating + Social Icons */}
        <div className="footer-top">
          <Link to="/" className="footer-logo-link">
            <img
              src="./Images/Logo.svg"
              alt="Olifant Logo"
              className="footer-logo-img"
            />
          </Link>

          <div className="footer-top-right">
            <span className="footer-clutch">
              <a href="#clutch-star">
                <span className="clutch-star">★★★★★</span> #1 Amazon agency on Clutch
              </a>
            </span>

            <div className="footer-socials" aria-label="Social links">
              <a href="#youtube" className="social-circle" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M19 0C29.4864 0 38 8.51363 38 19C38 29.4864 29.4864 38 19 38C8.51363 38 0 29.4864 0 19C0 8.51363 8.51363 0 19 0ZM30.3788 13.2835C30.1057 12.2616 29.301 11.457 28.2792 11.1839C26.4268 10.6875 19 10.6875 19 10.6875C19 10.6875 11.5732 10.6875 9.7208 11.1839C8.69918 11.457 7.89428 12.2616 7.62115 13.2835C7.125 15.1357 7.125 19.0001 7.125 19.0001C7.125 19.0001 7.125 22.8645 7.62115 24.7165C7.89428 25.7384 8.69918 26.5433 9.7208 26.8163C11.5732 27.3125 19 27.3125 19 27.3125C19 27.3125 26.4268 27.3125 28.2792 26.8163C29.301 26.5433 30.1057 25.7384 30.3788 24.7165C30.875 22.8645 30.875 19.0001 30.875 19.0001C30.875 19.0001 30.875 15.1357 30.3788 13.2835ZM16.6249 22.5627V15.4376L22.7952 19.0001L16.6249 22.5627Z" fill="#FEF5DA"></path>
                </svg>
              </a>
              <a href="#linkedin" className="social-circle" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M19 0C29.4864 0 38 8.51363 38 19C38 29.4864 29.4864 38 19 38C8.51363 38 0 29.4864 0 19C0 8.51363 8.51363 0 19 0ZM13.0598 29.6779V14.84H8.12688V29.6779H13.0598ZM30.8441 29.6779V21.169C30.8441 16.6113 28.4106 14.4911 25.1656 14.4911C22.5491 14.4911 21.377 15.9302 20.7208 16.9409V14.84H15.7891C15.8545 16.2322 15.7891 29.6779 15.7891 29.6779H20.7207V21.3914C20.7207 20.9479 20.7526 20.5045 20.8833 20.1875C21.2392 19.3017 22.0513 18.3841 23.4138 18.3841C25.1976 18.3841 25.9122 19.7452 25.9122 21.739V29.6779H30.8441ZM10.6266 7.68535C8.93891 7.68535 7.83624 8.79492 7.83624 10.2492C7.83624 11.6729 8.90536 12.8131 10.5613 12.8131H10.5932C12.3132 12.8131 13.3838 11.6729 13.3838 10.2492C13.3519 8.79492 12.3133 7.68535 10.6266 7.68535Z" fill="#FEF5DA"></path>
                </svg>
              </a>
              <a href="#facebook" className="social-circle" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M18.9274 37.9999L18.9444 38H18.9385L18.9274 37.9999ZM19.0615 38H19.0556L19.0726 37.9999L19.0615 38ZM18.8694 37.9996L18.8877 37.9997H18.8772L18.8694 37.9996ZM19.1228 37.9997H19.1123L19.1306 37.9996L19.1228 37.9997ZM18.8134 37.9992L18.8257 37.9993L18.8159 37.9992H18.8134ZM19.1841 37.9992L19.1743 37.9993L19.1866 37.9992H19.1841ZM19.2454 37.9985L19.2411 37.9986L19.2577 37.9984L19.2454 37.9985ZM18.7423 37.9984L18.7589 37.9986L18.7546 37.9985L18.7423 37.9984ZM19.3067 37.9976L19.2967 37.9978L19.3171 37.9975L19.3067 37.9976ZM18.6829 37.9975L18.7033 37.9978L18.6933 37.9976L18.6829 37.9975ZM19.3678 37.9966L19.3543 37.9968L19.3732 37.9964L19.3678 37.9966ZM18.6268 37.9964L18.6457 37.9968L18.6322 37.9966L18.6268 37.9964ZM18.5573 37.995L18.574 37.9954L18.571 37.9953L18.5573 37.995ZM19.429 37.9953L19.426 37.9954L19.4427 37.995L19.429 37.9953ZM18.4963 37.9935L18.5192 37.9941L18.5099 37.9938L18.4963 37.9935ZM19.4901 37.9938L19.4808 37.9941L19.5037 37.9935L19.4901 37.9938ZM19.5511 37.9922L19.5362 37.9927L19.5597 37.992L19.5511 37.9922ZM18.4403 37.992L18.4638 37.9927L18.4489 37.9922L18.4403 37.992ZM18.3869 37.9904L18.4036 37.9909L18.3878 37.9904L18.3734 37.9899L18.3869 37.9904ZM19.6122 37.9904L19.5964 37.9909L19.6131 37.9904L19.6266 37.9899L19.6122 37.9904ZM19.6731 37.9883L19.6648 37.9886L19.6904 37.9878L19.6731 37.9883ZM18.3096 37.9878L18.3352 37.9886L18.3269 37.9883L18.3096 37.9878ZM18.254 37.9857L18.2809 37.9866L18.266 37.9861L18.254 37.9857ZM19.734 37.9861L19.7191 37.9866L19.746 37.9857L19.734 37.9861ZM18.1995 37.9835L18.2257 37.9846L18.2052 37.9837L18.1995 37.9835ZM19.7948 37.9837L19.7743 37.9846L19.8005 37.9835L19.7948 37.9837ZM18.123 37.9801L18.1512 37.9814L18.1443 37.9812L18.123 37.9801ZM19.8557 37.9812L19.8488 37.9814L19.877 37.9801L19.8557 37.9812ZM18.0682 37.9776L18.0974 37.9789L18.0836 37.9783L18.0682 37.9776ZM19.9164 37.9783L19.9026 37.9789L19.9318 37.9776L19.9164 37.9783ZM18.0142 37.9748L18.0436 37.9763L18.0229 37.9754L18.0142 37.9748ZM19.9771 37.9754L19.9564 37.9763L19.9858 37.9748L19.9771 37.9754ZM20.0378 37.9722L20.0109 37.9736L20.0348 37.9723L20.0628 37.9708L20.0378 37.9722ZM17.9652 37.9723L17.9891 37.9736L17.9622 37.9722L17.9372 37.9708L17.9652 37.9723ZM20.0984 37.9688L20.0865 37.9694L20.1166 37.9677L20.0984 37.9688ZM17.8834 37.9677L17.9135 37.9694L17.9016 37.9688L17.8834 37.9677ZM17.8298 37.9645L17.8599 37.9663L17.8411 37.9653L17.8298 37.9645ZM20.1589 37.9653L20.1401 37.9663L20.1702 37.9645L20.1589 37.9653ZM17.7787 37.9613L17.8057 37.963L17.7805 37.9615L17.7551 37.9599L17.7787 37.9613ZM20.2195 37.9615L20.1943 37.963L20.2213 37.9613L20.2449 37.9599L20.2195 37.9615ZM20.2799 37.9576L20.2708 37.9581L20.2996 37.9562L20.2799 37.9576ZM17.7004 37.9562L17.7292 37.9581L17.7201 37.9576L17.7004 37.9562ZM17.6469 37.9525L17.6751 37.9545L17.6597 37.9535L17.6469 37.9525ZM20.3403 37.9535L20.3249 37.9545L20.3531 37.9525L20.3403 37.9535ZM17.5936 37.9487L17.6195 37.9506L17.5993 37.9492L17.5936 37.9487ZM20.4007 37.9492L20.3805 37.9506L20.4064 37.9487L20.4007 37.9492ZM17.5218 37.9433L17.5445 37.945L17.539 37.9446L17.5218 37.9433ZM20.461 37.9446L20.4555 37.945L20.4782 37.9433L20.461 37.9446ZM20.5212 37.94L20.5104 37.9408L20.5334 37.9389L20.5212 37.94ZM17.4666 37.9389L17.4896 37.9408L17.4788 37.94L17.4666 37.9389ZM17.4128 37.9345L17.4324 37.9362L17.4185 37.9351L17.4128 37.9345ZM20.5815 37.9351L20.5676 37.9362L20.5872 37.9345L20.5815 37.9351ZM17.3535 37.9296L17.3594 37.9301L17.3584 37.93L17.3535 37.9296ZM20.6416 37.93L20.6406 37.9301L20.6465 37.9296L20.6416 37.93ZM20.7017 37.9247L20.6963 37.9252L20.7098 37.924L20.7017 37.9247ZM17.2902 37.924L17.3037 37.9252L17.2983 37.9247L17.2902 37.924ZM17.2346 37.919L17.2446 37.9199L17.2383 37.9193L17.2346 37.919ZM20.7617 37.9193L20.7554 37.9199L20.7654 37.919L20.7617 37.9193ZM16.0312 37.769C6.95289 36.3421 0 28.4766 0 19C0 8.51365 8.51363 0 19 0C29.4864 0 38 8.51365 38 19C38 28.4766 31.0471 36.3421 21.9688 37.769V24.4922H26.3959L27.2383 19H21.9688V15.436C21.9688 13.9334 22.7049 12.4688 25.0651 12.4688H27.4609V7.79298C27.4609 7.79298 25.2866 7.42189 23.2078 7.42189C18.8678 7.42189 16.0312 10.0522 16.0312 14.8141V19H11.207V24.4922H16.0312V37.769Z" fill="#FEF5DA"></path>
                </svg>
              </a>
              <a href="#instagram" className="social-circle" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
                  <g clipPath="url(#clip0_3975_147)">
                    <path d="M19.001 15.2764C21.0593 15.2764 22.7246 16.9426 22.7246 19.001C22.7244 21.0591 21.0592 22.7246 19.001 22.7246C16.9428 22.7246 15.2775 21.0591 15.2773 19.001C15.2773 16.9427 16.9427 15.2764 19.001 15.2764Z" fill="#FEF5DA"></path>
                    <path fillRule="evenodd" clipRule="evenodd" d="M19.001 9.83594C21.9839 9.83594 22.3387 9.84875 23.5166 9.89941C24.6057 9.95007 25.1948 10.1341 25.5938 10.2861C26.1131 10.4888 26.4872 10.7294 26.8799 11.1221C27.2724 11.5146 27.5132 11.8881 27.7158 12.4072C27.8678 12.7999 28.0519 13.396 28.1025 14.4854C28.1532 15.663 28.165 16.0183 28.165 19.001C28.165 21.9836 28.1532 22.3387 28.1025 23.5166C28.0519 24.6057 27.8678 25.1948 27.7158 25.5938C27.5132 26.1129 27.2724 26.4864 26.8799 26.8789C26.4872 27.2716 26.1194 27.5122 25.5938 27.7148C25.2011 27.8668 24.6058 28.0509 23.5166 28.1016C22.3387 28.1522 21.9839 28.165 19.001 28.165C16.0181 28.165 15.6633 28.1522 14.4854 28.1016C13.3961 28.0509 12.8072 27.8668 12.4082 27.7148C11.8889 27.5122 11.5147 27.2716 11.1221 26.8789C10.7296 26.4864 10.4887 26.1129 10.2861 25.5938C10.1341 25.2011 9.95108 24.6057 9.90039 23.5166C9.84973 22.3387 9.83692 21.9836 9.83691 19.001C9.83691 16.0183 9.84974 15.663 9.90039 14.4854C9.95106 13.396 10.1341 12.8062 10.2861 12.4072C10.4887 11.8881 10.7296 11.5146 11.1221 11.1221C11.5147 10.7294 11.8889 10.4888 12.4082 10.2861C12.8009 10.1341 13.3961 9.95008 14.4854 9.89941C15.5176 9.84875 15.9167 9.83594 18 9.83594H19.001ZM19.001 13.2627C15.828 13.2627 13.2627 15.8343 13.2627 19.001C13.2629 22.1738 15.8345 24.7382 19.001 24.7383C22.1739 24.7383 24.7391 22.1675 24.7393 19.001C24.7393 15.828 22.174 13.2627 19.001 13.2627ZM24.9668 11.6924C24.2261 11.6925 23.6243 12.2935 23.624 13.0342C23.624 13.7751 24.2259 14.3768 24.9668 14.377C25.7078 14.377 26.3096 13.7752 26.3096 13.0342C26.3093 12.2934 25.7077 11.6924 24.9668 11.6924Z" fill="#FEF5DA"></path>
                    <path fillRule="evenodd" clipRule="evenodd" d="M19.002 0.158203C29.4079 0.158273 37.8438 8.59408 37.8438 19C37.8437 29.4059 29.4078 37.8417 19.002 37.8418C8.59603 37.8418 0.160226 29.4059 0.160156 19C0.160156 8.59403 8.59599 0.158203 19.002 0.158203ZM19.001 7.82227C15.9676 7.82227 15.5811 7.83461 14.3906 7.8916C13.2 7.9486 12.389 8.13247 11.6797 8.41113C10.945 8.69613 10.3179 9.07613 9.69727 9.70312C9.0766 10.3238 8.69661 10.9509 8.40527 11.6855C8.12661 12.3949 7.93641 13.2122 7.88574 14.3965C7.83508 15.587 7.81641 15.9671 7.81641 19.0068C7.81641 22.0401 7.82876 22.4205 7.88574 23.6172C7.94274 24.8078 8.12664 25.6188 8.40527 26.3281C8.69026 27.0628 9.07032 27.6899 9.69727 28.3105C10.3179 28.9312 10.945 29.3175 11.6797 29.6025C12.389 29.8812 13.2063 30.0651 14.3906 30.1221C15.5811 30.1791 15.9613 30.1914 19.001 30.1914C22.0343 30.1914 22.4147 30.1791 23.6113 30.1221C24.802 30.0651 25.6134 29.8812 26.3291 29.6025C27.0636 29.3176 27.6841 28.9311 28.3047 28.3105C28.9254 27.6899 29.3053 27.0628 29.5967 26.3281C29.869 25.6188 30.0592 24.8078 30.1162 23.6172C30.1669 22.4268 30.1855 22.0465 30.1855 19.0068C30.1855 15.9734 30.1732 15.5933 30.1162 14.3965C30.0592 13.2058 29.869 12.3949 29.5967 11.6855C29.3117 10.9509 28.9253 10.3238 28.3047 9.70312C27.6841 9.08252 27.0632 8.70245 26.3223 8.41113C25.6066 8.13251 24.796 7.9486 23.6055 7.8916C22.4148 7.8346 22.0346 7.82227 19.001 7.82227Z" fill="#FEF5DA"></path>
                  </g>
                  <defs>
                    <clipPath id="clip0_3975_147">
                      <rect width="38" height="38" fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Grid */}
        <div className="footer-columns">
          {/* Column 1: COMPANY */}
          <div className="footer-col">
            <h3 className="footer-heading">COMPANY</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Company/About Us/about-us.jsx */}
              <li><Link to="/about">About us</Link></li>
              {/* File path: src/components/Pages/Services/services.jsx */}
              <li><Link to="/services">All services</Link></li>
              {/* File path: src/components/Pages/Company/Olifant AI/olifant-ai.jsx */}
              <li><Link to="/tech">Olifant AI</Link></li>
              {/* File path: src/components/Pages/Company/Case-Studies/case-studies.jsx */}
              <li><Link to="/case-studies">Case studies</Link></li>
              {/* File path: src/components/Pages/Company/Pricing/pricing.jsx */}
              <li><Link to="/pricing">Pricing</Link></li>
              {/* File path: src/components/Pages/Company/Careers/careers.jsx */}
              <li className="footer-link-with-badge">
                <Link to="/careers">Careers</Link>
                <span className="hiring-badge">HIRING</span>
              </li>
              {/* File path: src/components/Pages/Company/Contact Us/contact.jsx */}
              <li><Link to="/contact">Contact us</Link></li>
            </ul>
          </div>

          {/* Column 2: AMAZON SERVICES */}
          <div className="footer-col">
            <h3 className="footer-heading">AMAZON SERVICES</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Amazon Services/Account Management/amazon-account-management.jsx */}
              <li><Link to="/amazon-services/account-management">Account Management</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Account Audit/amazon-account-audit.jsx */}
              <li><Link to="/amazon-services/account-audit">Account Audit</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Listing Optimization/amazon-listing-optimization.jsx */}
              <li><Link to="/amazon-services/listing-optimization">Listing Optimization</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Amazon SEO/amazon-seo.jsx */}
              <li><Link to="/amazon-services/seo">Amazon SEO</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Product Launch/amazon-product-launch.jsx */}
              <li><Link to="/amazon-services/product-launch">Product Launch</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Brand Management/amazon-brand-management.jsx */}
              <li><Link to="/amazon-services/brand-management">Brand Management</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Inventory Management/amazon-inventory-management.jsx */}
              <li><Link to="/amazon-services/inventory-management">Inventory Management</Link></li>
              {/* File path: src/components/Pages/Amazon Services/International Expansion/amazon-international-expansion.jsx */}
              <li><Link to="/amazon-services/international-expansion">International Expansion</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Vendor Central/amazon-vendor-central-management.jsx */}
              <li><Link to="/amazon-services/vendor-central-management">Vendor Central</Link></li>
              {/* File path: src/components/Pages/Amazon Services/Amazon Consulting/amazon-consulting.jsx */}
              <li><Link to="/amazon-services/consulting">Amazon Consulting</Link></li>
            </ul>
          </div>

          {/* Column 3: AMAZON ADVERTISING + ACCOUNT RECOVERY */}
          <div className="footer-col">
            <h3 className="footer-heading">AMAZON ADVERTISING</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Amazon Advertising/Amazon PPC/amazon-ppc-management.jsx */}
              <li><Link to="/amazon-advertising/ppc">Amazon PPC</Link></li>
              {/* File path: src/components/Pages/Amazon Advertising/Amazon DSP/amazon-dsp-management.jsx */}
              <li><Link to="/amazon-advertising/dsp">Amazon DSP</Link></li>
              {/* File path: src/components/Pages/Amazon Advertising/PPC Audit/amazon-ppc-audit.jsx */}
              <li><Link to="/amazon-advertising/ppc-audit">PPC Audit</Link></li>
            </ul>

            <h3 className="footer-heading" style={{ marginTop: '24px' }}>ACCOUNT RECOVERY</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Amazon Recovery/Account Reinstatement/amazon-account-reinstatement.jsx */}
              <li><Link to="/amazon-recovery/account-reinstatement">Account Reinstatement</Link></li>
              {/* File path: src/components/Pages/Amazon Recovery/Account Health/amazon-account-health.jsx */}
              <li><Link to="/amazon-recovery/account-health">Account Health</Link></li>
            </ul>
          </div>

          {/* Column 4: CREATIVE STUDIO */}
          <div className="footer-col">
            <h3 className="footer-heading">CREATIVE STUDIO</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Creative Studio/A+ Content/amazon-a-plus-content.jsx */}
              <li><Link to="/creative-studio/a-plus-content">A+ Content</Link></li>
              {/* File path: src/components/Pages/Creative Studio/Storefront Design/amazon-storefront-design.jsx */}
              <li><Link to="/creative-studio/storefront-design">Storefront Design</Link></li>
              {/* File path: src/components/Pages/Creative Studio/Product Photo & Video/amazon-product-photgraphy-video.jsx */}
              <li><Link to="/creative-studio/product-photo-video">Product Photo &amp; Video</Link></li>
              {/* File path: src/components/Pages/Creative Studio/Brand Guidelines/amazon-brand-guidelines.jsx */}
              <li><Link to="/creative-studio/brand-guidelines">Brand Guidelines</Link></li>
              {/* File path: src/components/Pages/Creative Studio/Conversion Rate Optimization/amazon-conversion-rate-optimization.jsx */}
              <li><Link to="/creative-studio/conversion-rate-optimization">Conversion Rate Optimization</Link></li>
            </ul>
          </div>

          {/* Column 5: INDUSTRIES */}
          <div className="footer-col">
            <h3 className="footer-heading">INDUSTRIES</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Industries/industries.jsx */}
              <li><Link to="/industries">All industries</Link></li>
              {/* File path: src/components/Pages/Industries/Supplements & Health/supplements.jsx */}
              <li><Link to="/industries/supplements">Supplements &amp; Health</Link></li>
              {/* File path: src/components/Pages/Industries/Beauty & Personal Care/beauty-personal-care.jsx */}
              <li><Link to="/industries/beauty-personal-care">Beauty &amp; Personal Care</Link></li>
              {/* File path: src/components/Pages/Industries/Food & Beverage/food-beverage.jsx */}
              <li><Link to="/industries/food-beverage">Food &amp; Beverage</Link></li>
              {/* File path: src/components/Pages/Industries/Pet Products/pet.jsx */}
              <li><Link to="/industries/pet">Pet Products</Link></li>
              {/* File path: src/components/Pages/Industries/Home & Kitchen/home-kitchen.jsx */}
              <li><Link to="/industries/home-kitchen">Home &amp; Kitchen</Link></li>
              {/* File path: src/components/Pages/Industries/Sports & Outdoors/sports-outdoors.jsx */}
              <li><Link to="/industries/sports-outdoors">Sports &amp; Outdoors</Link></li>
              {/* File path: src/components/Pages/Industries/Fashion & Accessories/fashion-accesories.jsx */}
              <li><Link to="/industries/fashion-accessories">Fashion &amp; Accessories</Link></li>
              {/* File path: src/components/Pages/Industries/Electronics & Tech/electronics.jsx */}
              <li><Link to="/industries/electronics">Electronics &amp; Tech</Link></li>
              {/* File path: src/components/Pages/Industries/Baby & Kids/baby-kids.jsx */}
              <li><Link to="/industries/baby-kids">Baby &amp; Kids</Link></li>
            </ul>
          </div>

          {/* Column 6: RESOURCES + OFF-AMAZON GROWTH */}
          <div className="footer-col">
            <h3 className="footer-heading">RESOURCES</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Resources/Blog/blog.jsx */}
              <li><Link to="/resources/blog">Blog</Link></li>
              {/* File path: src/components/Pages/Resources/Original Research/research.jsx */}
              <li><Link to="/resources/research">Original research</Link></li>
              {/* File path: src/components/Pages/Resources/Guides/guides.jsx */}
              <li><Link to="/resources/guides">Guides</Link></li>
              {/* File path: src/components/Pages/Resources/Agency Comparisons/compare.jsx */}
              <li><Link to="/resources/compare">Agency comparisons</Link></li>
              {/* File path: src/components/Pages/Resources/Free Tools/tools.jsx */}
              <li><Link to="/resources/free-tools">Free tools</Link></li>
              {/* File path: src/components/Pages/Resources/Free Marketing Plan/free-marketing-plan.jsx */}
              <li><Link to="/resources/free-marketing-plan">Free marketing plan</Link></li>
            </ul>

            <h3 className="footer-heading" style={{ marginTop: '24px' }}>OFF-AMAZON GROWTH</h3>
            <ul className="footer-links">
              {/* File path: src/components/Pages/Services/Off-Amazon Growth/Meta Ads/meta-ads-management.jsx */}
              <li><Link to="/off-amazon-growth/meta-ads">Meta Ads</Link></li>
              {/* File path: src/components/Pages/Services/Off-Amazon Growth/Google Ads/google-ads-management.jsx */}
              <li><Link to="/off-amazon-growth/google-ads">Google Ads</Link></li>
              {/* File path: src/components/Pages/Services/Off-Amazon Growth/TikTok Ads/tiktok-ads-management.jsx */}
              <li><Link to="/off-amazon-growth/tiktok-ads">TikTok Ads</Link></li>
              {/* File path: src/components/Pages/Services/Off-Amazon Growth/Ad Creative/ad-creative.jsx */}
              <li><Link to="/off-amazon-growth/ad-creative">Ad Creative</Link></li>
              {/* File path: src/components/Pages/Services/Off-Amazon Growth/SEO & AEO/seo-aeo.jsx */}
              <li><Link to="/off-amazon-growth/seo-aeo">SEO &amp; AEO</Link></li>
            </ul>
          </div>
        </div>

        {/* Office Locations Row */}
        <div className="footer-locations">
          {/* New York */}
          <div className="location-item">
            <div className="location-header">
              <span className="flag-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <g clipPath="url(#clip0_3734_3347)">
                    <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="#F0F0F0"></path>
                    <path d="M15.3047 16.0001H32.0003C32.0003 14.556 31.8078 13.157 31.4491 11.8262H15.3047V16.0001Z" fill="#D80027"></path>
                    <path d="M15.3047 7.65245H29.6519C28.6725 6.0542 27.4202 4.64152 25.9601 3.47852H15.3047V7.65245Z" fill="#D80027"></path>
                    <path d="M15.9988 31.9997C19.7644 31.9997 23.2254 30.6982 25.9586 28.5215H6.03906C8.77219 30.6982 12.2333 31.9997 15.9988 31.9997Z" fill="#D80027"></path>
                    <path d="M2.34797 24.3478H29.6512C30.4375 23.0647 31.0473 21.6622 31.4484 20.1738H0.550781C0.951844 21.6622 1.56166 23.0647 2.34797 24.3478Z" fill="#D80027"></path>
                    <path d="M7.4115 2.49863H8.86956L7.51331 3.48394L8.03137 5.07825L6.67519 4.09294L5.319 5.07825L5.7665 3.70094C4.57237 4.69562 3.52575 5.861 2.66325 7.1595H3.13044L2.26712 7.78669C2.13262 8.01106 2.00362 8.239 1.88 8.47031L2.29225 9.73913L1.52313 9.18031C1.33194 9.58537 1.15706 9.99956 0.999875 10.4224L1.45406 11.8204H3.13044L1.77419 12.8057L2.29225 14.4L0.936063 13.4147L0.123687 14.0049C0.042375 14.6586 0 15.3243 0 16H16C16 7.1635 16 6.12175 16 0C12.8393 0 9.89281 0.916875 7.4115 2.49863ZM8.03137 14.4L6.67519 13.4147L5.319 14.4L5.83706 12.8057L4.48081 11.8204H6.15719L6.67519 10.2261L7.19319 11.8204H8.86956L7.51331 12.8057L8.03137 14.4ZM7.51331 8.14481L8.03137 9.73913L6.67519 8.75381L5.319 9.73913L5.83706 8.14481L4.48081 7.1595H6.15719L6.67519 5.56519L7.19319 7.1595H8.86956L7.51331 8.14481ZM13.7705 14.4L12.4143 13.4147L11.0581 14.4L11.5762 12.8057L10.2199 11.8204H11.8963L12.4143 10.2261L12.9323 11.8204H14.6087L13.2524 12.8057L13.7705 14.4ZM13.2524 8.14481L13.7705 9.73913L12.4143 8.75381L11.0581 9.73913L11.5762 8.14481L10.2199 7.1595H11.8963L12.4143 5.56519L12.9323 7.1595H14.6087L13.2524 8.14481ZM13.2524 3.48394L13.7705 5.07825L12.4143 4.09294L11.0581 5.07825L11.5762 3.48394L10.2199 2.49863H11.8963L12.4143 0.904312L12.9323 2.49863H14.6087L13.2524 3.48394Z" fill="#0052B4"></path>
                  </g>
                  <defs>
                    <clipPath id="clip0_3734_3347">
                      <rect width="32" height="32" fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <span className="location-city">NEW YORK</span>
            </div>
            <p className="location-address">1795 Baseline Rd, Grand Island, NY 14072</p>
            <a href="tel:+13322916320" className="location-phone">+1 332-291-6320</a>
          </div>

          {/* London */}
          <div className="location-item">
            <div className="location-header">
              <span className="flag-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <g clipPath="url(#clip0_4785_150)">
                    <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="#F0F0F0"></path>
                    <path d="M3.30709 6.25781C2.05028 7.893 1.10259 9.77769 0.550781 11.8251H8.87441L3.30709 6.25781Z" fill="#0052B4"></path>
                    <path d="M31.4485 11.8251C30.8967 9.77769 29.9489 7.893 28.6922 6.25781L23.125 11.8251H31.4485Z" fill="#0052B4"></path>
                    <path d="M0.550781 20.1738C1.10266 22.2212 2.05034 24.1059 3.30709 25.741L8.87422 20.1738H0.550781Z" fill="#0052B4"></path>
                    <path d="M25.7391 3.30716C24.1039 2.05034 22.2193 1.10266 20.1719 0.550781V8.87434L25.7391 3.30716Z" fill="#0052B4"></path>
                    <path d="M6.25781 28.6921C7.893 29.9489 9.77769 30.8966 11.8251 31.4485V23.125L6.25781 28.6921Z" fill="#0052B4"></path>
                    <path d="M11.825 0.550781C9.77762 1.10266 7.89294 2.05034 6.25781 3.30709L11.825 8.87428V0.550781Z" fill="#0052B4"></path>
                    <path d="M20.1719 31.4485C22.2192 30.8966 24.1039 29.9489 25.7391 28.6922L20.1719 23.125V31.4485Z" fill="#0052B4"></path>
                    <path d="M23.125 20.1738L28.6922 25.7411C29.9489 24.106 30.8967 22.2212 31.4485 20.1738H23.125Z" fill="#0052B4"></path>
                    <path d="M31.8646 13.9131H18.0871H18.087V0.135438C17.4038 0.0465 16.7073 0 16 0C15.2926 0 14.5962 0.0465 13.9131 0.135438V13.9129V13.913H0.135438C0.0465 14.5962 0 15.2927 0 16C0 16.7074 0.0465 17.4038 0.135438 18.0869H13.9129H13.913V31.8646C14.5962 31.9535 15.2926 32 16 32C16.7073 32 17.4038 31.9536 18.0869 31.8646V18.0871V18.087H31.8646C31.9535 17.4038 32 16.7074 32 16C32 15.2927 31.9535 14.5962 31.8646 13.9131Z" fill="#D80027"></path>
                    <path d="M20.1758 20.1739L27.3155 27.3136C27.6439 26.9854 27.9572 26.6422 28.256 26.2865L22.1434 20.1738H20.1758V20.1739Z" fill="#D80027"></path>
                    <path d="M11.8273 20.1738H11.8272L4.6875 27.3135C5.01575 27.6419 5.35894 27.9551 5.71469 28.254L11.8273 22.1413V20.1738Z" fill="#D80027"></path>
                    <path d="M11.8263 11.8255V11.8254L4.68659 4.68555C4.35822 5.0138 4.04497 5.35698 3.74609 5.71273L9.85878 11.8254L11.8263 11.8255Z" fill="#D80027"></path>
                    <path d="M20.1758 11.8264L27.3156 4.68653C26.9873 4.35816 26.6442 4.04491 26.2884 3.74609L20.1758 9.85878V11.8264Z" fill="#D80027"></path>
                  </g>
                  <defs>
                    <clipPath id="clip0_4785_150">
                      <rect width="32" height="32" fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <span className="location-city">LONDON</span>
            </div>
            <p className="location-address">13 Hawley Cres, London NW1 8NP</p>
            <a href="tel:+447360268750" className="location-phone">+44 7360 268750</a>
          </div>

          {/* Berlin */}
          <div className="location-item">
            <div className="location-header">
              <span className="flag-icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <g clipPath="url(#clip0_3657_39619)">
                    <path d="M0.996094 21.5651C3.25678 27.6578 9.12147 31.9999 16.0009 31.9999C22.8803 31.9999 28.745 27.6578 31.0057 21.5651L16.0009 20.1738L0.996094 21.5651Z" fill="#FFDA44"></path>
                    <path d="M16.0009 0C9.12147 0 3.25678 4.342 0.996094 10.4348L16.0009 11.8261L31.0057 10.4347C28.745 4.342 22.8803 0 16.0009 0Z" fill="black"></path>
                    <path d="M0.995188 10.4355C0.352063 12.1689 0 14.0436 0 16.0007C0 17.9579 0.352063 19.8326 0.995188 21.5659H31.0049C31.648 19.8326 32 17.9579 32 16.0007C32 14.0436 31.648 12.1689 31.0048 10.4355H0.995188Z" fill="#D80027"></path>
                  </g>
                  <defs>
                    <clipPath id="clip0_3657_39619">
                      <rect width="32" height="32" fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </span>
              <span className="location-city">BERLIN</span>
            </div>
            <p className="location-address">Strassmannstraße 123, 10249 Berlin</p>
            <a href="tel:+493091682234" className="location-phone">+49 30 9168 2234</a>
          </div>
        </div>

        {/* CEO Contact Banner */}
        <div className="ceo-banner">
          <div className="ceo-banner-left">
            <div className="ceo-icon-box" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="58" height="48" viewBox="0 0 58 48" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M37.3742 0.207033C37.1939 0.413032 36.6021 3.96155 36.6309 4.66377C36.6531 5.20321 37.3452 5.4736 37.8171 5.12723C37.9862 5.00312 38.1032 4.47772 38.3516 2.72765C38.6595 0.557342 38.6624 0.479277 38.446 0.239294C38.171 -0.0657021 37.6273 -0.0820787 37.3742 0.207033ZM41.5417 5.3054C39.7313 6.51505 39.4872 6.7176 39.4872 7.00966C39.4872 7.38115 39.821 7.74882 40.1582 7.74882C40.4445 7.74882 44.3707 5.18941 44.5233 4.90338C44.7573 4.46417 44.3606 3.93101 43.8007 3.93212C43.6882 3.93237 42.6716 4.55036 41.5417 5.3054ZM26.7313 5.32227C26.6975 5.35663 25.0417 5.44787 23.0517 5.52482C14.2497 5.86565 12.7483 5.96613 9.87388 6.40706C5.84079 7.02567 2.80548 7.97698 1.66897 8.97878C1.07791 9.49962 0.631693 10.3805 0.533325 11.2199C0.332787 12.933 1.08146 23.9343 1.59906 26.8797C1.94311 28.8377 3.04797 30.1428 4.74562 30.5967C5.65362 30.8394 8.71726 30.8421 11.1355 30.6023L12.8953 30.4279L14.8323 31.8632C15.8975 32.6526 17.7771 34.0466 19.009 34.9608C20.2408 35.8751 21.337 36.6571 21.4449 36.6986C21.7785 36.8269 22.1164 36.6208 22.4373 36.093C22.6066 35.8147 22.9479 35.2938 23.1958 34.9353L23.6464 34.2836L23.157 31.7778C22.8878 30.3997 22.6849 29.2546 22.7063 29.2331C22.7276 29.2118 23.4683 29.1759 24.3524 29.1532L25.9597 29.1121L26.1009 30.1783C26.6122 34.0381 28.8685 37.7029 32.0235 39.7978C32.5533 40.1494 32.9866 40.498 32.9866 40.5725C32.9866 40.647 32.8403 41.4788 32.6614 42.421C32.2253 44.719 32.2064 46.2598 32.6049 47.0277C33.3213 48.4079 33.4751 48.3814 35.4189 46.5436C37.2901 44.7746 38.7552 43.5384 39.9337 42.7341L40.8094 42.1363L42.3081 42.548C45.9998 43.5621 48.3373 43.5392 50.6331 42.4664C55.0391 40.4075 57.757 35.7218 57.4808 30.6605C57.1659 24.8908 53.6461 19.8531 47.9112 16.964C44.7949 15.394 41.3129 14.737 38.1968 15.1307C37.5359 15.2143 36.9351 15.3058 36.8613 15.3341C36.7685 15.3699 36.7259 14.8287 36.7223 13.5681C36.7161 11.4238 36.5309 10.5158 35.7939 9.01719C34.9557 7.31281 33.5055 6.10613 31.6732 5.58836C30.9903 5.39541 26.8767 5.1739 26.7313 5.32227ZM31.2501 6.92692C31.6103 7.0237 31.9801 7.17897 32.0716 7.27193C32.3517 7.55637 32.523 9.05918 32.4415 10.5193C32.4001 11.2642 32.2232 13.1481 32.0485 14.7057C31.7401 17.4583 31.722 17.5444 31.4083 17.7732C31.2307 17.9027 30.6069 18.4884 30.0219 19.0749C28.1252 20.9763 26.753 23.5427 26.299 26.0371C26.1885 26.6448 26.0738 27.2666 26.0444 27.419C25.9792 27.7557 26.0617 27.75 21.8865 27.702C17.825 27.6552 18.0849 27.3647 19.1621 30.7458C19.6094 32.1499 20.0124 33.456 20.0578 33.6485C20.133 33.9679 19.9805 33.8824 18.315 32.673C17.3111 31.9441 15.7555 30.7947 14.8583 30.1189L13.2267 28.8902L12.4052 29.0311C10.946 29.2811 8.36095 29.45 6.76327 29.3994C3.71459 29.3028 3.23452 28.7005 2.75618 24.3715C2.45776 21.6699 2.22312 18.3808 2.06649 14.7025C1.92409 11.3598 1.92716 11.2343 2.16229 10.7008C2.48241 9.97454 3.13162 9.53558 4.62664 9.03431C7.87782 7.94435 11.7669 7.38583 17.8389 7.1371C25.4578 6.82497 27.2873 6.73619 27.3445 6.67573C27.4629 6.55075 30.6017 6.75269 31.2501 6.92692ZM41.8969 9.52129C41.0809 9.62953 40.7684 9.72372 40.6397 9.90029C40.4187 10.2038 40.4239 10.3391 40.6708 10.6929C40.867 10.9741 40.9087 10.9804 42.0507 10.9002C44.0625 10.759 44.3876 10.6255 44.3915 9.93871C44.395 9.32798 43.935 9.25102 41.8969 9.52129ZM14.2546 10.1512C13.3495 10.3486 12.1086 10.8862 11.8208 11.2055C11.5506 11.5053 11.6792 12.0233 12.0682 12.2011C12.3117 12.3127 12.5258 12.2663 13.3219 11.9296C14.4377 11.4579 16.0373 11.2956 16.8738 11.5693C17.6069 11.8093 18.3538 12.3821 18.6946 12.9659C19.6077 14.5299 18.5206 16.1694 15.9483 17.1079C15.5715 17.2454 15.0245 17.4461 14.7327 17.5539C14.4409 17.6616 13.9906 17.952 13.732 18.199C13.0889 18.8131 13.0106 19.3062 13.3457 20.6346C13.4896 21.205 13.6073 21.8597 13.6073 22.0893C13.6073 22.6 13.8768 22.894 14.3451 22.894C15.0793 22.894 15.2854 21.9335 14.8339 20.616C14.699 20.2224 14.5886 19.7744 14.5886 19.6206C14.5886 19.2595 15.0528 18.8988 15.8528 18.6385C17.9288 17.9632 19.7031 16.6704 20.2465 15.4371C21.2071 13.2573 19.4421 10.6051 16.6877 10.0889C15.8339 9.92898 15.1989 9.94524 14.2546 10.1512ZM42.8703 16.6719C45.8592 17.2456 48.7174 18.7352 50.7828 20.7958C53.1228 23.1305 54.2912 25.7069 54.4185 28.8132C54.5414 31.8106 53.6905 34.2343 51.6822 36.6071C49.3151 39.4036 45.3512 41.0562 41.6143 40.8041L40.3684 40.7202L39.4065 41.365C38.3063 42.1027 37.0771 43.076 35.9444 44.1065C35.5136 44.4984 35.1451 44.8028 35.1253 44.783C35.1056 44.7632 35.1639 44.3875 35.255 43.948C35.3461 43.5086 35.4882 42.584 35.571 41.8932C35.7564 40.3461 35.7062 40.2438 34.4387 39.5793C33.0407 38.8467 32.1476 38.2003 31.1329 37.1865C28.2838 34.3402 27.0204 30.52 27.6479 26.6495C28.5238 21.2468 32.7192 17.257 38.322 16.4982C39.435 16.3474 41.6134 16.4307 42.8703 16.6719ZM42.1838 20.5853C41.4653 23.5655 39.8615 28.7069 38.8602 31.2393C38.6653 31.7321 38.506 32.1607 38.506 32.1918C38.506 32.2771 39.4863 32.9112 39.5309 32.8548C39.5521 32.8279 40.0822 31.8087 40.7089 30.5897C42.0534 27.9745 44.0362 24.6195 45.3895 22.6702L46.3569 21.2766L44.4496 20.3615C43.4004 19.8582 42.5233 19.4463 42.5002 19.4463C42.4772 19.4463 42.3348 19.9588 42.1838 20.5853ZM14.0229 23.9997C13.6638 24.1453 13.2394 24.7174 13.2394 25.0559C13.2394 25.456 13.7802 26.0501 14.2259 26.1396C14.6873 26.2322 15.3771 25.9642 15.56 25.6213C15.886 25.0096 15.6446 24.3187 15.012 24.0532C14.5445 23.8572 14.3942 23.8491 14.0229 23.9997ZM37.2795 33.3237C36.9072 33.4596 36.4219 34.0299 36.3496 34.4163C36.1283 35.6016 37.557 36.5043 38.7085 35.9065C39.0929 35.707 39.4872 35.0565 39.4872 34.6218C39.4872 34.2882 38.9894 33.5797 38.625 33.3945C38.3175 33.2383 37.6144 33.2013 37.2795 33.3237Z" fill="#FEF5DA"></path>
              </svg>
            </div>
            <div className="ceo-text-group">
              <span className="ceo-title">Have a question?</span>
              <span className="ceo-subtitle">Email our CEO.</span>
            </div>
          </div>

          <a href="mailto:alex@olifantdigital.com" className="ceo-email-pill">
            alex@olifantdigital.com
          </a>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Olifant Digital LLC (EIN: 61-2342574). All rights reserved.
          </p>

          <div className="footer-legal-links">
            {/* File path: src/components/Pages/Footer-Sub-Files/Privacy Policy/privacy-policy.jsx */}
            <Link to="/privacy-policy">Privacy Policy</Link>
            {/* File path: src/components/Pages/Footer-Sub-Files/Terms of Service/terms-of-service.jsx */}
            <Link to="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;