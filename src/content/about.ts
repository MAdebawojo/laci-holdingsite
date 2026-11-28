import { CardItem } from './types';

// TODO: founding ownership and Medilag wording to be confirmed before launch.
export const aboutContent = {
  header: {
    badge: 'About LACI',
    title: 'Advancing aged-care education and professional development across Africa',
  },
  narrative: [
    'LACI - Lagos Aged-Care Institute is an emerging specialist institution dedicated to aged-care education, professional training, workforce development and innovation.',
    'Established as LACI Academy Limited, a Nigerian private company, LACI seeks to contribute to the development of a more skilled, informed and professional aged-care sector. Our ambition is to connect education with practice, healthcare expertise with workforce needs, and local priorities with international knowledge and experience.',
  ],
  vision: {
    title: 'Our vision',
    text: 'To become a global leader in aged-care education, professional development and innovation in Africa.',
  },
  mission: {
    title: 'Our mission',
    text: 'To develop the knowledge, skills, professional capabilities and partnerships needed to improve the quality, accessibility and sustainability of aged care through education, training, research and collaboration.',
  },
  values: {
    title: 'Our values',
    items: [
      {
        id: 'dignity',
        title: 'Dignity',
        description: 'Recognising the individuality, rights and value of every older person.',
      },
      {
        id: 'compassion',
        title: 'Compassion',
        description: 'Promoting empathy, kindness and respect in all aspects of care.',
      },
      {
        id: 'professionalism',
        title: 'Professionalism',
        description:
          'Encouraging competence, responsibility, ethical conduct and continuous learning.',
      },
      {
        id: 'excellence',
        title: 'Excellence',
        description: 'Pursuing high standards in education, training and professional practice.',
      },
      {
        id: 'innovation',
        title: 'Innovation',
        description:
          'Supporting new ideas, technology and approaches that respond to changing care needs.',
      },
      {
        id: 'collaboration',
        title: 'Collaboration',
        description:
          'Believing that meaningful progress depends on working across disciplines and institutions.',
      },
    ] as CardItem[],
  },
  foundations: {
    title: 'Our foundations',
    paragraphs: [
      'LACI Academy Limited is founded by LivingIn Care Ltd and Medilag Consult Limited. The founding organisations bring together an aged-care sector perspective and a connection to medical and academic expertise.',
      'LACI is an independent legal entity. Its institutional relationships and formal academic collaborations will be developed through appropriate agreements.',
    ],
  },
};
