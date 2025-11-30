import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'Okapi Flow',
    description: 'Loja de moda masculina premium com as melhores marcas',
    url: baseUrl,
    logo: `${baseUrl}/images/logo.png`,
    image: `${baseUrl}/images/og-image.jpg`,
    telephone: '+55 84 99995-2710',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'BR',
      addressRegion: 'RN',
      addressLocality: 'Natal',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '14:00',
      },
    ],
    currenciesAccepted: 'BRL',
    paymentAccepted: ['Credit Card', 'Debit Card', 'Bank Transfer', 'PIX'],
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Catálogo de Produtos Okapi Flow',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: 'Roupas Masculinas Premium',
            category: 'Clothing',
          },
        },
      ],
    },
    sameAs: [
      'https://www.facebook.com/okapiflow',
      'https://www.instagram.com/okapiflow',
      'https://www.twitter.com/okapiflow',
    ],
  };

  return NextResponse.json(structuredData, {
    headers: {
      'Content-Type': 'application/ld+json',
      'Cache-Control': 'public, max-age=86400', // 24 horas
    },
  });
}