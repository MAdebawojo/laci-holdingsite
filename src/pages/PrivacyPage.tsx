import React from 'react';
import { legalContent } from '../content/legal';
import { PageHero } from '../components/ui/PageHero';

export const PrivacyPage: React.FC = () => {
  const { privacyPolicy } = legalContent;

  return (
    <div>
      <PageHero
        badge="Legal & Governance"
        title={privacyPolicy.title}
        lead={privacyPolicy.lead}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-gold-hairline p-8 sm:p-12 shadow-soft space-y-6 text-charcoal leading-relaxed">
          {privacyPolicy.paragraphs.map((p, idx) => (
            <p key={idx} className="text-base sm:text-lg">
              {p}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
};
