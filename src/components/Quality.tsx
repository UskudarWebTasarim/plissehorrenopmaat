'use client';

import { translations, type Language } from '@/lib/translations';

interface QualityProps {
  lang: Language;
}

export default function Quality({ lang }: QualityProps) {
  const materials = lang === 'nl' ? [
    {
      name: 'Aluminium',
      description: 'Hoogwaardig aluminium voor duurzaamheid',
      properties: ['Roestbestendig', 'Lichtgewicht', 'Onderhoudsarm'],
    },
    {
      name: 'Polyester Gaas',
      description: 'Fijnmazig gaas voor optimale bescherming',
      properties: ['Insectenwerend', 'Luchtdoorlatend', 'Transparant'],
    },
    {
      name: 'Staal',
      description: 'Versterkte stalen componenten',
      properties: ['Extra sterk', 'Bestendig', 'Langdurig'],
    },
  ] : [
    {
      name: 'Alüminyum',
      description: 'Dayanıklılık için yüksek kaliteli alüminyum',
      properties: ['Paslanmaz', 'Hafif', 'Az bakım gerektirir'],
    },
    {
      name: 'Poliester File',
      description: 'Optimum koruma için ince gözlü file',
      properties: ['Böcek koruması', 'Hava geçirgen', 'Şeffaf'],
    },
    {
      name: 'Çelik',
      description: 'Güçlendirilmiş çelik bileşenler',
      properties: ['Ekstra güçlü', 'Dayanıklı', 'Uzun ömürlü'],
    },
  ];

  const qualityStandards = lang === 'nl' ? [
    { standard: 'ISO 9001:2015', description: 'Kwaliteitsmanagementsysteem' },
    { standard: 'EN 13501-1', description: 'Brandclassificatie' },
    { standard: 'CE Certificaat', description: 'Europese veiligheidsnorm' },
    { standard: 'TÜV Rheinland', description: 'Onafhankelijke keuring' },
  ] : [
    { standard: 'ISO 9001:2015', description: 'Kalite yönetim sistemi' },
    { standard: 'EN 13501-1', description: 'Yangın sınıflandırması' },
    { standard: 'CE Sertifika', description: 'Avrupa güvenlik normu' },
    { standard: 'TÜV Rheinland', description: 'Bağımsız denetim' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Productkwaliteit & Materialen' : 'Ürün Kalitesi ve Malzemeler'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Alleen de beste materialen voor langdurige prestaties'
              : 'Uzun ömürlü performans için en iyi malzemeler'}
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {materials.map((material, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{material.name}</h3>
              <p className="text-gray-600 mb-4">{material.description}</p>
              <ul className="space-y-2">
                {material.properties.map((prop, propIndex) => (
                  <li key={propIndex} className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-primary mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {prop}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quality Standards Table */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-secondary mb-6 text-center">
            {lang === 'nl' ? 'Kwaliteitscertificaten' : 'Kalite Sertifikaları'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-secondary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">{lang === 'nl' ? 'Standaard' : 'Standart'}</th>
                  <th className="px-6 py-4 text-left">{lang === 'nl' ? 'Beschrijving' : 'Açıklama'}</th>
                  <th className="px-6 py-4 text-left">{lang === 'nl' ? 'Status' : 'Durum'}</th>
                </tr>
              </thead>
              <tbody>
                {qualityStandards.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold text-secondary">{item.standard}</td>
                    <td className="px-6 py-4 text-gray-700">{item.description}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {lang === 'nl' ? 'Gecertificeerd' : 'Sertifikalı'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
