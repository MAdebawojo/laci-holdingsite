import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { contactContent } from '../content/contact';
import { PageHero } from '../components/ui/PageHero';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactDetailsTable } from '../components/contact/ContactDetailsTable';

export const ContactPage: React.FC = () => {
  const {
    header,
    introParagraphs,
    enquiryAreasTitle,
    enquiryAreas,
    closingStatement,
  } = contactContent;

  return (
    <div>
      <PageHero
        badge={header.badge}
        title={header.title}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Column: Context, Approved Enquiry Areas & Contact Table */}
          <div className="lg:col-span-5 space-y-8">
            {/* Introductory Context */}
            <div className="space-y-4 text-base sm:text-lg text-charcoal leading-relaxed">
              {introParagraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-lg font-medium text-teal-deep' : 'text-charcoal-muted'}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Approved Enquiry Areas List */}
            <div className="bg-white rounded-2xl border border-gold-hairline p-6 sm:p-8 shadow-soft">
              <h3 className="text-xl font-bold font-display text-teal-deep mb-4 pb-3 border-b border-gold-hairline">
                {enquiryAreasTitle}
              </h3>
              <ul className="space-y-3">
                {enquiryAreas.map((area, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-charcoal">
                    <CheckCircle2 className="w-4 h-4 text-teal-healthcare flex-shrink-0 mt-0.5" />
                    <span className="font-medium text-charcoal/90">{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Redesigned Contact Details Table with Top Alignment and Formatted Channels */}
            <ContactDetailsTable />

            {/* Closing Statement Quote */}
            <div className="p-5 rounded-2xl bg-ivory-light border border-gold-hairline text-sm text-charcoal-muted italic leading-relaxed">
              "{closingStatement}"
            </div>
          </div>

          {/* Right Column: Contact & Expression of Interest Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};
