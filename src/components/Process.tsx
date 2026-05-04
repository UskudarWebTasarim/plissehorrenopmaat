'use client';

import { translations, type Language } from '@/lib/translations';

interface ProcessProps {
  lang: Language;
}

export default function Process({ lang }: ProcessProps) {
  const steps = lang === 'nl' ? [
    {
      step: '01',
      title: 'Offerte Aanvragen',
      description: 'Neem contact op voor een gratis offerte',
    },
    {
      step: '02',
      title: 'Opmeten',
      description: 'Onze experts komen langs voor nauwkeurige metingen',
    },
    {
      step: '03',
      title: 'Productie',
      description: 'Uw horren worden op maat gemaakt in onze fabriek',
    },
    {
      step: '04',
      title: 'Levering & Montage',
      description: 'Professionele installatie door onze gecertificeerde monteurs',
    },
  ] : [
    {
      step: '01',
      title: 'Teklif İste',
      description: 'Ücretsiz teklif için bizimle iletişime geçin',
    },
    {
      step: '02',
      title: 'Ölçü Alma',
      description: 'Uzmanlarımız hassas ölçüler için gelip incelemeler yapar',
    },
    {
      step: '03',
      title: 'Üretim',
      description: 'Sineklikleriniz fabrikamızda ölçüye özel üretilir',
    },
    {
      step: '04',
      title: 'Teslimat ve Montaj',
      description: 'Sertifikalı montörlerimiz tarafından profesyonel kurulum',
    },
  ];

  const pricing = lang === 'nl' ? [
    { type: 'Plisse Sineklik', price: 'Vanaf €45/m²', features: ['Standaard maten', 'Basic installatie'] },
    { type: 'Jaluzi Perde', price: 'Vanaf €65/m²', features: ['Verschillende kleuren', 'Motoroptie'] },
    { type: 'Zip Perde', price: 'Vanaf €85/m²', features: ['Windbestendig', 'UV-bescherming'] },
  ] : [
    { type: 'Plise Sineklik', price: '€45/m²\'den başlayan', features: ['Standart ölçüler', 'Temel kurulum'] },
    { type: 'Jaluzi Perde', price: '€65/m²\'den başlayan', features: ['Çeşitli renkler', 'Motor seçeneği'] },
    { type: 'Zip Perde', price: '€85/m²\'den başlayan', features: ['Rüzgar dayanıklı', 'UV koruması'] },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Hoe Werkt Het?' : 'Nasıl Çalışıyoruz?'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Eenvoudig proces van offerte tot installatie'
              : 'Tekliften kuruluşa kadar kolay süreç'}
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="text-4xl font-bold text-primary mb-4">{step.step}</div>
                <h3 className="text-lg font-bold text-secondary mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-primary">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pricing Table */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-secondary mb-8 text-center">
            {lang === 'nl' ? 'Prijsgids' : 'Fiyat Rehberi'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-secondary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">{lang === 'nl' ? 'Product Type' : 'Ürün Tipi'}</th>
                  <th className="px-6 py-4 text-left">{lang === 'nl' ? 'Prijs' : 'Fiyat'}</th>
                  <th className="px-6 py-4 text-left">{lang === 'nl' ? 'Kenmerken' : 'Özellikler'}</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold text-secondary">{item.type}</td>
                    <td className="px-6 py-4 text-primary font-bold">{item.price}</td>
                    <td className="px-6 py-4">
                      <ul className="space-y-1">
                        {item.features.map((feature, fIndex) => (
                          <li key={fIndex} className="text-sm text-gray-600">• {feature}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-secondary mb-4">
                {lang === 'nl' ? 'Leveringstijden' : 'Teslimat Süreleri'}
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'nl' ? 'Nederland: 2-3 werkdagen' : 'Hollanda: 2-3 iş günü'}
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'nl' ? 'Duitsland & België: 4-5 werkdagen' : 'Almanya ve Belçika: 4-5 iş günü'}
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'nl' ? 'Overig Europa: 7-10 werkdagen' : 'Diğer Avrupa: 7-10 iş günü'}
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-4">
                {lang === 'nl' ? 'Garantie' : 'Garanti'}
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'nl' ? '5 jaar productgarantie' : '5 yıl ürün garantisi'}
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'nl' ? '2 jaar montagegarantie' : '2 yıl montaj garantisi'}
                </li>
                <li className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {lang === 'nl' ? 'Gratis onderhoudstips' : 'Ücretsiz bakım ipuçları'}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
