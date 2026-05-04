'use client';

import { translations, type Language } from '@/lib/translations';

interface TrustProps {
  lang: Language;
}

export default function Trust({ lang }: TrustProps) {
  const certifications = lang === 'nl' ? [
    { name: 'ISO 9001', description: 'Kwaliteitsmanagementsysteem' },
    { name: 'CE Markering', description: 'Europese conformiteit' },
    { name: 'TÜV Certified', description: 'Duitse kwaliteitskeurmerk' },
  ] : [
    { name: 'ISO 9001', description: 'Kalite yönetim sistemi' },
    { name: 'CE İşareti', description: 'Avrupa uyumluluğu' },
    { name: 'TÜV Sertifikalı', description: 'Alman kalite belgesi' },
  ];

  const testimonials = lang === 'nl' ? [
    {
      name: 'Jan de Vries',
      location: 'Amsterdam',
      text: 'Uitstekende kwaliteit en snelle levering. Zeer tevreden!',
    },
    {
      name: 'Maria Gonzalez',
      location: 'Rotterdam',
      text: 'Professionele installatie en geweldige service. Aanrader!',
    },
    {
      name: 'Peter Jansen',
      location: 'Utrecht',
      text: 'Beste horren die ik ooit heb gekocht. Top prijs-kwaliteit.',
    },
  ] : [
    {
      name: 'Ahmet Yılmaz',
      location: 'Amsterdam',
      text: 'Mükemmel kalite ve hızlı teslimat. Çok memnunum!',
    },
    {
      name: 'Ayşe Demir',
      location: 'Rotterdam',
      text: 'Profesyonel kurulum ve harika hizmet. Kesinlikle tavsiye ederim!',
    },
    {
      name: 'Mehmet Kaya',
      location: 'Utrecht',
      text: 'Şimdiye kadar aldığım en iyi sineklikler. Fiyat-performans harika.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Waarom Kiezen Voor Ons?' : 'Neden Bizi Seçmelisiniz?'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Gecertificeerde kwaliteit en betrouwbare service'
              : 'Sertifikalı kalite ve güvenilir hizmet'}
          </p>
        </div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">{cert.name}</h3>
              <p className="text-gray-600">{cert.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-2xl font-bold text-secondary mb-8 text-center">
            {lang === 'nl' ? 'Wat Onze Klanten Zeggen' : 'Müşterilerimiz Ne Diyor?'}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-secondary">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
                <div className="flex mt-4 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
