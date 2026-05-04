'use client';

import { useState } from 'react';
import { translations, type Language } from '@/lib/translations';

interface FAQProps {
  lang: Language;
}

export default function FAQ({ lang }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = lang === 'nl' ? [
    {
      question: 'Wat is de levertijd voor mijn bestelling?',
      answer: 'Wij leveren binnen 4-10 werkdagen in heel Europa. Voor bestellingen binnen Nederland is de levertijd doorgaans 2-3 werkdagen.',
    },
    {
      question: 'Bieden jullie montageservice aan?',
      answer: 'Ja, wij bieden professionele montageservice aan in heel Nederland. Onze ervaren monteurs zorgen voor een vakkundige installatie van uw horren en perden.',
    },
    {
      question: 'Hoe meet ik mijn ramen en deuren voor op maat gemaakte horren?',
      answer: 'Voor een nauwkeurige meting meet u de breedte en hoogte van het kozijn op drie verschillende plekken. Neem de kleinste meting voor uw bestelling. Onze klantenservice helpt u graag bij het opmeten.',
    },
    {
      question: 'Wat is de garantie op uw producten?',
      answer: 'Al onze producten komen met een 5-jarige garantie op materiaal- en fabricagefouten. Dit garandeert uw gemoedsrust en kwaliteit.',
    },
    {
      question: 'Kan ik mijn horren zelf installeren?',
      answer: 'Zeker! Onze producten worden geleverd met duidelijke installatie-instructies. De meeste klanten kunnen de installatie zelf uitvoeren met basis gereedschap.',
    },
    {
      question: 'Welke betaalmethoden accepteren jullie?',
      answer: 'Wij accepteren iDEAL, creditcard, PayPal en bankoverschrijving. Betaling is veilig en versleuteld.',
    },
    {
      question: 'Bieden jullie ook groothandelsprijzen voor bedrijven?',
      answer: 'Ja, wij bieden speciale groothandelsprijzen voor bedrijven en wederverkopers. Neem contact met ons op voor een maatwerkprijsopgave.',
    },
    {
      question: 'Zijn jullie producten geschikt voor alle soorten kozijnen?',
      answer: 'Onze horren en perden zijn geschikt voor kunststof, houten en aluminium kozijnen. Wij hebben oplossingen voor elk type raam en deur.',
    },
  ] : [
    {
      question: 'Siparişim için teslimat süresi nedir?',
      answer: 'Tüm Avrupa\'ya 4-10 iş günü içinde teslimat yapıyoruz. Türkiye içi siparişler için teslimat süresi genellikle 2-3 iş günüdür.',
    },
    {
      question: 'Montaj hizmeti sunuyor musunuz?',
      answer: 'Evet, tüm Türkiye\'de profesyonel montaj hizmeti sunuyoruz. Deneyimli montörlerimiz sineklik ve perdelerinizin uzman kurulumunu sağlar.',
    },
    {
      question: 'Ölçüye özel sineklikler için pencerelerimi ve kapılarımı nasıl ölçerim?',
      answer: 'Doğru ölçü için çerçeveyi üç farklı yerden genişlik ve yükseklik olarak ölçün. Sipariş için en küçük ölçüyü alın. Müşteri hizmetlerimiz ölçüme yardımcı olmaktan mutluluk duyar.',
    },
    {
      question: 'Ürünlerinizin garantisi nedir?',
      answer: 'Tüm ürünlerimiz malzeme ve üretim hatalarına karşı 5 yıl garanti ile gelir. Bu, huzurunuzu ve kalitenizi garanti eder.',
    },
    {
      question: 'Sinekliklerimi kendim kurabilir miyim?',
      answer: 'Elbette! Ürünlerimiz net kurulum talimatları ile birlikte gelir. Çoğu müşteri temel araçlarla kurulumu kendin yapabilir.',
    },
    {
      question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
      answer: 'Kredi kartı, PayPal ve banka havalesi kabul ediyoruz. Ödeme güvenli ve şifreli olarak gerçekleştirilir.',
    },
    {
      question: 'Şirketler için toptan fiyatlar sunuyor musunuz?',
      answer: 'Evet, şirketler ve bayiler için özel toptan fiyatlar sunuyoruz. Özel fiyat teklifi için bizimle iletişime geçin.',
    },
    {
      question: 'Ürünleriniz tüm çerçeve türlerine uygun mu?',
      answer: 'Sinekliklerimiz ve perdelerimiz PVC, ahşap ve alüminyum çerçevelere uygundur. Her pencere ve kapı türü için çözümlerimiz var.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
            {lang === 'nl' ? 'Veelgestelde Vragen' : 'Sıkça Sorulan Sorular'}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {lang === 'nl'
              ? 'Antwoorden op de meest gestelde vragen over onze producten en diensten.'
              : 'Ürünlerimiz ve hizmetlerimiz hakkında en sık sorulan soruların yanıtları.'}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
              >
                <span className="font-semibold text-secondary pr-4">
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  openIndex === index ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  <svg className="w-4 h-4 transform transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {openIndex === index ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    )}
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
