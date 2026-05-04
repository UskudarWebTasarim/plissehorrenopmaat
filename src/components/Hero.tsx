'use client';

import { translations, type Language } from '@/lib/translations';

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  const t = translations[lang];

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-green-50 via-white to-blue-50 pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #83bd81 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-primary font-medium text-sm">
                {lang === 'nl' ? '✓ Made in Türkiye' : '✓ Türkiye\'de Üretim'}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary leading-tight">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              {lang === 'nl'
                ? 'Ontdek onze hoogwaardige plisse horren, jaluzien perden en zip screens die perfect passen bij uw levensstijl. Wij bieden maatwerkoplossingen die uw wooncomfort aanzienlijk verbeteren.'
                : 'Yüksek kaliteli plisse sineklikler, jaluzi perdeler ve zip perdelerimizi keşfedin. Yaşam tarzınıza mükemmel uyum sağlayan ölçüye özel çözümler sunuyoruz.'}
            </p>

            {/* Extended Description */}
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              {lang === 'nl'
                ? 'Met meer dan 15 jaar ervaring in de horren- en perde industrie leveren wij producten van uitzonderlijke kwaliteit die voldoen aan de strengste Europese normen. Onze moderne productiefaciliteit in Türkiye zorgt voor snelle levering naar heel Europa, met een uitgebreid netwerk van gecertificeerde monteurs voor professionele installatie.'
                : 'Sineklik ve perde endüstrisinde 15 yılı aşkın deneyimimizle, en sıkı Avrupa normlarını karşılayan olağanüstü kalitede ürünler sunuyoruz. Türkiye\'deki modern üretim tesisimiz, Avrupa genelinde hızlı teslimat sağlarken, profesyonel kurulum için sertifikalı montör ağımızla hizmet veriyoruz.'}
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">
                  {lang === 'nl' ? 'Op maat gemaakt' : 'Ölçüye özel'}
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">
                  {lang === 'nl' ? 'Premium kwaliteit' : 'Premium kalite'}
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">
                  {lang === 'nl' ? 'Europa-brede levering' : 'Avrupa geneli teslimat'}
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-700">
                  {lang === 'nl' ? '5 jaar garantie' : '5 yıl garanti'}
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/905403363873"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-semibold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {t.contact.whatsapp}
              </a>
              <a
                href="tel:+905403363873"
                className="inline-flex items-center justify-center bg-secondary hover:bg-gray-700 text-white font-semibold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t.contact.phone}
              </a>
            </div>
          </div>

          {/* Right Content - Product Image Placeholder */}
          <div className="relative">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>

              {/* SVG Illustration */}
              <svg className="w-full h-64" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Window Frame */}
                <rect x="50" y="30" width="300" height="240" rx="8" fill="#f1f5f9" stroke="#404e5e" strokeWidth="4"/>
                <line x1="200" y1="30" x2="200" y2="270" stroke="#404e5e" strokeWidth="4"/>
                <line x1="50" y1="150" x2="350" y2="150" stroke="#404e5e" strokeWidth="4"/>
                
                {/* Plisse Pattern */}
                <g opacity="0.6">
                  <path d="M60 40 Q70 80 60 120 Q70 160 60 200 Q70 240 60 260" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M80 40 Q90 80 80 120 Q90 160 80 200 Q90 240 80 260" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M100 40 Q110 80 100 120 Q110 160 100 200 Q110 240 100 260" stroke="#83bd81" strokeWidth="3" fill="none"/>
                </g>
                <g opacity="0.6">
                  <path d="M210 40 Q220 80 210 120 Q220 160 210 200 Q220 240 210 260" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M230 40 Q240 80 230 120 Q240 160 230 200 Q240 240 230 260" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M250 40 Q260 80 250 120 Q260 160 250 200 Q260 240 250 260" stroke="#83bd81" strokeWidth="3" fill="none"/>
                </g>
                <g opacity="0.6">
                  <path d="M60 160 Q70 200 60 240 Q70 260 60 270" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M80 160 Q90 200 80 240 Q90 260 80 270" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M100 160 Q110 200 100 240 Q110 260 100 270" stroke="#83bd81" strokeWidth="3" fill="none"/>
                </g>
                <g opacity="0.6">
                  <path d="M210 160 Q220 200 210 240 Q220 260 210 270" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M230 160 Q240 200 230 240 Q240 260 230 270" stroke="#83bd81" strokeWidth="3" fill="none"/>
                  <path d="M250 160 Q260 200 250 240 Q260 260 250 270" stroke="#83bd81" strokeWidth="3" fill="none"/>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
