import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Microscope, Handshake, ArrowRight, CheckCircle2 } from 'lucide-react';
import { homeContent } from '../../content/home';

export const InteractivePillarExplorer: React.FC = () => {
  const { whatWeDo } = homeContent;
  const [selectedPillarIndex, setSelectedPillarIndex] = useState<number | null>(null);

  const pillarIcons = [BookOpen, Users, Microscope, Handshake];
  const pillarLinks = ['/learning-development', '/about', '/about', '/partnerships'];
  const pillarSubtitles = [
    'Structured curricula & foundational care certificates',
    'Professional standards, clinical safety & ethics',
    'Evidence-based aged care & knowledge exchange',
    'Cross-sector alliances across Africa and globally',
  ];

  return (
    <div className="space-y-8">
      {/* 4 Interactive Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {whatWeDo.items.map((pillar, index) => {
          const Icon = pillarIcons[index] || BookOpen;
          const isSelected = selectedPillarIndex === index;

          return (
            <div
              key={pillar.id}
              onClick={() => setSelectedPillarIndex(isSelected ? null : index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPillarIndex(isSelected ? null : index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              className={`relative bg-white rounded-2xl p-6 sm:p-7 border transition-all duration-300 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-warm ${
                isSelected
                  ? 'border-gold-warm ring-2 ring-gold-warm/40 shadow-elevated bg-gradient-to-b from-white to-ivory-light'
                  : 'border-gold-hairline hover:border-gold-warm/80 hover:shadow-lift hover:-translate-y-1'
              }`}
            >
              {/* Active selection badge */}
              {isSelected && (
                <div className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full bg-gold-warm text-teal-deep text-[10px] font-bold tracking-wider uppercase shadow-sm">
                  Active Focus
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 mb-5 ${
                  isSelected
                    ? 'bg-teal-deep text-gold-warm scale-105'
                    : 'bg-teal-healthcare/10 text-teal-healthcare group-hover:bg-teal-deep group-hover:text-gold-warm group-hover:scale-105'
                }`}
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold font-display text-teal-deep mb-2.5 group-hover:text-teal-healthcare transition-colors">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-charcoal/85 leading-relaxed mb-4">
                {pillar.description}
              </p>

              {/* Subtitle / Focus pill */}
              <div className="text-xs text-charcoal-muted border-t border-gold-hairline/40 pt-3">
                {pillarSubtitles[index]}
              </div>

              {/* Link CTA */}
              <div className="mt-4 pt-2 flex items-center justify-between text-xs font-semibold text-teal-deep group-hover:text-teal-healthcare transition-colors">
                <span>Explore details</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Interactive Detail Drawer when a pillar is selected */}
      {selectedPillarIndex !== null && (
        <div className="bg-white rounded-2xl border-2 border-gold-warm/50 p-6 sm:p-8 shadow-lift animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gold-hairline">
            <div className="flex items-center space-x-3">
              {React.createElement(pillarIcons[selectedPillarIndex], {
                className: 'w-6 h-6 text-gold-text',
              })}
              <h4 className="text-xl font-bold font-display text-teal-deep">
                {whatWeDo.items[selectedPillarIndex].title} — Institutional Focus
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPillarIndex(null)}
              className="text-xs font-semibold text-charcoal-muted hover:text-teal-deep px-3 py-1 rounded-md border border-gold-hairline hover:bg-ivory-warm"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-healthcare">
                Core Purpose
              </span>
              <p className="text-sm text-charcoal leading-relaxed">
                {whatWeDo.items[selectedPillarIndex].description}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-healthcare">
                Key Deliverables
              </span>
              <ul className="text-xs text-charcoal space-y-1.5">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-healthcare flex-shrink-0" />
                  <span>Person-centred care foundation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-healthcare flex-shrink-0" />
                  <span>Multidisciplinary knowledge standards</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-healthcare flex-shrink-0" />
                  <span>African contextual health alignment</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between items-start md:items-end">
              <span className="text-xs text-charcoal-muted mb-2">
                Learn more about this domain:
              </span>
              <Link
                to={pillarLinks[selectedPillarIndex]}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-teal-deep text-white hover:bg-teal-healthcare font-semibold text-xs transition-colors shadow-soft"
              >
                <span>Go to section</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
