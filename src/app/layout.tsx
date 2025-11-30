import type { Metadata } from 'next';
import { Montserrat, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Providers } from './providers';
import { Toaster } from 'react-hot-toast';

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Okapi Flow - Moda Masculina Premium | Estilo & Elegância',
  description: 'Descubra a elegância na moda masculina premium. Camisas sociais, calças de alta qualidade, blazers sofisticados e acessórios exclusivos. Descontos progressivos até 35% OFF, parcelamento em 12x e frete grátis. Renove seu guarda-roupa com estilo único.',
  keywords: 'moda masculina, roupas masculinas, camisas sociais, calças jeans, blazers, acessórios masculinos, loja online, ecommerce',
  authors: [{ name: 'Okapi Flow Team' }],
  creator: 'Okapi Flow',
  publisher: 'Okapi Flow',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Okapi Flow',
    title: 'Okapi Flow - Moda Masculina Premium | Estilo & Elegância',
    description: 'Descubra a elegância na moda masculina premium. Descontos progressivos até 35% OFF, parcelamento em 12x e frete grátis. Renove seu guarda-roupa com estilo único.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Okapi Flow - Moda Masculina Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@okapiflow',
    creator: '@okapiflow',
    title: 'Okapi Flow - Moda Masculina Premium | Estilo & Elegância',
    description: 'Descubra a elegância na moda masculina premium. Descontos progressivos até 35% OFF e frete grátis.',
    images: ['/images/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        <link rel="dns-prefetch" href="https://api.pexels.com" />
        
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Store',
              name: 'Okapi Flow',
              description: 'Loja de moda masculina premium',
              url: process.env.NEXT_PUBLIC_SITE_URL,
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'BR',
              },
            }),
          }}
        />
      </head>
      <body className={`${montserrat.variable} ${playfair.variable} font-sans antialiased`}>
        <Providers>
          <Header />
          <main className="min-h-screen pb-16 md:pb-0">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <MobileBottomNav />
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
