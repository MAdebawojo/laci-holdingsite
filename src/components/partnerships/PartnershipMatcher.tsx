import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Building,
  Cpu,
  Landmark,
  TrendingUp,
  ArrowRight,
  Handshake,
  CheckCircle2,
} from 'lucide-react';
import { partnershipsContent } from '../../content/partnerships';

export const PartnershipMatcher: React.FC = () => {
  const { categories } = partnershipsContent;
  const [selectedId, setSelectedId] = useState<string>(categories[0].id);

  const categoryIcons: Record<string, React.ElementType> = {
    academic: GraduationCap,
    healthcare: Building,
    industry: Cpu,
    government: Landmark,
    investment: TrendingUp,
  };

  const selectedCategory =
    categories.find((c) => c.id === selectedId) || categories[0];
  const Icon = categoryIcons[selectedCategory.id] || Handshake;

  return (
    <div className="bg-white rounded-2xl border border-gold-hairline p-6 sm:p-10 shadow-soft space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-gold-text">
          Interactive Collaboration Matcher
        </span>
        <h3 className="text-2xl font-bold font-display text-teal-deep mt-1 mb-2">
          Select Your Organisation Type
        </h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          Explore how LACI collaborates across education, healthcare delivery, technology, government, and strategic investment.
        </p>
      </div>

      {/* 5 Sector Interactive Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {categories.map((cat) => {
          const CatIcon = categoryIcons[cat.id] || Handshake;
          const isSelected = selectedId === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedId(cat.id)}
              className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between space-y-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-warm ${isSelected
                  ? 'border-gold-warm bg-teal-deep text-white shadow-md ring-2 ring-gold-warm/40'
                  : 'border-gold-hairline bg-ivory-light/60 hover:bg-white hover:border-gold-warm/60 text-charcoal'
                }`}
            >
              <CatIcon
                className={`w-5 h-5 transition-colors ${isSelected ? 'text-gold-warm' : 'text-teal-healthcare group-hover:text-teal-deep'
                  }`}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold leading-snug line-clamp-2">
                {cat.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Detail Card */}
      <div className="p-6 sm:p-8 rounded-xl bg-ivory-light border border-gold-hairline/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-teal-healthcare/10 text-teal-healthcare flex items-center justify-center">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xl font-bold font-display text-teal-deep">
                {selectedCategory.title}
              </h4>
              <span className="text-xs text-charcoal-muted font-medium">
                Strategic Collaboration Route
              </span>
            </div>
          </div>

          {/* <Link
            to={
              selectedCategory.id === 'investment'
                ? '/contact?enquiry=investment'
                : '/contact?enquiry=partnership'
            }
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-teal-deep text-white hover:bg-teal-hover font-semibold text-xs tracking-wide transition-colors shadow-sm shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link> */}
          <Link
            to='/contact'
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-teal-deep text-white hover:bg-teal-hover font-semibold text-xs tracking-wide transition-colors shadow-sm shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <p className="text-sm sm:text-base text-charcoal/90 leading-relaxed whitespace-pre-line">
          {selectedCategory.description}
        </p>

        <div className="pt-4 border-t border-gold-hairline/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-charcoal-muted">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-teal-healthcare flex-shrink-0" />
            <span>Shared institutional value</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-teal-healthcare flex-shrink-0" />
            <span>Evidence-based care standards</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-teal-healthcare flex-shrink-0" />
            <span>Long-term workforce impact</span>
          </div>
        </div>
      </div>
    </div>
  );
};
