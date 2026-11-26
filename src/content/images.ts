import { ImageAsset } from './types';

export interface SiteImages {
  logo: ImageAsset;
  hero: ImageAsset;
  about: ImageAsset;
  learning: ImageAsset;
  approach: ImageAsset;
  partnerships: ImageAsset;
}

/**
 * Central Image Manifest for LACI.
 * All image assets, paths, dimensions, and respectful descriptive alt texts
 * are centralized here for easy future updates and asset swaps.
 */
export const siteImages: SiteImages = {
  logo: {
    src: '/assets/logo.png',
    alt: 'LACI – Lagos Aged-Care Institute',
    width: 600,
    height: 338,
  },
  hero: {
    src: '/assets/photo-hero.png',
    alt: 'Smiling older African woman in an patterned headwrap alongside a supportive healthcare professional in teal scrubs',
    width: 1200,
    height: 675,
  },
  about: {
    src: '/assets/photo-dashiki.png',
    alt: 'Educator in a traditional patterned dashiki guiding healthcare students around a seminar table in an academic setting',
    width: 1200,
    height: 675,
  },
  learning: {
    src: '/assets/photo-classroom.png',
    alt: 'Care learners engaged in a modern, collaborative classroom session with digital display screens and learning modules',
    width: 1200,
    height: 675,
  },
  approach: {
    src: '/assets/photo-homevisit.png',
    alt: 'Healthcare practitioner respectfully supporting an older woman with a blood pressure check in a comfortable home environment',
    width: 1200,
    height: 675,
  },
  partnerships: {
    src: '/assets/photo-team.png',
    alt: 'Three dedicated healthcare and aged-care professionals collaborating with a digital tablet in a clinical facility',
    width: 1200,
    height: 675,
  },
};
