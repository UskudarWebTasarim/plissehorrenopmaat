export default function SchemaMarkup() {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Plisse Horren op Maat',
    description: 'Premium kwaliteit insectenwering en perdesystemen voor Nederland, Duitsland, België en Oostenrijk',
    url: 'https://plissehorrenopmaat.nl',
    telephone: '+905403363873',
    email: 'info@plissehorrenopmaat.nl',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Amsterdam',
      addressRegion: 'Noord-Holland',
      addressCountry: 'NL',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '52.3676',
      longitude: '4.9041',
    },
    areaServed: ['NL', 'DE', 'BE', 'AT', 'FR', 'CH'],
    priceRange: '€€€',
    openingHours: 'Mo-Su 00:00-23:59',
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Plisse Horren op Maat',
    url: 'https://plissehorrenopmaat.nl',
    logo: 'https://plissehorrenopmaat.nl/logo.png',
    description: 'Premium kwaliteit insectenwering en perdesystemen',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+905403363873',
      contactType: 'sales',
      availableLanguage: ['Dutch', 'Turkish', 'German', 'English'],
    },
    sameAs: [
      'https://www.facebook.com/FenetreSystems/',
      'https://www.instagram.com/fenetresystems/',
      'https://x.com/FenetreSystems',
      'https://www.linkedin.com/company/fenetresystems/',
    ],
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Plisse Horren op Maat',
    description: 'Hoogwaardige plisse horren en perdesystemen op maat gemaakt',
    image: 'https://plissehorrenopmaat.nl/products/plisse-horren.jpg',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: '45',
      highPrice: '120',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Plisse Horren op Maat',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '150',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Wat is de levertijd voor mijn bestelling?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Wij leveren binnen 4-10 werkdagen in heel Europa. Voor bestellingen binnen Nederland is de levertijd doorgaans 2-3 werkdagen, voor Duitsland en België 4-5 werkdagen, en voor andere Europese landen 7-10 werkdagen.',
        },
      },
      {
        '@type': 'Question',
        name: 'Bieden jullie montageservice aan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, wij bieden professionele montageservice aan in heel Nederland en andere Europese landen. Onze ervaren monteurs zijn gecertificeerd en hebben jarenlange ervaring.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wat is de garantie op uw producten?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Al onze producten komen met een 5-jarige garantie op materiaal- en fabricagefouten. Daarnaast bieden wij een 2-jarige garantie op professionele installatie.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
