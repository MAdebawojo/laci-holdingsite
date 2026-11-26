import { HeaderContent } from './types';

export const navigationContent: HeaderContent = {
  brandName: 'LACI – Lagos Aged-Care Institute',
  tagline: 'Advancing Aged-Care Education, Professional Excellence and Workforce Development in Africa.',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Learning & Development', href: '/learning-development' },
    { label: 'Our Approach', href: '/our-approach' },
    { label: 'Partnerships', href: '/partnerships' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaButton: {
    label: 'Partner with LACI',
    href: '/partnerships',
  },
};
