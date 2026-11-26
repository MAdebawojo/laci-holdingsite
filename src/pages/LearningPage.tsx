import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { learningContent } from '../content/learning';
import { siteImages } from '../content/images';
import { PageHero } from '../components/ui/PageHero';
import { Button } from '../components/ui/Button';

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

      {/* Foundation Certificate in Aged Care */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-gold-hairline">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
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

          {/* Curriculum 9-item 2-column checklist */}
          <div className="bg-ivory-light border border-gold-hairline rounded-2xl p-6 sm:p-10 mb-8">
            <h3 className="text-lg font-bold font-display text-teal-deep mb-6">
              {foundationCertificate.curriculumIntro}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {foundationCertificate.curriculumItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-3 p-3.5 rounded-lg bg-white border border-gold-hairline/60"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-teal-healthcare flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base font-medium text-charcoal">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-charcoal-muted italic pt-4 border-t border-gold-hairline">
              {foundationCertificate.supervisedNote}
            </p>
          </div>

          {/* Enrolment Information Table / Card */}
          <div className="bg-white border border-gold-hairline rounded-2xl p-6 sm:p-10 shadow-soft">
            <h3 className="text-xl font-bold font-display text-teal-deep mb-4 pb-2 border-b border-gold-hairline">
              {enrolmentInfo.title}
            </h3>

            {/* <div className="overflow-x-auto mb-6">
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
                      <td className="py-3 text-charcoal-muted font-mono">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div> */}

            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-6">
              {enrolmentInfo.invitation}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" href={enrolmentInfo.cta.href}>
                {enrolmentInfo.cta.label}
              </Button>
            </div>

            {/* Closing disclaimer */}
            <div className="mt-8 pt-4 border-t border-gold-hairline flex items-start space-x-3 text-xs text-charcoal-light">
              <ShieldCheck className="w-4 h-4 text-teal-healthcare flex-shrink-0 mt-0.5" />
              <p>{enrolmentInfo.closingDisclaimer}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
