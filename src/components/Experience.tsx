'use client';

import { translations, type Language } from '@/lib/translations';

interface ExperienceProps {
  lang: Language;
}

export default function Experience({ lang }: ExperienceProps) {
  const stats = lang === 'nl' ? [
    { value: '15+', label: 'Jaar Ervaring' },
    { value: '50K+', label: 'Tevreden Klanten' },
    { value: '100K+', label: 'Geïnstalleerde Systemen' },
    { value: '20+', label: 'Europese Landen' },
  ] : [
    { value: '15+', label: 'Yıl Deneyim' },
    { value: '50K+', label: 'Mutlu Müşteri' },
    { value: '100K+', label: 'Kurulan Sistem' },
    { value: '20+', label: 'Avrupa Ülkesi' },
  ];

  const expertise = lang === 'nl' ? [
    {
      title: 'Productie',
      description: 'Moderne fabriek met geavanceerde technologie',
      items: ['Automatische productielijnen', 'Kwaliteitscontrole', 'Snelle levering'],
    },
    {
      title: 'Montage',
      description: 'Gecertificeerde monteurs',
      items: ['Professionele installatie', 'Garantie op montage', 'Service na verkoop'],
    },
    {
      title: 'Onderzoek & Ontwikkeling',
      description: 'Continu innoveren',
      items: ['Nieuwe materialen', 'Verbeterde mechanismen', 'Eco-vriendelijke oplossingen'],
    },
  ] : [
    {
      title: 'Üretim',
      description: 'Gelişmiş teknoloji ile modern fabrika',
      items: ['Otomatik üretim hatları', 'Kalite kontrol', 'Hızlı teslimat'],
    },
    {
      title: 'Montaj',
      description: 'Sertifikalı montörler',
      items: ['Profesyonel kurulum', 'Montaj garantisi', 'Satış sonrası hizmet'],
    },
    {
      title: 'Ar-Ge',
      description: 'Sürekli yenilik',
      items: ['Yeni malzemeler', 'Geliştirilmiş mekanizmalar', 'Çevre dostu çözümler'],
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Onze Ervaring & Expertise' : 'Deneyim ve Uzmanlık'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Meer dan 15 jaar ervaring in de horren- en perde industrie'
              : 'Sineklik ve perde endüstrisinde 15 yıldan fazla deneyim'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Expertise Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {expertise.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <h3 className="text-xl font-bold text-secondary mb-3">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <ul className="space-y-2">
                {item.items.map((subItem, subIndex) => (
                  <li key={subIndex} className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {subItem}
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
