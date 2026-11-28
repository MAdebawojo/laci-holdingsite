import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, HeartPulse, Building2, ArrowRight, Sparkles } from 'lucide-react';
import { useInView } from '../../hooks/useInView';

interface StatItemProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
}

const AnimatedStat: React.FC<StatItemProps> = ({
  end,
  suffix = '',
  prefix = '',
  label,
  sublabel,
}) => {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 1600; // ms

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutCubic
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * end));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, end]);

  return (
    <div
      ref={ref}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gold-hairline hover:border-gold-warm transition-all duration-300 shadow-soft hover:shadow-lift group"
    >
      <div className="text-3xl sm:text-4xl font-extrabold font-display text-teal-deep flex items-baseline tracking-tight">
        <span>{prefix}</span>
        <span>{isInView ? count : 0}</span>
        <span className="text-gold-warm ml-0.5">{suffix}</span>
      </div>
      <div className="mt-2 text-sm font-semibold text-teal-deep group-hover:text-teal-healthcare transition-colors">
        {label}
      </div>
      <div className="mt-1 text-xs text-charcoal-muted leading-relaxed">
        {sublabel}
      </div>
    </div>
  );
};

export const DemographicPulse: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'learners' | 'healthcare' | 'academic' | 'policy'>('learners');

  const perspectives = {
    learners: {
      title: 'Aspiring & Practicing Caregivers',
      icon: GraduationCap,
      description:
        'Equipping individuals with essential, person-centred competencies to support older people safely, respectfully and professionally.',
      highlight: 'Foundation Certificate in Aged Care (Anticipated Q2 2027)',
      actionText: 'Explore Learning Pathway',
      actionHref: '/learning',
    },
    healthcare: {
      title: 'Care Homes & Healthcare Providers',
      icon: HeartPulse,
      description:
        'Strengthening clinical care standards, geriatric support protocols and professional workforce capability across provider networks.',
      highlight: 'Collaborative Workforce Training & Quality Standards',
      actionText: 'Healthcare Partnerships',
      actionHref: '/partnerships',
    },
    academic: {
      title: 'Universities & Research Institutions',
      icon: Users,
      description:
        'Fostering knowledge exchange, clinical research and evidence-based aged-care pedagogical frameworks tailored to Africa.',
      highlight: 'Curriculum Innovation & Research Collaboration',
      actionText: 'Academic Collaboration',
      actionHref: '/partnerships',
    },
    policy: {
      title: 'Government & Development Partners',
      icon: Building2,
      description:
        'Partnering across sectors to help build the long-term workforce infrastructure required for an ageing continent.',
      highlight: 'Systemic Workforce Development & Ecosystem Building',
      actionText: 'Strategic Partnerships',
      actionHref: '/partnerships',
    },
  };

  const current = perspectives[activeTab];
  const IconComponent = current.icon;

  return (
    <div className="space-y-8 mt-12">
      {/* 3 Interactive Animated Stat Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <AnimatedStat
          end={3}
          suffix="x"
          label="Projected Demographic Growth"
          sublabel="Africa's population aged 60+ is projected to triple by 2050 (UN DESA)."
        />
        <AnimatedStat
          end={100}
          suffix="%"
          label="Person-Centred Focus"
          sublabel="Care grounded in recognising the dignity and individuality of every older person."
        />
        <AnimatedStat
          end={4}
          label="Core Institutional Pillars"
          sublabel="Education, Workforce Development, Research & Strategic Partnerships."
        />
      </div>

      {/* Interactive Perspective Selector */}
      <div className="bg-white rounded-2xl border border-gold-hairline p-6 sm:p-8 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gold-hairline/50">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-gold-text mb-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Interactive Stakeholder Perspective</span>
            </div>
            <h4 className="text-xl font-bold font-display text-teal-deep">
              How LACI is Contributing Across the Ecosystem
            </h4>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(perspectives) as Array<keyof typeof perspectives>).map((key) => {
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 capitalize ${
                    isActive
                      ? 'bg-teal-deep text-white shadow-sm ring-2 ring-gold-warm/60'
                      : 'bg-ivory-warm/80 text-charcoal hover:bg-gold-subtle hover:text-teal-deep'
                  }`}
                >
                  {key}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Content Panel */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center space-x-2 text-teal-healthcare">
              <IconComponent className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              <h5 className="text-lg font-bold font-display text-teal-deep">
                {current.title}
              </h5>
            </div>
            <p className="text-sm text-charcoal/90 leading-relaxed">
              {current.description}
            </p>
            <div className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-gold-subtle text-gold-text border border-gold-hairline/60">
              Key Focus: {current.highlight}
            </div>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <Link
              to={current.actionHref}
              className="inline-flex items-center space-x-2 text-sm font-semibold text-teal-deep hover:text-teal-healthcare group transition-colors px-4 py-2.5 rounded-xl bg-ivory-warm hover:bg-gold-subtle border border-gold-hairline"
            >
              <span>{current.actionText}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
