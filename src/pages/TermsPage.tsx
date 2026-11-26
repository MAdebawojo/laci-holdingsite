import React from 'react';
import { legalContent } from '../content/legal';
import { PageHero } from '../components/ui/PageHero';

export const TermsPage: React.FC = () => {
  const { termsOfUse } = legalContent;

  return (
    <div>
      <PageHero
        badge="Legal & Governance"
        title={termsOfUse.title}
        lead={termsOfUse.lead}
        breadcrumbs={[{ label: 'Terms of Use' }]}
      />

      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-gold-hairline p-8 sm:p-12 shadow-soft space-y-6 text-charcoal leading-relaxed">
          {termsOfUse.paragraphs.map((p, idx) => (
            <p key={idx} className="text-base sm:text-lg">
              {p}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};
