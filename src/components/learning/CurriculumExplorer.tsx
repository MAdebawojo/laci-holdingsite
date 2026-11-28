import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Sparkles, ArrowRight, Award } from 'lucide-react';
import { learningContent } from '../../content/learning';

export const CurriculumExplorer: React.FC = () => {
  const { foundationCertificate } = learningContent;
  const [activeCategory, setActiveCategory] = useState<'all' | 'foundation' | 'clinical'>('all');

  // Categorize curriculum items cleanly
  const foundationIndices = [0, 1, 2, 7, 8]; // Intro, Basic Care, Understanding Ageing, Communication, Ethics
  const clinicalIndices = [3, 4, 5, 6]; // Life Support, Infection Control, Vital Signs, Fall Prevention

  const filteredItems = foundationCertificate.curriculumItems.map((item, index) => {
    const isClinical = clinicalIndices.includes(index);
    const category = isClinical ? 'clinical' : 'foundation';
    return { item, index, category };
  }).filter((entry) => {
    if (activeCategory === 'all') return true;
    return entry.category === activeCategory;
  });

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gold-hairline/60">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-gold-warm" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-teal-deep">
            Interactive Curriculum Explorer
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeCategory === 'all'
                ? 'bg-teal-deep text-white shadow-sm ring-2 ring-gold-warm/60'
                : 'bg-white text-charcoal hover:bg-gold-subtle border border-gold-hairline'
            }`}
          >
            All Competencies ({foundationCertificate.curriculumItems.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('foundation')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeCategory === 'foundation'
                ? 'bg-teal-deep text-white shadow-sm ring-2 ring-gold-warm/60'
                : 'bg-white text-charcoal hover:bg-gold-subtle border border-gold-hairline'
            }`}
          >
            Person-Centred & Dignity ({foundationIndices.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveCategory('clinical')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeCategory === 'clinical'
                ? 'bg-teal-deep text-white shadow-sm ring-2 ring-gold-warm/60'
                : 'bg-white text-charcoal hover:bg-gold-subtle border border-gold-hairline'
            }`}
          >
            Clinical & Safety ({clinicalIndices.length})
          </button>
        </div>
      </div>

      {/* Grid of Interactive Competency Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(({ item, index, category }) => {
          const isClinical = category === 'clinical';
          return (
            <div
              key={index}
              className="bg-white rounded-xl p-5 border border-gold-hairline hover:border-gold-warm transition-all duration-300 shadow-soft hover:shadow-lift hover:-translate-y-0.5 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wide uppercase ${
                      isClinical
                        ? 'bg-teal-healthcare/10 text-teal-healthcare'
                        : 'bg-gold-subtle text-gold-text'
                    }`}
                  >
                    {isClinical ? 'Clinical Safety' : 'Person-Centred'}
                  </span>
                  <span className="text-xs font-mono font-medium text-charcoal-muted">
                    Module {index + 1}
                  </span>
                </div>

                <div className="flex items-start space-x-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-teal-healthcare flex-shrink-0 mt-1 group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  />
                  <h4 className="text-sm font-semibold text-teal-deep group-hover:text-teal-healthcare transition-colors leading-snug">
                    {item}
                  </h4>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-gold-hairline/40 text-[11px] text-charcoal-muted flex items-center justify-between">
                <span>Supervised practical focus</span>
                <ShieldCheck className="w-3.5 h-3.5 text-teal-healthcare/70" aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Pathway Timeline / Stepper */}
      <div className="bg-gradient-to-r from-teal-deep to-teal-darker rounded-2xl p-6 sm:p-8 text-white shadow-soft relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-gold-warm/10 blur-2xl pointer-events-none"
        />

        <div className="relative z-10 space-y-5">
          <div className="flex items-center space-x-2 text-gold-warm">
            <Award className="w-5 h-5" aria-hidden="true" />
            <h4 className="text-lg font-bold font-display text-white">
              Foundation Certificate Pathway (Anticipated Q2 2027)
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gold-light">
                Stage 1 — Complete
              </span>
              <div className="text-sm font-semibold text-white mt-1">
                Curriculum & Institutional Framework
              </div>
              <p className="text-xs text-ivory-warm/75 mt-1 leading-relaxed">
                Development of competency benchmarks and academic collaboration foundations.
              </p>
            </div>

            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 border-2 border-gold-warm shadow-md">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gold-warm">
                Stage 2 — Current
              </span>
              <div className="text-sm font-semibold text-white mt-1">
                Expressions of Interest
              </div>
              <p className="text-xs text-ivory-warm/75 mt-1 leading-relaxed">
                Prospective learners and care organisations register for upcoming announcements.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gold-light">
                Stage 3 — Q2 2027
              </span>
              <div className="text-sm font-semibold text-white mt-1">
                Anticipated Enrolment
              </div>
              <p className="text-xs text-ivory-warm/75 mt-1 leading-relaxed">
                Dates and programme fees to be confirmed; cohort onboarding begins.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-ivory-warm/80 italic">
              {learningContent.foundationCertificate.supervisedNote}
            </p>
            <Link
              to="/contact?enquiry=learning"
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-gold-warm text-teal-deep font-bold text-xs uppercase tracking-wider hover:bg-gold-light transition-all shadow-md shrink-0"
            >
              <span>Register Expression of Interest</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
