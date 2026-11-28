import { CardItem } from './types';

export const partnershipsContent = {
  header: {
    badge: 'Partnerships',
    title: 'Working together to build the future of aged care',
  },
  intro:
    'The development of a stronger aged-care sector requires collaboration across education, healthcare, government, business and communities. LACI welcomes engagement with organisations and individuals who share an interest in advancing aged-care education, professional development and workforce capacity.',
  categories: [
    {
      id: 'academic',
      title: 'Academic partnerships',
      description:
        'We welcome conversations with universities, medical schools, colleges and educational institutions interested in curriculum development, teaching collaboration, research and knowledge exchange.',
    },
    {
      id: 'healthcare',
      title: 'Healthcare and aged-care partnerships',
      description:
        'We are interested in engaging hospitals, clinics, care providers and employers in practical learning, workforce development, skills development and professional education.',
    },
    {
      id: 'industry',
      title: 'Industry and technology partnerships',
      description:
        'We welcome dialogue with organisations working in healthcare technology, digital education, assistive technology, ageing and wellbeing, and service innovation.',
    },
    {
      id: 'government',
      title: 'Government and development partnerships',
      description:
        'We seek opportunities to engage public institutions, development agencies, foundations and organisations interested in strengthening aged-care education and workforce capacity.',
    },
    {
      id: 'investment',
      title: 'Investment and strategic collaboration',
      description:
        'LACI offers an opportunity to engage with the development of a specialist education and workforce platform in an important and evolving area of healthcare. We welcome discussions with potential investors and strategic partners interested in institutional development, educational programmes, digital learning, practical training, research and innovation.',
    },
    {
      id: 'ecosystem',
      title: 'LivingIn Care Ecosystem',
      description:
        `Lagos Aged-Care Institute (LACI) Academy is part of the LivingIn Care Ecosystem.
1. Learn: LACI Academy and LivingIn Learn.
2. Work: LivingIn Pipeline, apprenticeship and placement services.
3. Care and Impact: LivingIn Care services, LivingIn Care Foundation and its community hubs and programmes`,
    },
  ] as CardItem[],
  workTogetherBand: {
    heading: "Let's work together",
    paragraph:
      'If your organisation shares our interest in advancing aged-care education and professional development, we would welcome a conversation.',
    primaryCta: {
      label: 'Partner with LACI',
      href: '/contact?enquiry=partnership',
    },
    secondaryCta: {
      label: 'Investment Enquiries',
      href: '/contact?enquiry=investment',
    },
  },
};
