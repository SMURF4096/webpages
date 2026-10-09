export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://www.ssintegration.co.th/3d-company-profile/sitemap.xml',
  };
}
