'use client';

import { translations, type Language } from '@/lib/translations';

interface MarketProps {
  lang: Language;
}

export default function Market({ lang }: MarketProps) {
  const countries = lang === 'nl' ? [
    { name: 'Nederland', flag: '🇳🇱', delivery: '2-3 werkdagen', population: '17.5M' },
    { name: 'Duitsland', flag: '🇩🇪', delivery: '4-5 werkdagen', population: '83.2M' },
    { name: 'België', flag: '🇧🇪', delivery: '4-5 werkdagen', population: '11.5M' },
    { name: 'Frankrijk', flag: '🇫🇷', delivery: '5-7 werkdagen', population: '67.4M' },
    { name: 'Oostenrijk', flag: '🇦🇹', delivery: '5-7 werkdagen', population: '9.0M' },
    { name: 'Zwitserland', flag: '🇨🇭', delivery: '7-10 werkdagen', population: '8.7M' },
  ] : [
    { name: 'Hollanda', flag: '🇳🇱', delivery: '2-3 iş günü', population: '17.5M' },
    { name: 'Almanya', flag: '🇩🇪', delivery: '4-5 iş günü', population: '83.2M' },
    { name: 'Belçika', flag: '🇧🇪', delivery: '4-5 iş günü', population: '11.5M' },
    { name: 'Fransa', flag: '🇫🇷', delivery: '5-7 iş günü', population: '67.4M' },
    { name: 'Avusturya', flag: '🇦🇹', delivery: '5-7 iş günü', population: '9.0M' },
    { name: 'İsviçre', flag: '🇨🇭', delivery: '7-10 iş günü', population: '8.7M' },
  ];

  const regions = lang === 'nl' ? [
    {
      title: 'Noord-Europa',
      countries: 'Nederland, België, Duitsland',
      marketShare: '35%',
      growth: '+15%',
    },
    {
      title: 'West-Europa',
      countries: 'Frankrijk, België, Nederland',
      marketShare: '28%',
      growth: '+12%',
    },
    {
      title: 'Centraal-Europa',
      countries: 'Duitsland, Oostenrijk, Zwitserland',
      marketShare: '25%',
      growth: '+18%',
    },
    {
      title: 'Zuid-Europa',
      countries: 'Italië, Spanje, Portugal',
      marketShare: '12%',
      growth: '+20%',
    },
  ] : [
    {
      title: 'Kuzey Avrupa',
      countries: 'Hollanda, Belçika, Almanya',
      marketShare: '%35',
      growth: '+%15',
    },
    {
      title: 'Batı Avrupa',
      countries: 'Fransa, Belçika, Hollanda',
      marketShare: '%28',
      growth: '+%12',
    },
    {
      title: 'Orta Avrupa',
      countries: 'Almanya, Avusturya, İsviçre',
      marketShare: '%25',
      growth: '+%18',
    },
    {
      title: 'Güney Avrupa',
      countries: 'İtalya, İspanya, Portekiz',
      marketShare: '%12',
      growth: '+%20',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Huidige Markten' : 'Hedef Pazarlar'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            {lang === 'nl'
              ? 'Wij leveren aan heel Europa met snelle en betrouwbare service'
              : 'Hızlı ve güvenilir hizmetle tüm Avrupa\'ya teslimat'}
          </p>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            {lang === 'nl'
              ? 'Met een uitgebreid distributienetwerk in heel Europa leveren wij onze hoogwaardige producten tijdig en efficiënt. Onze logistiek partners zorgen voor professionele afhandeling en tijdige levering, zodat u kunt vertrouwen op een naadloze ervaring van bestelling tot installatie.'
              : 'Tüm Avrupa\'da geniş bir dağıtım ağımız ile yüksek kaliteli ürünlerimizi zamanında ve verimli bir şekilde teslim ediyoruz. Lojistik partnerlerimiz profesyonel işleme ve zamanında teslimat sağlar, siparişten kuruluza kadar sorunsuz bir deneyime güvenebilirsiniz.'}
          </p>
        </div>

        {/* Countries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {countries.map((country, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-4">{country.flag}</span>
                <div>
                  <h3 className="text-xl font-bold text-secondary">{country.name}</h3>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{lang === 'nl' ? 'Levering' : 'Teslimat'}</span>
                  <span className="font-semibold text-primary">{country.delivery}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{lang === 'nl' ? 'Bevolking' : 'Nüfus'}</span>
                  <span className="font-semibold text-secondary">{country.population}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Market Share Table */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-secondary mb-6">
            {lang === 'nl' ? 'Marktaandeel per Regio' : 'Bölge Bazında Pazar Payı'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="px-6 py-4 text-left text-secondary font-semibold">
                    {lang === 'nl' ? 'Regio' : 'Bölge'}
                  </th>
                  <th className="px-6 py-4 text-left text-secondary font-semibold">
                    {lang === 'nl' ? 'Landen' : 'Ülkeler'}
                  </th>
                  <th className="px-6 py-4 text-left text-secondary font-semibold">
                    {lang === 'nl' ? 'Marktaandeel' : 'Pazar Payı'}
                  </th>
                  <th className="px-6 py-4 text-left text-secondary font-semibold">
                    {lang === 'nl' ? 'Groei' : 'Büyüme'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {regions.map((region, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-4 font-semibold text-secondary">{region.title}</td>
                    <td className="px-6 py-4 text-gray-700">{region.countries}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                        {region.marketShare}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {region.growth}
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
