import React from 'react';
import { Link } from 'react-router-dom';
import { siteImages } from '../../content/images';
import { legalContent } from '../../content/legal';
import { navigationContent } from '../../content/navigation';

export const Footer: React.FC = () => {
  const { footer } = legalContent;
  const { navItems } = navigationContent;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-teal-darker text-ivory-warm border-t border-gold-hairline pt-14 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gold-hairline/40 items-start">
          {/* Brand & Identity Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block group focus-visible:ring-2 focus-visible:ring-gold-warm rounded-md">
              <div className="bg-white p-2 rounded-lg inline-flex items-center shadow-sm">
                <img
                  src={siteImages.logo.src}
                  alt={siteImages.logo.alt}
                  width={siteImages.logo.width}
                  height={siteImages.logo.height}
                  className="h-12 w-auto object-contain"
                />
              </div>
            </Link>

            <h3 className="text-xl font-bold font-display text-white">
              {footer.brand}
            </h3>

            <p className="text-sm text-ivory-warm/80 max-w-sm italic leading-relaxed">
              "{footer.tagline}"
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gold-warm">
              Navigation
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-ivory-warm/80 hover:text-gold-warm transition-colors py-1 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy"
                  className="text-ivory-warm/80 hover:text-gold-warm transition-colors py-1 inline-block"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-ivory-warm/80 hover:text-gold-warm transition-colors py-1 inline-block"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Institutional Notice */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-gold-warm">
              Governance & Entity
            </h4>
            <p className="text-xs text-ivory-warm/75 leading-relaxed">
              LACI – Lagos Aged-Care Institute is operated by {footer.companyName}, registered in {footer.country}.
            </p>
            <div className="pt-1">
              <span className="inline-block text-xs font-mono px-2.5 py-1 rounded bg-teal-deep text-gold-warm border border-gold-hairline/40">
                RC No. {footer.registrationNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-ivory-warm/70 space-y-3 md:space-y-0">
          <div>
            <p>{footer.legalLine}</p>
          </div>
          <div>
            <p>© {currentYear} {footer.companyName}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
