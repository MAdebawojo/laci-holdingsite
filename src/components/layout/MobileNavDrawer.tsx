import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { NavItem } from '../../content/types';
import { Button } from '../ui/Button';

export interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  ctaButton: {
    label: string;
    href: string;
  };
  tagline: string;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  onClose,
  navItems,
  ctaButton,
  tagline,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus trapping and Esc key listener
  useEffect(() => {
    if (!isOpen) return;

    // Save previous active element
    const previousActiveElement = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement?.focus();
            event.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement?.focus();
            event.preventDefault();
          }
        }
      }
    };

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 flex lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-teal-darker/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="relative ml-auto w-full max-w-sm bg-ivory-warm h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto border-l border-gold-hairline"
      >
        <div>
          {/* Header row with close button */}
          <div className="flex items-center justify-between pb-4 border-b border-gold-hairline mb-6">
            <span className="font-display font-bold text-teal-deep text-lg">Menu</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg text-charcoal hover:text-teal-deep hover:bg-gold-subtle/50 transition-colors focus:ring-2 focus:ring-teal-deep"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={onClose}
                end={item.href === '/'}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-deep text-white font-semibold'
                      : 'text-charcoal hover:bg-gold-subtle/40 hover:text-teal-deep'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Drawer Content */}
        <div className="pt-6 border-t border-gold-hairline space-y-4">
          <Button
            variant="gold-pill"
            href={ctaButton.href}
            onClick={onClose}
            fullWidth
            size="lg"
          >
            {ctaButton.label}
          </Button>

          <p className="text-xs text-charcoal-muted italic leading-relaxed text-center px-2">
            "{tagline}"
          </p>
        </div>
      </div>
    </div>
  );
};
