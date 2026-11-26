import React from 'react';
import { Button } from './Button';

export interface CtaBandProps {
  heading: string;
  lead?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  variant?: 'teal' | 'ivory';
  className?: string;
}

export const CtaBand: React.FC<CtaBandProps> = ({
  heading,
  lead,
  primaryCta,
  secondaryCta,
  variant = 'teal',
  className = '',
}) => {
  const isTeal = variant === 'teal';

  return (
    <section
      className={`py-14 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${
        isTeal
          ? 'bg-teal-deep text-white'
          : 'bg-ivory-light border-y border-gold-hairline text-charcoal'
      } ${className}`}
    >
      {/* Subtle background ornamentation */}
      {isTeal && (
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-teal-healthcare/20 to-transparent pointer-events-none"
        />
      )}

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display leading-tight mb-4 ${
            isTeal ? 'text-white' : 'text-teal-deep'
          }`}
        >
          {heading}
        </h2>

        {lead && (
          <p
            className={`text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed ${
              isTeal ? 'text-ivory-warm/85' : 'text-charcoal-muted'
            }`}
          >
            {lead}
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap items-center justify-center gap-4">
            {primaryCta && (
              <Button
                variant={isTeal ? 'gold-pill' : 'primary'}
                href={primaryCta.href}
                size="lg"
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button
                variant={isTeal ? 'white' : 'secondary'}
                href={secondaryCta.href}
                size="lg"
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
