import React from 'react';

export interface CardProps {
  title: string;
  description: string;
  badge?: string;
  icon?: React.ReactNode;
  variant?: 'white' | 'ivory' | 'teal';
  className?: string;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  badge,
  icon,
  variant = 'white',
  className = '',
  children,
}) => {
  const variantStyles = {
    white:
      'bg-white border border-gold-hairline shadow-soft hover:shadow-lift hover:border-gold-warm transition-all duration-300 text-charcoal',
    ivory:
      'bg-ivory-light border border-gold-hairline shadow-soft hover:shadow-lift transition-all duration-300 text-charcoal',
    teal:
      'bg-teal-deep text-white border border-teal-healthcare/40 shadow-soft hover:shadow-lift transition-all duration-300',
  }[variant];

  return (
    <div
      className={`relative p-6 sm:p-8 rounded-xl flex flex-col justify-between h-full group ${variantStyles} ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          {badge && (
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-md tracking-wider uppercase ${
                variant === 'teal'
                  ? 'bg-gold-warm/20 text-gold-warm border border-gold-warm/40'
                  : 'bg-gold-subtle text-gold-text border border-gold-hairline'
              }`}
            >
              {badge}
            </span>
          )}
          {icon && (
            <div
              className={`text-2xl ${
                variant === 'teal' ? 'text-gold-warm' : 'text-teal-healthcare'
              }`}
            >
              {icon}
            </div>
          )}
        </div>

        <h3
          className={`text-xl sm:text-2xl font-bold font-display mb-3 ${
            variant === 'teal' ? 'text-white' : 'text-teal-deep'
          }`}
        >
          {title}
        </h3>

        <p
          className={`text-base leading-relaxed whitespace-pre-line ${
            variant === 'teal' ? 'text-ivory-warm/85' : 'text-charcoal-muted'
          }`}
        >
          {description}
        </p>
      </div>

      {children && <div className="mt-6 pt-4 border-t border-gold-hairline">{children}</div>}
    </div>
  );
};
