import { CardItem } from './types';

export const approachContent = {
  header: {
    badge: 'Our Approach',
    title: 'Learning, practice and innovation connected',
  },
  intro:
    'Quality aged care depends on more than technical knowledge. It requires practical competence, professional judgement, compassion, effective communication and an understanding of the needs and experiences of older people.',
  prioritiesTitle: "LACI's developing approach is built around five priorities:",
  priorities: [
    {
      id: 'priority-1',
      badge: '01',
      title: 'Person-centred care',
      description:
        'Promoting care that recognises the dignity, preferences, independence and individual circumstances of older people.',
    },
    {
      id: 'priority-2',
      badge: '02',
      title: 'Competency-focused education',
      description:
        'Emphasising the practical knowledge, skills and professional behaviours required in real care environments.',
    },
    {
      id: 'priority-3',
      badge: '03',
      title: 'Multidisciplinary expertise',
      description:
        'Recognising the contribution of medicine, nursing, physiotherapy, occupational therapy, social care, psychology, nutrition, public health and healthcare management.',
    },
    {
      id: 'priority-4',
      badge: '04',
      title: 'Digital and blended learning',
      description:
        'Exploring digital education as a way to improve access, flexibility and the reach of professional learning.',
    },
    {
      id: 'priority-5',
      badge: '05',
      title: 'Practice and workplace experience',
      description:
        'Seeking to connect education with practical experience through appropriate placements, supervised learning and engagement with healthcare and aged-care providers.',
    },
  ] as CardItem[],
  learningPhilosophy: {
    heading: 'Our learning philosophy',
    pillarStatement: 'Understand. Practise. Demonstrate. Develop.',
    description:
      'We want learners to develop not only an understanding of aged care, but also the confidence and practical competence to apply their learning responsibly.',
  },
};
