import React from 'react';
import { approachContent } from '../content/approach';
import { siteImages } from '../content/images';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';

export const ApproachPage: React.FC = () => {
  const { header, intro, prioritiesTitle, priorities, learningPhilosophy } = approachContent;

  return (
    <div>
      <PageHero
        badge={header.badge}
        title={header.title}
        breadcrumbs={[{ label: 'Our Approach' }]}
        imageSrc={siteImages.approach.src}
        imageAlt={siteImages.approach.alt}
      />

      {/* Intro Narrative */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <p className="text-xl font-medium text-teal-deep leading-relaxed">{intro}</p>
      </section>

      {/* 5 Priorities as Cards */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-gold-hairline">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Strategic Focus"
            title={prioritiesTitle}
            lead="Guiding priorities designed to connect academic rigor with frontline clinical and community realities."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {priorities.map((item) => (
              <Card
                key={item.id}
                badge={item.badge}
                title={item.title}
                description={item.description}
                variant="ivory"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Learning Philosophy Typographic Feature */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-teal-deep text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-gold-warm/20 text-gold-warm border border-gold-warm/40">
            {learningPhilosophy.heading}
          </span>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-display text-white tracking-tight leading-tight">
            {learningPhilosophy.pillarStatement}
          </h2>

          <div className="w-20 h-1 bg-gold-warm mx-auto rounded-full" aria-hidden="true" />

          <p className="text-lg sm:text-xl text-ivory-warm/85 leading-relaxed max-w-2xl mx-auto pt-2">
            {learningPhilosophy.description}
          </p>
        </div>
      </section>
    </div>
  );
};
