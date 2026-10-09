import InteractiveProfile from '@/components/InteractiveProfile';
import { thContent } from '@/lib/content';

export const metadata = {
  title: 'โปรไฟล์บริษัทแบบอินเทอร์แอ็กทีฟ',
  description: 'สำรวจงานออกแบบ ติดตั้ง ทดสอบ และบำรุงรักษาระบบวิศวกรรมประกอบอาคารของ SS Integration ผ่านโปรไฟล์บริษัทแบบอินเทอร์แอ็กทีฟ',
  alternates: {
    canonical: 'https://www.ssintegration.co.th/3d-company-profile/',
    languages: {
      'th-TH': 'https://www.ssintegration.co.th/3d-company-profile/',
      en: 'https://www.ssintegration.co.th/3d-company-profile/en/',
    },
  },
  openGraph: {
    title: 'SS Integration — โปรไฟล์บริษัทแบบอินเทอร์แอ็กทีฟ',
    description: 'ระบบวิศวกรรมที่ทำให้อาคารทำงาน ตั้งแต่การประสานแบบจนถึงการบำรุงรักษา',
    type: 'website',
    locale: 'th_TH',
    alternateLocale: ['en_US'],
    images: [{ url: 'https://www.ssintegration.co.th/3d-company-profile/assets/scenes/01-partner-3d.webp', width: 1536, height: 1024, alt: 'ภาพระบบวิศวกรรมประกอบอาคารของ SS Integration' }],
  },
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SS Integration Co., Ltd.',
  alternateName: 'บริษัท เอส เอส อินทีเกรชัน จำกัด',
  foundingDate: '1998',
  slogan: 'Your Partner In Mechanical & Electrical Service Installation',
  url: 'https://www.ssintegration.co.th/',
  logo: 'https://www.ssintegration.co.th/img/SSI.svg',
  email: 'Estimate@ssintegration.co.th',
  telephone: '+66-2-751-9100',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '40/14 Bangna Tower C, Bangna-Trad Road',
    addressLocality: 'Bangplee',
    addressRegion: 'Samut Prakan',
    postalCode: '10540',
    addressCountry: 'TH',
  },
};

export default function ThaiProfilePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <InteractiveProfile content={thContent} />
    </>
  );
}
