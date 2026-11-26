import React from 'react';
import { Link } from 'react-router-dom';

export interface PageHeroProps {
  badge?: string;
  title: string;
  lead?: string;
  imageSrc?: string;
  imageAlt?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  lead,
  imageSrc,
  imageAlt = '',
  breadcrumbs,
}) => {
  return (
    <section className="bg-ivory-light border-b border-gold-hairline pt-10 pb-12 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Optional Breadcrumb */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4 text-xs tracking-wider uppercase">
            <ol className="flex items-center space-x-2 text-charcoal-muted">
              <li>
                <Link to="/" className="hover:text-teal-deep transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <span className="text-gold-warm" aria-hidden="true">
                    /
                  </span>
                  {crumb.href ? (
                    <Link to={crumb.href} className="hover:text-teal-deep transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-teal-deep font-semibold" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={`${imageSrc ? 'lg:col-span-7' : 'lg:col-span-10'}`}>
            {badge && (
              <span className="inline-block text-xs uppercase tracking-wider font-semibold px-3 py-1 rounded-full bg-gold-subtle text-gold-text border border-gold-hairline mb-3">
                {badge}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-teal-deep leading-tight mb-4">
              {title}
            </h1>
            {lead && (
              <p className="text-lg sm:text-xl text-charcoal-muted leading-relaxed max-w-2xl">
                {lead}
              </p>
            )}
          </div>

          {imageSrc && (
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative rounded-2xl overflow-hidden shadow-lift border border-gold-hairline max-w-md w-full aspect-[16/10] bg-white">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  width={600}
                  height={375}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
