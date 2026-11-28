import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { contactContent } from '../../content/contact';
import { CopyButton } from '../ui/CopyButton';

export const ContactDetailsTable: React.FC = () => {
  const { contactChannels, contactDetailsTitle } = contactContent;

  const getChannelIcon = (channel: string) => {
    const lower = channel.toLowerCase();
    if (lower.includes('email')) {
      return <Mail className="w-4 h-4" aria-hidden="true" />;
    }
    if (lower.includes('telephone') || lower.includes('phone')) {
      return <Phone className="w-4 h-4" aria-hidden="true" />;
    }
    if (lower.includes('address')) {
      return <MapPin className="w-4 h-4" aria-hidden="true" />;
    }
    return null;
  };

  const renderChannelDetail = (channel: string, details: string) => {
    const lower = channel.toLowerCase();

    // Email channel
    if (lower.includes('email') && details.includes('@')) {
      return (
        <div className="flex items-center space-x-2">
          <a
            href={`mailto:${details.trim()}`}
            className="text-teal-deep font-medium hover:text-teal-healthcare underline-offset-4 hover:underline transition-colors inline-block leading-relaxed"
            aria-label={`Send email to ${details.trim()}`}
          >
            {details}
          </a>
          <CopyButton text={details.trim()} label="Copy email address" />
        </div>
      );
    }

    // Telephone channel
    if (lower.includes('telephone') || lower.includes('phone')) {
      const cleanPhone = details.replace(/\s+/g, '');
      // Format Nigerian international number: +234 806 611 7865
      const formattedPhone =
        cleanPhone.startsWith('+234') && cleanPhone.length === 14
          ? `${cleanPhone.slice(0, 4)} ${cleanPhone.slice(4, 7)} ${cleanPhone.slice(7, 10)} ${cleanPhone.slice(10)}`
          : details;

      return (
        <div className="flex items-center space-x-2">
          <a
            href={`tel:${cleanPhone}`}
            className="text-teal-deep font-medium hover:text-teal-healthcare underline-offset-4 hover:underline transition-colors inline-block leading-relaxed"
            aria-label={`Call LACI at ${formattedPhone}`}
          >
            {formattedPhone}
          </a>
          <CopyButton text={formattedPhone} label="Copy phone number" />
        </div>
      );
    }

    // Institutional address: Preserves structured newlines with exact baseline alignment
    return (
      <div className="flex items-start justify-between group">
        <address className="not-italic text-charcoal/90 text-sm leading-relaxed whitespace-pre-line font-normal">
          {details}
        </address>
        <div className="pt-0.5 ml-2">
          <CopyButton text={details} label="Copy institutional address" />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-gold-hairline p-6 sm:p-8 shadow-soft">
      <h3 className="text-xl font-bold font-display text-teal-deep mb-5 pb-3 border-b border-gold-hairline">
        {contactDetailsTitle}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-gold-hairline/60">
              <th
                scope="col"
                className="pb-3 pr-4 text-xs font-bold uppercase tracking-wider text-teal-deep/80 w-[38%] min-w-[140px] sm:w-[34%]"
              >
                Contact channel
              </th>
              <th
                scope="col"
                className="pb-3 text-xs font-bold uppercase tracking-wider text-teal-deep/80"
              >
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gold-hairline/30">
            {contactChannels.map((item, index) => (
              <tr key={index} className="hover:bg-ivory-warm/30 transition-colors">
                <td className="py-4 pr-4 align-top font-semibold text-teal-deep">
                  <div className="flex items-start space-x-2.5">
                    <span className="p-1.5 rounded-lg bg-teal-healthcare/10 text-teal-healthcare shrink-0 mt-0.5">
                      {getChannelIcon(item.channel)}
                    </span>
                    <span className="leading-relaxed text-sm font-semibold text-teal-deep">
                      {item.channel}
                    </span>
                  </div>
                </td>
                <td className="py-4 align-top">
                  <div className="pt-0.5 text-sm text-charcoal leading-relaxed">
                    {renderChannelDetail(item.channel, item.details)}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
