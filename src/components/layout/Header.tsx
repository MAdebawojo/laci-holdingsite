import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { navigationContent } from '../../content/navigation';
import { siteImages } from '../../content/images';
import { Button } from '../ui/Button';
import { MobileNavDrawer } from './MobileNavDrawer';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { tagline, navItems, ctaButton } = navigationContent;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gold-hairline/60 shadow-sm transition-all h-20 flex items-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 w-full">
          <div className="flex items-center justify-between">
            {/* Left: Official Brand Logo & Subtle Tagline */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              <Link
                to="/"
                className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-deep rounded-lg"
                aria-label="LACI Home"
              >
                <div className="bg-white p-1 rounded-md flex items-center justify-center">
                  <img
                    src={siteImages.logo.src}
                    alt={siteImages.logo.alt}
                    width={siteImages.logo.width}
                    height={siteImages.logo.height}
                    className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
                  />
                </div>
              </Link>

              {/* Tagline: Displayed on >= 1200px with balanced width */}
              <div className="hidden min-[1200px]:flex items-center pl-4 border-l border-gold-hairline max-w-[280px]">
                <span className="text-[11px] text-charcoal-muted italic leading-snug font-sans">
                  {tagline}
                </span>
              </div>
            </div>

            {/* Right Group: Navigation Links + Distinct Gap + CTA Button */}
            <div className="flex items-center">
              {/* Flat Navigation Links */}
              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center space-x-6 xl:space-x-7"
              >
                {navItems.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) =>
                      `text-sm font-medium whitespace-nowrap transition-colors py-2 relative ${
                        isActive
                          ? 'text-teal-deep font-semibold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold-warm after:rounded-full'
                          : 'text-charcoal/85 hover:text-teal-deep'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              {/* Dedicated Gap with Subtle Gold Hairline Divider before CTA */}
              <div className="hidden sm:flex items-center ml-6 lg:ml-8 xl:ml-9 pl-6 lg:pl-8 border-l border-gold-hairline/60 flex-shrink-0">
                <Button
                  variant="gold-pill"
                  size="sm"
                  href={ctaButton.href}
                  className="whitespace-nowrap px-6 py-2.5 text-sm font-semibold tracking-wide shadow-sm"
                >
                  {ctaButton.label}
                </Button>
              </div>

              {/* Hamburger Button for mobile/tablet */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden ml-3 p-2 rounded-lg text-teal-deep hover:bg-gold-subtle/50 transition-colors focus:ring-2 focus:ring-teal-deep"
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={navItems}
        ctaButton={ctaButton}
        tagline={tagline}
      />
    </>
  );
};
