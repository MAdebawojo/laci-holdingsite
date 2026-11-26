import React from 'react';
import { BookOpen, Users, Microscope, Handshake } from 'lucide-react';
import { PillarItem } from '../../content/types';

export interface PillarStripProps {
  pillars: PillarItem[];
  className?: string;
}

const iconMap = {
  BookOpen: BookOpen,
  Users: Users,
  Microscope: Microscope,
  Handshake: Handshake,
  GraduationCap: BookOpen,
  Lightbulb: Microscope,
};

export const PillarStrip: React.FC<PillarStripProps> = ({ pillars, className = '' }) => {
  return (
    <div className={`relative bg-[#0E2C33] text-white overflow-hidden ${className}`}>
      {/* Top gentle wavy crest blending from ivory background into deep teal */}
      <div
        aria-hidden="true"
        className="absolute -top-1 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10"
      >
        <svg
          viewBox="0 0 1440 32"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-5 sm:h-8"
        >
          {/* Subtle gold accent line following the wave */}
          <path
            d="M0,18 C380,32 760,6 1140,22 C1260,26 1360,18 1440,8"
            stroke="#D5A85B"
            strokeWidth="1.5"
            strokeOpacity="0.6"
            fill="none"
          />
        </svg>
      </div>

      {/* Layered fluid gold & teal ribbon swooshes on the right edge (as seen in reference) */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 bottom-0 h-full w-48 sm:w-72 md:w-96 lg:w-[440px] pointer-events-none z-10"
      >
        <svg
          viewBox="0 0 440 140"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="gold-ribbon" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#C99846" stopOpacity="0.1" />
              <stop offset="40%" stopColor="#D5A85B" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E5C27C" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="teal-ribbon" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#173B43" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#286B70" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#1C4B52" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="gold-lower" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D5A85B" stopOpacity="0.2" />
              <stop offset="70%" stopColor="#D5A85B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#BA8631" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Deeper teal wave layer */}
          <path
            d="M20,140 C140,90 260,45 440,25 L440,75 C300,90 180,120 60,140 Z"
            fill="url(#teal-ribbon)"
          />

          {/* Sweeping upper gold ribbon */}
          <path
            d="M80,140 C190,80 290,25 440,8 L440,32 C310,48 220,95 120,140 Z"
            fill="url(#gold-ribbon)"
          />

          {/* Lower sweeping gold crescent on bottom-right corner */}
          <path
            d="M240,140 C300,118 370,112 440,128 L440,140 Z"
            fill="url(#gold-lower)"
          />
        </svg>
      </div>

      {/* Main Content: 4 Pillars with vertical gold dividers */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-gold-hairline/25 sm:divide-y-0 sm:divide-x sm:divide-gold-hairline/40 py-2 sm:py-3">
          {pillars.map((pillar) => {
            const IconComponent = iconMap[pillar.iconName] || BookOpen;
            return (
              <div
                key={pillar.id}
                className="py-5 sm:py-6 px-3 sm:px-6 flex items-center space-x-3.5 sm:space-x-4 group hover:bg-white/5 transition-colors duration-200"
              >
                {/* Gold outline icon */}
                <div className="flex-shrink-0 text-gold-warm group-hover:scale-105 transition-transform duration-200">
                  <IconComponent
                    className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.6]"
                    aria-hidden="true"
                  />
                </div>

                {/* Pillar Title */}
                <span className="text-sm sm:text-base font-semibold font-display tracking-tight text-ivory-warm leading-snug">
                  {pillar.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
