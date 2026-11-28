import React from 'react';
import { partnershipsContent } from '../content/partnerships';
import { siteImages } from '../content/images';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { CtaBand } from '../components/ui/CtaBand';
import { PartnershipMatcher } from '../components/partnerships/PartnershipMatcher';

export const PartnershipsPage: React.FC = () => {
  const { header, intro, categories, workTogetherBand } = partnershipsContent;

  return (
    <div>
      <PageHero
        badge={header.badge}
        title={header.title}
        breadcrumbs={[{ label: 'Partnerships' }]}
        imageSrc={siteImages.partnerships.src}
        imageAlt={siteImages.partnerships.alt}
      />

      {/* Intro Narrative */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <p className="text-xl font-medium text-teal-deep leading-relaxed">{intro}</p>
      </section>

      {/* Interactive Partnership Matcher */}
      <section className="py-10 px-4 sm:px-6 lg:px-10 xl:px-12 max-w-[1400px] mx-auto">
        <PartnershipMatcher />
      </section>

      {/* 5 Partnership Types as Cards */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 xl:px-12 bg-white border-y border-gold-hairline">
        <div className="max-w-[1400px] mx-auto">
          <SectionHeading
            badge="Collaborative Streams"
            title="Partnership Categories"
            lead="We invite dialogue across six core domains to build sustainable, high-quality aged-care models."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {categories.map((cat) => (
              <Card
                key={cat.id}
                title={cat.title}
                description={cat.description}
                variant="white"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Let's Work Together Band */}
      <CtaBand
        heading={workTogetherBand.heading}
        lead={workTogetherBand.paragraph}
        primaryCta={workTogetherBand.primaryCta}
        secondaryCta={workTogetherBand.secondaryCta}
        variant="teal"
      />
    </div>
  );
};
