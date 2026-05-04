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
      description: 'Onze geavanceerde productiefaciliteit in Türkiye is uitgerust met state-of-the-art technologie en geautomatiseerde productielijnen die zorgen voor consistente kwaliteit en efficiëntie. Elke horren en perde wordt met de grootste precisie vervaardigd, ondergaat strikte kwaliteitscontroles, en voldoet aan alle Europese normen en certificeringen.',
      items: ['Automatische productielijnen', 'Strikte kwaliteitscontrole', 'Snelle levering door heel Europa', 'ISO 9001 gecertificeerd', 'Duurzame productieprocessen'],
    },
    {
      title: 'Montage',
      description: 'Ons team van gecertificeerde monteurs heeft jarenlange ervaring in de installatie van horren en perdesystemen. Ze zorgen voor professionele installatie met minimale verstoring van uw dagelijks leven, en bieden uitgebreide garanties en nazorg om ervoor te zorgen dat uw systemen perfect blijven functioneren gedurende hun volledige levensduur.',
      items: ['Professionele installatie', 'Garantie op montage', 'Service na verkoop', 'Gecertificeerde monteurs', 'Onderhoudstips en advies'],
    },
    {
      title: 'Onderzoek & Ontwikkeling',
      description: 'Onze R&D-afdeling werkt continu aan innovaties om onze producten te verbeteren en nieuwe oplossingen te ontwikkelen voor de veranderende behoeften van onze klanten. We investeren in nieuwe materialen, verbeterde mechanismen en milieuvriendelijke productieprocessen om duurzame en hoogwaardige producten te leveren die voldoen aan de strengste Europese normen.',
      items: ['Nieuwe materialen', 'Verbeterde mechanismen', 'Eco-vriendelijke oplossingen', 'Continu innovatieproces', 'Marktonderzoek en analyse'],
    },
  ] : [
    {
      title: 'Üretim',
      description: 'Türkiye\'deki gelişmiş üretim tesisimiz son teknoloji ve otomatik üretim hatları ile donatılmıştır, tutarlı kalite ve verimlilik sağlar. Her sineklik ve perde en yüksek hassasiyetle üretilir, sıkı kalite kontrollerinden geçer ve tüm Avrupa normlarına ve sertifikalarına uyar.',
      items: ['Otomatik üretim hatları', 'Sıkı kalite kontrol', 'Tüm Avrupa\'ya hızlı teslimat', 'ISO 9001 sertifikalı', 'Sürdürülebilir üretim süreçleri'],
    },
    {
      title: 'Montaj',
      description: 'Sertifikalı montör ekibimiz, sineklik ve perde sistemlerinin kurulumunda yılların deneyimine sahiptir. Günlük hayatınızı en az etkileyerek profesyonel kurulum sağlarlar ve sistemlerinizin tam ömür boyu mükemmel çalışmasını sağlamak için kapsamlı garantiler ve satış sonrası hizmet sunarlar.',
      items: ['Profesyonel kurulum', 'Montaj garantisi', 'Satış sonrası hizmet', 'Sertifikalı montörler', 'Bakım ipuçları ve tavsiyeler'],
    },
    {
      title: 'Ar-Ge',
      description: 'Ar-Ge departmanımız, ürünlerimizi sürekli iyileştirmek ve müşterilerimizin değişen ihtiyaçları için yeni çözümler geliştirmek için sürekli çalışır. En sıkı Avrupa normlarına uyan sürdürülebilir ve yüksek kaliteli ürünler sunmak için yeni malzemeler, geliştirilmiş mekanizmalar ve çevre dostu üretim süreçlerine yatırım yapıyoruz.',
      items: ['Yeni malzemeler', 'Geliştirilmiş mekanizmalar', 'Çevre dostu çözümler', 'Sürekli yenilik süreci', 'Pazar araştırması ve analizi'],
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
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            {lang === 'nl'
              ? 'Meer dan 15 jaar ervaring in de horren- en perde industrie'
              : 'Sineklik ve perde endüstrisinde 15 yıldan fazla deneyim'}
          </p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Met een toegewijd team van professionals en een modern productiecentrum leveren wij hoogwaardige producten die voldoen aan de strengste Europese normen. Onze uitgebreide ervaring stelt ons in staat om op maat gemaakte oplossingen te bieden die perfect voldoen aan de unieke behoeften van elke klant.'
              : 'Profesyonel ekibimiz ve modern üretim merkezimiz ile en sıkı Avrupa normlarını karşılayan yüksek kaliteli ürünler sunuyoruz. Kapsamlı deneyimimiz, her müşterinin benzersiz ihtiyaçlarına mükemmel uyan ölçüye özel çözümler sunmamızı sağlıyor.'}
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
