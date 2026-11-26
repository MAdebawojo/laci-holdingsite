export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderContent {
  brandName: string;
  tagline: string;
  navItems: NavItem[];
  ctaButton: {
    label: string;
    href: string;
  };
}

export interface PillarItem {
  id: string;
  title: string;
  subtitle?: string;
  iconName: 'BookOpen' | 'Users' | 'Microscope' | 'Handshake' | 'GraduationCap' | 'Lightbulb';
}

export interface CardItem {
  id: string;
  title: string;
  description: string;
  iconName?: string;
  badge?: string;
}

export interface ContactChannel {
  channel: string;
  details: string;
}

export interface EnquiryOption {
  value: string;
  label: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}
