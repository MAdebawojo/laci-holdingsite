import { CardItem, PillarItem } from './types';

export const homeContent = {
  hero: {
    titleStart: 'Building a stronger future for aged care ',
    titleAccent: 'in Africa.',
    paragraphs: [
      'LACI - Lagos Aged-Care Institute is an emerging specialist institution focused on advancing aged-care education, professional development and workforce capacity in Nigeria and across Africa.',
      'We bring together healthcare knowledge, education, practical learning and innovation to help develop the skills, standards and professional capabilities needed to support older people with dignity, compassion and confidence.',
    ],
    primaryCta: {
      label: 'Discover LACI',
      href: '/about',
    },
    secondaryCta: {
      label: 'Explore Partnerships',
      href: '/partnerships',
    },
  },
  pillars: [
    {
      id: 'education-training',
      title: 'Education & Training',
      iconName: 'BookOpen',
    },
    {
      id: 'workforce-development',
      title: 'Workforce Development',
      iconName: 'Users',
    },
    {
      id: 'research-innovation',
      title: 'Research & Innovation',
      iconName: 'Microscope',
    },
    {
      id: 'strategic-partnerships',
      title: 'Strategic Partnerships',
      iconName: 'Handshake',
    },
  ] as PillarItem[],
  growingNeed: {
    heading: 'A growing need. A shared responsibility.',
    paragraphs: [
      "Africa's changing population and evolving healthcare needs make the development of effective and sustainable aged-care services increasingly important. Meeting this challenge requires more than healthcare provision. It requires knowledgeable and compassionate people, relevant education, practical skills and stronger collaboration across healthcare, education, government and industry.",
      'LACI is being developed to contribute to this agenda through aged-care education, workforce development and innovation.',
    ],
  },
  whatWeDo: {
    heading: 'What we do',
    items: [
      {
        id: 'education-and-training',
        title: 'Education and Training',
        description:
          'Developing accessible and structured learning opportunities that introduce individuals to the knowledge, principles and practical skills required in aged care.',
      },
      {
        id: 'workforce-development',
        title: 'Workforce Development',
        description:
          'Supporting the development of a skilled, compassionate and professional aged-care workforce.',
      },
      {
        id: 'research-and-innovation',
        title: 'Research and Innovation',
        description:
          'Encouraging knowledge exchange and innovative approaches to ageing, care delivery and professional practice.',
      },
      {
        id: 'partnerships-and-collaboration',
        title: 'Partnerships and Collaboration',
        description:
          'Connecting academic institutions, healthcare providers, employers, government, industry and development partners to strengthen the aged-care ecosystem.',
      },
    ] as CardItem[],
  },
  ourApproachBand: {
    statement:
      'Education grounded in practice. Care centred on people. Innovation shaped by collaboration.',
    paragraph:
      'We believe that quality aged care begins with recognising the dignity, individuality and needs of every older person. Our approach brings together healthcare knowledge, professional education, practical learning and collaboration to help develop the capabilities needed for responsible and person-centred care.',
  },
  learningWithPurpose: {
    heading: 'Learning with purpose',
    paragraphs: [
      'LACI is developing a structured educational pathway for individuals interested in aged care and those seeking to strengthen their professional knowledge and capabilities. Our initial programme is the Foundation Certificate in Aged Care, designed to introduce essential knowledge and competencies for supporting older people safely and respectfully.',
    ],
    enrolmentNotice: {
      headline: 'Enrolment anticipated Q2 2027',
      details:
        'Enrolment is anticipated in Q2 2027. Enrolment dates and programme fees are to be confirmed. Prospective learners are invited to register their interest.',
      chip: 'Enrolment anticipated Q2 2027 · Dates and fees to be confirmed',
    },
    primaryCta: {
      label: 'Explore Learning and Development',
      href: '/learning-development',
    },
    secondaryCta: {
      label: 'Register Your Interest',
      href: '/contact?enquiry=learning',
    },
  },
  workingTogether: {
    heading: 'Working together to advance aged care',
    paragraph:
      'LACI welcomes conversations with universities, healthcare organisations, aged-care providers, government institutions, professional bodies, investors and strategic partners.',
    cta: {
      label: 'Explore Partnership Opportunities',
      href: '/partnerships',
    },
  },
  closingStatement: {
    quote:
      'A better future for older people begins with the people who care for them. LACI is committed to helping build the knowledge, skills and partnerships that make that future possible.',
    primaryCta: {
      label: 'Contact LACI',
      href: '/contact',
    },
    secondaryCta: {
      label: 'Work with Us',
      href: '/partnerships',
    },
  },
};
