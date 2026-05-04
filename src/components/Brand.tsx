'use client';

import { translations, type Language } from '@/lib/translations';

interface BrandProps {
  lang: Language;
}

export default function Brand({ lang }: BrandProps) {
  const t = translations[lang];

  const features = lang === 'nl' ? [
    {
      icon: '🏭',
      title: 'Eigen Productie',
      description: 'Wij produceren al onze producten in onze eigen geavanceerde fabriek in Türkiye met de hoogste Europese standaarden. Door directe controle over het hele productieproces kunnen wij consistent kwaliteit garanderen en snel reageren op uw specifieke wensen en eisen.',
    },
    {
      icon: '🚚',
      title: 'Europa-brede Levering',
      description: 'Levering aan de deur in heel Europa binnen 4-10 dagen, inclusief Duitsland, België, Frankrijk en Oostenrijk. Onze logistiek partners zorgen voor professionele afhandeling en tijdige levering, zodat u kunt vertrouwen op een naadloze ervaring van bestelling tot installatie.',
    },
    {
      icon: '✅',
      title: '5 Jaar Garantie',
      description: 'Al onze producten komen met een uitgebreide 5-jarige garantie voor uw gemoedsrust. Deze garantie dekt alle materiaal- en productiefouten, en wij bieden ook een 2-jarige garantie op professionele installatie door onze gecertificeerde monteurs.',
    },
    {
      icon: '🎨',
      title: 'Maatwerk Oplossingen',
      description: 'Elk product wordt op maat gemaakt voor uw specifieke ramen en deuren. Onze experts komen langs voor nauwkeurige metingen en adviseren over de meest geschikte systemen voor uw situatie, zodat u verzekerd bent van een perfecte pasvorm en optimale prestaties.',
    },
    {
      icon: '💰',
      title: 'Concurrerende Prijzen',
      description: 'Direct van de fabrikant zonder tussenpersonen, wat zorgt voor de beste prijzen zonder concessies aan kwaliteit. Door efficiënte productieprocessen en directe verkoop kunnen wij premium kwaliteit aanbieden tegen betaalbare prijzen die concurrerend zijn in de markt.',
    },
    {
      icon: '🌍',
      title: 'Duurzaam & Milieuvriendelijk',
      description: 'Onze producten zijn gemaakt van gerecyclede materialen en zijn 100% recycleerbaar. Wij streven naar duurzaamheid in al onze processen, van productie tot levering, en investeren continu in milieuvriendelijke technologieën en processen om onze ecologische voetafdruk te minimaliseren.',
    },
  ] : [
    {
      icon: '🏭',
      title: 'Kendi Üretim',
      description: 'Tüm ürünlerimizi Türkiye\'deki kendi gelişmiş fabrikamızda en yüksek Avrupa standartlarında üretiyoruz. Tüm üretim süreci üzerinde doğrudan kontrol ile tutarlı kalite garanti edebilir ve özel istek ve gereksinimlerinize hızla yanıt verebiliriz.',
    },
    {
      icon: '🚚',
      title: 'Avrupa Geneli Teslimat',
      description: 'Almanya, Belçika, Fransa ve Avusturya dahil tüm Avrupa\'ya 4-10 gün içinde kapıya teslim. Lojistik partnerlerimiz profesyonel işleme ve zamanında teslimat sağlar, siparişten kuruluza kadar sorunsuz bir deneyime güvenebilirsiniz.',
    },
    {
      icon: '✅',
      title: '5 Yıl Garanti',
      description: 'Tüm ürünlerimiz huzurunuz için kapsamlı 5 yıl garanti ile birlikte gelir. Bu garanti tüm malzeme ve üretim hatalarını kapsar ve ayrıca sertifikalı montörlerimiz tarafından profesyonel kurulum için 2 yıl garanti sunarız.',
    },
    {
      icon: '🎨',
      title: 'Ölçüye Özel Çözümler',
      description: 'Her ürün, spesifik pencereleriniz ve kapılarınız için özel olarak üretilir. Uzmanlarımız hassas ölçümler için gelip durumunuz için en uygun sistemler hakkında tavsiyede bulunur, böylece mükemmel uyum ve optimum performans sağlanır.',
    },
    {
      icon: '💰',
      title: 'Rekabetçi Fiyatlar',
      description: 'Aracı olmadan doğrudan üreticiden, kaliteden ödün vermeden en iyi fiyatları sağlarız. Verimli üretim süreçleri ve doğrudan satış ile piyasada rekabetçi fiyatlarla premium kalite sunabiliriz.',
    },
    {
      icon: '🌍',
      title: 'Sürdürülebilir ve Çevre Dostu',
      description: 'Ürünlerimiz geri dönüştürülmüş malzemelerden üretilir ve %100 geri dönüştürülebilir. Tüm süreçlerimizde sürdürülebilirliği hedefliyoruz, üretimten teslimata kadar, ve ekolojik ayak izimizi en aza indirmek için sürekli çevre dostu teknolojilere ve süreçlere yatırım yapıyoruz.',
    },
  ];

  return (
    <section id="brand" className="py-20 bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {t.brand.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            {lang === 'nl' 
              ? 'Wij combineren kwaliteit, innovatie en service om u de beste horren en perde systemen te bieden.'
              : 'Kalite, yenilik ve hizmeti birleştirerek size en iyi sineklik ve perde sistemlerini sunuyoruz.'}
          </p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Met meer dan 15 jaar ervaring in de industrie hebben wij een reputatie opgebouwd voor kwaliteit, betrouwbaarheid en uitstekende klantenservice. Onze toewijding aan innovatie en continue verbetering zorgt ervoor dat wij altijd voorop blijven in de markt met producten die voldoen aan de hoogste Europese normen.'
              : 'Endüstride 15 yılı aşkın deneyimimizle kalite, güvenilirlik ve mükemmel müşteri hizmetleri konusunda bir itibar oluşturduk. Yeniliğe ve sürekli iyileştirmeye olan bağlılığımız, en yüksek Avrupa normlarını karşılayan ürünlerle pazarda her zaman önde olmamızı sağlıyor.'}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              {/* Icon */}
              <div className="text-4xl mb-4">{feature.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-secondary mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">15+</div>
            <div className="text-gray-600">
              {lang === 'nl' ? 'Jaar Ervaring' : 'Yıl Deneyim'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50K+</div>
            <div className="text-gray-600">
              {lang === 'nl' ? 'Tevreden Klanten' : 'Mutlu Müşteri'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">20+</div>
            <div className="text-gray-600">
              {lang === 'nl' ? 'Europese Landen' : 'Avrupa Ülkesi'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">100%</div>
            <div className="text-gray-600">
              {lang === 'nl' ? 'Kwaliteitsgarantie' : 'Kalite Garantisi'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
