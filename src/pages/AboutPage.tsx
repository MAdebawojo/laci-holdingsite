import React from 'react';
import { Target, Compass } from 'lucide-react';
import { aboutContent } from '../content/about';
import { siteImages } from '../content/images';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';

// TODO: founding ownership and Medilag wording to be confirmed before launch.
export const AboutPage: React.FC = () => {
  const { header, narrative, vision, mission, values, foundations } = aboutContent;

  return (
    <div>
      <PageHero
        badge={header.badge}
        title={header.title}
        breadcrumbs={[{ label: 'About LACI' }]}
        imageSrc={siteImages.about.src}
        imageAlt={siteImages.about.alt}
      />

      {/* Narrative Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-6 text-lg text-charcoal leading-relaxed">
          {narrative.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'text-xl font-medium text-teal-deep' : ''}>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Vision & Mission Featured Panels */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-gold-hairline">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="p-8 sm:p-10 rounded-2xl bg-ivory-light border border-gold-hairline shadow-soft flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-warm/20 text-gold-text border border-gold-hairline flex items-center justify-center mb-6">
                <Target className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-teal-deep mb-4">
                {vision.title}
              </h2>
              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
                {vision.text}
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="p-8 sm:p-10 rounded-2xl bg-teal-deep text-white border border-teal-healthcare/40 shadow-soft flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gold-warm/20 text-gold-warm border border-gold-warm/30 flex items-center justify-center mb-6">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-white mb-4">
                {mission.title}
              </h2>
              <p className="text-base sm:text-lg text-ivory-warm/85 leading-relaxed">
                {mission.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values (6 Cards) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading
          badge="Core Principles"
          title={values.title}
          lead="The enduring values guiding our educational standards, professional ethics, and collaborative ethos."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {values.items.map((val) => (
            <Card
              key={val.id}
              title={val.title}
              description={val.description}
              variant="white"
            />
          ))}
        </div>
      </section>

      {/* Foundations Section */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-ivory-light border-t border-gold-hairline">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-widest font-semibold text-gold-text">
            Institutional Origins
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-teal-deep mt-2 mb-6">
            {foundations.title}
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-charcoal-muted leading-relaxed">
            {foundations.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
