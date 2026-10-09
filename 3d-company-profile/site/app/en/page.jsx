import InteractiveProfile from '@/components/InteractiveProfile';
import { enContent } from '@/lib/content';

export const metadata = {
  title: 'Interactive Company Profile',
  description: 'Explore SS Integration’s coordinated building-services work, from engineering design and installation through commissioning and maintenance.',
  alternates: {
    canonical: 'https://www.ssintegration.co.th/3d-company-profile/en/',
    languages: {
      'th-TH': 'https://www.ssintegration.co.th/3d-company-profile/',
      en: 'https://www.ssintegration.co.th/3d-company-profile/en/',
    },
  },
  openGraph: {
    title: 'SS Integration — Interactive Company Profile',
    description: 'The systems that make buildings work, from coordinated design to lifecycle maintenance.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['th_TH'],
    images: [{ url: 'https://www.ssintegration.co.th/3d-company-profile/assets/scenes/01-partner-3d.webp', width: 1536, height: 1024, alt: 'SS Integration coordinated building-services environment' }],
  },
};

export default function EnglishProfilePage() {
  return <InteractiveProfile content={enContent} />;
}
