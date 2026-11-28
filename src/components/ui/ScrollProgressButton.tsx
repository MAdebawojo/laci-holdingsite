import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollProgressButton: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, currentScroll / totalScroll)));
      }

      setIsVisible(currentScroll > 240);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <button
      onClick={scrollToTop}
      type="button"
      className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-white text-teal-deep shadow-lift hover:shadow-elevated hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-warm group border border-gold-hairline/60"
      aria-label={`Scroll to top (${Math.round(scrollProgress * 100)}% page scrolled)`}
      title="Scroll back to top"
    >
      <div className="relative w-10 h-10 flex items-center justify-center">
        {/* SVG Progress Ring */}
        <svg
          className="absolute inset-0 w-10 h-10 -rotate-90 transform"
          viewBox="0 0 44 44"
          aria-hidden="true"
        >
          {/* Background Track */}
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="transparent"
            stroke="rgba(213, 168, 91, 0.2)"
            strokeWidth="2.5"
          />
          {/* Active Progress Fill */}
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="transparent"
            stroke="#D5A85B"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-150 ease-out"
          />
        </svg>

        {/* Arrow Icon */}
        <ArrowUp
          className="w-4 h-4 text-teal-deep group-hover:-translate-y-0.5 transition-transform duration-200"
          aria-hidden="true"
        />
      </div>
    </button>
  );
};
