import React from 'react';
import { Link } from 'react-router-dom';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold-pill' | 'white' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 ease-out min-h-[44px] text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'text-sm px-4 py-2 rounded-full gap-1.5',
    md: 'text-base px-6 py-2.5 rounded-full gap-2',
    lg: 'text-lg px-8 py-3.5 rounded-full gap-2.5 font-semibold',
  }[size];

  const variantStyles = {
    primary:
      'bg-teal-deep text-white hover:bg-teal-hover border border-teal-deep active:bg-teal-darker focus-visible:ring-teal-deep shadow-sm',
    secondary:
      'bg-transparent text-teal-deep border border-teal-deep hover:bg-teal-deep/10 active:bg-teal-deep/15 focus-visible:ring-teal-deep',
    'gold-pill':
      'bg-gold-warm text-teal-deep font-semibold hover:bg-gold-light active:bg-[#C2964C] border border-gold-warm focus-visible:ring-teal-deep shadow-sm',
    white:
      'bg-white text-teal-deep font-semibold hover:bg-ivory-light border border-white hover:border-gold-warm/40 focus-visible:ring-white shadow-sm',
    ghost:
      'bg-transparent text-teal-deep hover:bg-teal-deep/5 focus-visible:ring-teal-deep underline-offset-4 hover:underline',
  }[variant];

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${
    fullWidth ? 'w-full' : ''
  } ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link to={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
