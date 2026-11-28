import React from 'react';
import { learningContent } from '../content/learning';
import { siteImages } from '../content/images';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';
import { CurriculumExplorer } from '../components/learning/CurriculumExplorer';

export const LearningPage: React.FC = () => {
  const { header, introParagraphs, foundationCertificate, enrolmentInfo } = learningContent;

  return (
    <div>
      <PageHero
        badge={header.badge}
        title={header.title}
        breadcrumbs={[{ label: 'Learning & Development' }]}
        imageSrc={siteImages.learning.src}
        imageAlt={siteImages.learning.alt}
      />

      {/* Intro Narrative */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-5 text-lg text-charcoal leading-relaxed">
          {introParagraphs.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'text-xl font-medium text-teal-deep' : ''}>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Foundation Certificate in Aged Care with Interactive Curriculum Explorer */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-12 bg-white border-y border-gold-hairline">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-gold-text">
              Initial Programme
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-teal-deep mt-2 mb-4">
              {foundationCertificate.title}
            </h2>
            <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
              {foundationCertificate.description}
            </p>
          </div>

          {/* Interactive Curriculum & Pathway Explorer Component */}
          <CurriculumExplorer />

          {/* Enrolment Information Table / Card */}
          <div className="bg-ivory-light border border-gold-hairline rounded-2xl p-6 sm:p-10 shadow-soft">
            <h3 className="text-xl font-bold font-display text-teal-deep mb-4 pb-2 border-b border-gold-hairline">
              {enrolmentInfo.title}
            </h3>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gold-hairline/60">
                    <th scope="col" className="py-2.5 font-semibold text-teal-deep">
                      Current position
                    </th>
                    <th scope="col" className="py-2.5 font-semibold text-teal-deep">
                      Anticipated enrolment
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-hairline/30">
                  {enrolmentInfo.table.map((row, idx) => (
                    <tr key={idx} className="hover:bg-ivory-warm/30 transition-colors">
                      <td className="py-3 font-medium text-charcoal">{row.label}</td>
                      <td className="py-3 text-charcoal-muted">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm text-charcoal-muted mb-6 leading-relaxed">
              {enrolmentInfo.invitation}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-gold-hairline">
              <Button
                variant="gold-pill"
                size="md"
                href={enrolmentInfo.cta.href}
                className="shadow-sm"
              >
                {enrolmentInfo.cta.label}
              </Button>

              <span className="text-xs text-charcoal-muted italic">
                {enrolmentInfo.closingDisclaimer}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
