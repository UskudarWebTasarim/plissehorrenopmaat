'use client';

import { translations, type Language } from '@/lib/translations';

interface ApplicationsProps {
  lang: Language;
}

export default function Applications({ lang }: ApplicationsProps) {
  const applications = lang === 'nl' ? [
    {
      title: 'Woningen',
      description: 'Onze horren en perdesystemen zijn ideaal voor particuliere woningen, van appartementen tot vrijstaande huizen. Ze bieden effectieve insectenwering zonder het uitzicht te beïnvloeden, en dragen bij aan een comfortabele en gezonde leefomgeving voor het hele gezin.',
      items: ['Raamhorren voor alle raamtypes', 'Deurhorren voor buitendeuren', 'Schuifpuien voor terrasdeuren', 'Draaikiepraam oplossingen', 'Verduisterende gordijnen voor slaapkamers'],
      icon: '🏠',
    },
    {
      title: 'Kantoren',
      description: 'Professionele oplossingen voor bedrijven die hun werkomgeving willen verbeteren. Onze jaluzien en perdesystemen bieden uitstekende lichtregeling, privacy en akoestische verbetering, wat zorgt voor een productievere en comfortabelere werkomgeving voor medewerkers.',
      items: ['Jaluzien met precisie lichtregeling', 'Zip screens voor grote ramen', 'Duette gordijnen voor energiebesparing', 'Motorized bedieningssystemen', 'Akoestische verbetering'],
      icon: '🏢',
    },
    {
      title: 'Hotels',
      description: 'Duurzame en hoogwaardige systemen voor de horecasector die aan de strengste eisen voldoen. Onze producten zijn ontworpen voor intensief gebruik, bieden uitstekende gastervaring, en dragen bij aan energiebesparing en duurzaamheid in hotelaccommodaties.',
      items: ['Honeycomb gordijnen voor isolatie', 'Plisse horren voor gastenkamers', 'Motorized opties voor gemak', 'Brandveilige materialen', 'Onderhoudsarme systemen'],
      icon: '🏨',
    },
    {
      title: 'Horeca',
      description: 'Weerbestendige oplossingen voor restaurants en cafés die buitenruimtes hebben. Onze zip screens en horren beschermen tegen wind, insecten en zonnestraling, waardoor uw gasten het hele jaar door comfortabel kunnen genieten van uw buitenruimte.',
      items: ['Zip screens voor terrasoverkappingen', 'Windbestendige horren voor ramen', 'Zonwering voor UV-bescherming', 'Waterafstotende materialen', 'Duurzame constructies'],
      icon: '🍽️',
    },
  ] : [
    {
      title: 'Konutlar',
      description: 'Sineklik ve perde sistemlerimiz apartmanlardan müstakil evlere kadar özel konutlar için idealdir. Görünümü etkilemeden etkili böcek koruması sağlar ve tüm aile için konforlu ve sağlıklı bir yaşam ortamına katkıda bulunur.',
      items: ['Tüm pencere türleri için pencere sinekliği', 'Kapılar için kapı sinekliği', 'Teras kapıları için kaydırmalı kapılar', 'Döner pencereler için çözümler', 'Yatak odaları için karartma perdeleri'],
      icon: '🏠',
    },
    {
      title: 'Ofisler',
      description: 'Çalışma ortamlarını iyileştirmek isteyen şirketler için profesyonel çözümler. Jaluzi ve perde sistemlerimiz mükemmel ışık kontrolü, gizlilik ve akustik iyileştirme sunar, çalışanlar için daha verimli ve konforlu bir çalışma ortamı sağlar.',
      items: ['Hassas ışık kontrolü için jaluzi', 'Büyük pencereler için zip perde', 'Enerji tasarrufu için düet perde', 'Motorlu kullanım sistemleri', 'Akustik iyileştirme'],
      icon: '🏢',
    },
    {
      title: 'Oteller',
      description: 'En sıkı gereksinimleri karşılayan turizm sektörü için dayanıklı ve yüksek kaliteli sistemler. Ürünlerimiz yoğun kullanım için tasarlanmıştır, mükemmel misafir deneyimi sunar ve otel konaklamalarında enerji tasarrufuna ve sürdürülebilirliğe katkıda bulunur.',
      items: ['Yalıtım için honeycomb perde', 'Misafir odaları için plise sineklik', 'Kolaylık için motorlu seçenekler', 'Yangına dayanıklı malzemeler', 'Az bakım gerektiren sistemler'],
      icon: '🏨',
    },
    {
      title: 'Restoranlar',
      description: 'Dış mekanı olan restoranlar ve kafeler için hava koşullarına dayanıklı çözümler. Zip perdeler ve sinekliklerimiz rüzgar, böcek ve güneş ışınlarına karşı koruma sağlar, misafirlerinizin dış mekanınızı yıl boyunca konforlu bir şekilde kullanmasını sağlar.',
      items: ['Teras çatı kaplamaları için zip perde', 'Pencereler için rüzgar dayanıklı sineklik', 'UV koruması için güneşlik', 'Su geçirmez malzemeler', 'Dayanıklı yapılar'],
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
