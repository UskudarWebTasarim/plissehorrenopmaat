'use client';

import { translations, type Language } from '@/lib/translations';

interface ApplicationsProps {
  lang: Language;
}

export default function Applications({ lang }: ApplicationsProps) {
  const applications = lang === 'nl' ? [
    {
      title: 'Woningen',
      description: 'Ideaal voor particuliere woningen',
      items: ['Raamhorren', 'Deurhorren', 'Schuifpuien'],
      icon: '🏠',
    },
    {
      title: 'Kantoren',
      description: 'Professionele oplossingen voor bedrijven',
      items: ['Jaluzien', 'Zip screens', 'Duette gordijnen'],
      icon: '🏢',
    },
    {
      title: 'Hotels',
      description: 'Duurzame systemen voor horeca',
      items: ['Honeycomb gordijnen', 'Plisse horren', 'Motorized opties'],
      icon: '🏨',
    },
    {
      title: 'Horeca',
      description: 'Weerbestendige oplossingen',
      items: ['Zip screens', 'Windbestendige horren', 'Zonwering'],
      icon: '🍽️',
    },
  ] : [
    {
      title: 'Konutlar',
      description: 'Bireysel evler için ideal',
      items: ['Pencere sinekliği', 'Kapı sinekliği', 'Kaydırmalı kapılar'],
      icon: '🏠',
    },
    {
      title: 'Ofisler',
      description: 'Şirketler için profesyonel çözümler',
      items: ['Jaluzi perde', 'Zip perde', 'Düet perde'],
      icon: '🏢',
    },
    {
      title: 'Oteller',
      description: 'Turizm için dayanıklı sistemler',
      items: ['Honeycomb perde', 'Plise sineklik', 'Motorlu seçenekler'],
      icon: '🏨',
    },
    {
      title: 'Restoranlar',
      description: 'Hava koşullarına dayanıklı',
      items: ['Zip perde', 'Rüzgar dayanıklı sineklik', 'Güneşlik'],
      icon: '🍽️',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Toepassingsgebieden' : 'Uygulama Alanları'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Oplossingen voor elke situatie en gebouwtype'
              : 'Her durum ve bina türü için çözümler'}
          </p>
        </div>

        {/* Applications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-4xl mb-4">{app.icon}</div>
              <h3 className="text-xl font-bold text-secondary mb-2">{app.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{app.description}</p>
              <ul className="space-y-2">
                {app.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
