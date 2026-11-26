import React from 'react';
import { Calendar } from 'lucide-react';

export interface EnrolmentNoticeProps {
  label?: string;
  className?: string;
}

export const EnrolmentNotice: React.FC<EnrolmentNoticeProps> = ({
  label = 'Enrolment anticipated Q2 2027 · Dates and fees to be confirmed',
  className = '',
}) => {
  return (
    <div
      role="note"
      aria-label="Enrolment timeframe and fee status"
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-subtle/80 border border-gold-hairline text-gold-text text-sm font-semibold tracking-wide shadow-sm ${className}`}
    >
      <Calendar className="w-4 h-4 text-gold-text flex-shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
};
