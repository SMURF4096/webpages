export const dynamic = 'force-static';

export default function sitemap() {
  return [
    {
      url: 'https://www.ssintegration.co.th/3d-company-profile/',
      lastModified: new Date('2026-09-01'),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { th: 'https://www.ssintegration.co.th/3d-company-profile/', en: 'https://www.ssintegration.co.th/3d-company-profile/en/' } },
    },
    {
      url: 'https://www.ssintegration.co.th/3d-company-profile/en/',
      lastModified: new Date('2026-09-01'),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { th: 'https://www.ssintegration.co.th/3d-company-profile/', en: 'https://www.ssintegration.co.th/3d-company-profile/en/' } },
    },
  ];
}
