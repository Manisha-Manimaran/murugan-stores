import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const siteConfig = {
  phone: '+919876543210',
  whatsapp: '919876543210',
};

export const metadata: Metadata = {
  title: 'Murugan Stores - Your Trusted Mobile Store Since 2015',
  description:
    'Genuine smartphones, expert advice, exchange offers, EMI options and after-sales support under one roof. Visit our showroom today.',
  keywords: [
    'mobile store',
    'smartphone shop',
    'phone exchange',
    'mobile repair',
    'EMI mobile',
    'mobile accessories',
    'Mumbai mobile store',
  ],
  openGraph: {
    title: 'Murugan Stores - Your Trusted Mobile Store Since 2015',
    description: 'Genuine smartphones, exchange offers, EMI, and expert service.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Murugan Stores',
  },
  robots: 'index, follow',
  other: {
    'application/ld+json': JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Murugan Stores',
      description: 'Premium mobile phone store offering sales, exchange, repairs, and accessories.',
      url: 'https://muruganstores.com',
      telephone: '+919876543210',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '123, Main Street',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400001',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 19.076,
        longitude: 72.8777,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Sunday',
          opens: '11:00',
          closes: '18:00',
        },
      ],
      sameAs: [
        'https://instagram.com/yourstore',
        'https://facebook.com/yourstore',
      ],
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <FloatingWhatsApp
          phone={siteConfig.whatsapp}
          message="Hi! I visited your website and would like to make an enquiry."
        />
      </body>
    </html>
  );
}
