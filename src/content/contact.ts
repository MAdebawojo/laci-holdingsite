import { ContactChannel, EnquiryOption } from './types';

export const contactContent = {
  header: {
    badge: 'Contact',
    title: 'Connect with LACI',
  },
  introParagraphs: [
    'We welcome enquiries from prospective learners, healthcare organisations, academic institutions, investors, development partners and other stakeholders interested in working with LACI.',
    'Whether you are interested in our educational programmes, institutional development or partnership opportunities, we would be pleased to hear from you.',
  ],
  enquiryAreasTitle: 'Enquiry areas',
  enquiryAreas: [
    'Learning and programme enquiries',
    'Academic and educational partnerships',
    'Healthcare and placement partnerships',
    'Investment and strategic partnerships',
    'Research and innovation collaboration',
    'General and institutional enquiries',
  ],
  enquiryOptions: [
    {
      value: 'learning',
      label: 'Register interest in the Foundation Certificate (anticipated Q2 2027)',
    },
    {
      value: 'learning-general',
      label: 'Learning and programme enquiries',
    },
    {
      value: 'academic-partnerships',
      label: 'Academic and educational partnerships',
    },
    {
      value: 'healthcare-partnerships',
      label: 'Healthcare and placement partnerships',
    },
    {
      value: 'investment',
      label: 'Investment and strategic partnerships',
    },
    {
      value: 'research-collaboration',
      label: 'Research and innovation collaboration',
    },
    {
      value: 'general-enquiry',
      label: 'General and institutional enquiries',
    },
  ] as EnquiryOption[],
  contactDetailsTitle: 'Contact details',
  contactChannels: [
    { channel: 'Official email', details: 'info@laciacademy.com' },
    { channel: 'Telephone', details: '+2348066117865' },
    { channel: 'Institutional address', details: 'C/o Medilag Consult Limited\nThird Floor, Administrative Building\nCollege of Medicine, University of Lagos (CMUL)\nPMB 12003, Idi-Araba\nSurulere, Lagos\nNigeria' },
  ] as ContactChannel[],
  closingStatement:
    "Let's work together to advance aged-care education, strengthen professional capabilities and improve the future of care for older people.",
  formNotes: {
    foundationCertificateNote:
      'Enrolment dates and programme fees are to be confirmed.',
    submissionSuccess:
      'Thank you for contacting LACI. Your enquiry has been received and our team will be in touch.',
    submissionError:
      'An error occurred while submitting your enquiry. Please try again or reach out later.',
  },
};
