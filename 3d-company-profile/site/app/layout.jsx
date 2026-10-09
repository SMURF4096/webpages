import './globals.css';
import { withBasePath } from '@/lib/paths';

export const metadata = {
  metadataBase: new URL('https://www.ssintegration.co.th/3d-company-profile/'),
  title: {
    default: 'SS Integration — Interactive Company Profile',
    template: '%s | SS Integration',
  },
  description: 'Interactive company profile for SS Integration, a Thai mechanical and electrical building-services contractor established in 1998.',
  applicationName: 'SS Integration Company Profile',
  authors: [{ name: 'SS Integration Co., Ltd.' }],
  creator: 'SS Integration Co., Ltd.',
  publisher: 'SS Integration Co., Ltd.',
  formatDetection: { email: false, address: false, telephone: false },
  icons: { icon: withBasePath('/assets/ssi-logo.svg') },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f7f9fb',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        {children}
      </body>
    </html>
  );
}
