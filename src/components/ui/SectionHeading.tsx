import React from 'react';

export interface SectionHeadingProps {
  badge?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  lead,
  align = 'left',
  dark = false,
  className = '',
}) => {
  const alignmentClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignmentClasses} ${className}`}>
      {badge && (
        <span
          className={`inline-block text-xs uppercase tracking-wider font-semibold px-3 py-1 rounded-full mb-3 ${
            dark
              ? 'bg-gold-warm/20 text-gold-warm border border-gold-warm/40'
              : 'bg-gold-subtle text-gold-text border border-gold-hairline'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display leading-tight mb-4 ${
          dark ? 'text-white' : 'text-teal-deep'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            dark ? 'text-ivory-warm/80' : 'text-charcoal-muted'
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
};
