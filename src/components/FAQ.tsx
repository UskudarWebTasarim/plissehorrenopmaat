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
      answer: 'Wij leveren binnen 4-10 werkdagen in heel Europa. Voor bestellingen binnen Nederland is de levertijd doorgaans 2-3 werkdagen, voor Duitsland en België 4-5 werkdagen, en voor andere Europese landen 7-10 werkdagen. Onze logistiek partners zorgen voor professionele afhandeling en tijdige levering, zodat u precies weet wanneer u uw producten kunt verwachten.',
    },
    {
      question: 'Bieden jullie montageservice aan?',
      answer: 'Ja, wij bieden professionele montageservice aan in heel Nederland en andere Europese landen. Onze ervaren monteurs zijn gecertificeerd en hebben jarenlange ervaring met de installatie van alle types horren en perdesystemen. Zij zorgen voor een vakkundige installatie met minimale verstoring van uw dagelijks leven, en geven u een uitgebreide uitleg over het gebruik en onderhoud.',
    },
    {
      question: 'Hoe meet ik mijn ramen en deuren voor op maat gemaakte horren?',
      answer: 'Voor een nauwkeurige meting meet u de breedte en hoogte van het kozijn op drie verschillende plekken: boven, midden en onder. Neem de kleinste meting voor uw bestelling om ervoor te zorgen dat de hor perfect past. Voor draaikiepramen meet u zowel het raam als de kozijn afzonderlijk. Onze klantenservice staat klaar om u telefonisch of via WhatsApp te helpen bij het opmeten.',
    },
    {
      question: 'Wat is de garantie op uw producten?',
      answer: 'Al onze producten komen met een 5-jarige garantie op materiaal- en fabricagefouten. Deze garantie dekt alle defecten die ontstaan door normale gebruik, exclusief schade door onjuist gebruik of externe factoren. Daarnaast bieden wij een 2-jarige garantie op professionele installatie door onze gecertificeerde monteurs, wat zorgt voor volledige gemoedsrust en kwaliteit.',
    },
    {
      question: 'Kan ik mijn horren zelf installeren?',
      answer: 'Zeker! Onze producten worden geleverd met duidelijke, stap-voor-stap installatie-instructies en alle benodigde bevestigingsmaterialen. De meeste klanten kunnen de installatie zelf uitvoeren met basis gereedschap zoals een boormachine, schroevendraaier en meetlint. Voor complexe installaties of als u twijfelt, adviseren wij onze professionele montageservice te gebruiken.',
    },
    {
      question: 'Welke betaalmethoden accepteren jullie?',
      answer: 'Wij accepteren diverse veilige betaalmethoden, waaronder iDEAL, creditcard (Visa, MasterCard, American Express), PayPal, en bankoverschrijving. Alle betalingen worden verwerkt via beveiligde SSL-encryptie om uw financiële informatie te beschermen. U kunt kiezen voor de betaalmethode die het meest geschikt is voor uw situatie.',
    },
    {
      question: 'Bieden jullie ook groothandelsprijzen voor bedrijven?',
      answer: 'Ja, wij bieden speciale groothandelsprijzen en volume-kortingen voor bedrijven, wederverkopers en aannemers. Afhankelijk van de bestelhoeveelheid kunnen wij aantrekkelijke kortingen bieden die variëren van 10% tot 30% op de retailprijs. Neem contact met ons op voor een maatwerkprijsopgave en bespreek uw specifieke behoeften met ons verkoopteam.',
    },
    {
      question: 'Zijn jullie producten geschikt voor alle soorten kozijnen?',
      answer: 'Onze horren en perden zijn geschikt voor alle gangbare kozijntypes, waaronder kunststof (PVC), houten en aluminium kozijnen. Wij hebben specifieke oplossingen voor elk type raam en deur, waaronder draaikiepramen, schuifpuien, vast raam, en deuren. Onze experts adviseren u graag over de meest geschikte systemen voor uw specifieke situatie.',
    },
  ] : [
    {
      question: 'Siparişim için teslimat süresi nedir?',
      answer: 'Tüm Avrupa\'ya 4-10 iş günü içinde teslimat yapıyoruz. Türkiye içi siparişler için teslimat süresi genellikle 2-3 iş günü, Almanya ve Belçika için 4-5 iş günü, diğer Avrupa ülkeleri için 7-10 iş günüdür. Lojistik partnerlerimiz profesyonel işleme ve zamanında teslimat sağlar, böylece ürünlerinizi ne zaman bekleyebileceğinizi tam olarak bilirsiniz.',
    },
    {
      question: 'Montaj hizmeti sunuyor musunuz?',
      answer: 'Evet, tüm Türkiye ve diğer Avrupa ülkelerinde profesyonel montaj hizmeti sunuyoruz. Deneyimli montörlerimiz sertifikalıdır ve tüm sineklik ve perde sistemi türlerinin kurulumunda yılların deneyimine sahiptir. Günlük hayatınızı en az etkileyerek uzman kurulum sağlarlar ve kullanım ile bakım hakkında kapsamlı açıklama verirler.',
    },
    {
      question: 'Ölçüye özel sineklikler için pencerelerimi ve kapılarımı nasıl ölçerim?',
      answer: 'Doğru ölçü için çerçeveyi üç farklı yerden genişlik ve yükseklik olarak ölçün: üst, orta ve alt. Sipariş için en küçük ölçüyü alın, böylece sineklik mükemmel uyum sağlar. Döner pencereler için hem pencereyi hem çerçeveyi ayrı ayrı ölçün. Müşteri hizmetlerimiz ölçüm sırasında telefon veya WhatsApp ile yardımcı olmaktan mutluluk duyar.',
    },
    {
      question: 'Ürünlerinizin garantisi nedir?',
      answer: 'Tüm ürünlerimiz malzeme ve üretim hatalarına karşı 5 yıl garanti ile gelir. Bu garanti normal kullanım sonucu oluşan tüm kusurları kapsar, hatalı kullanım veya dış faktörlerden kaynaklanan hasar hariç. Ayrıca sertifikalı montörlerimiz tarafından profesyonel kurulum için 2 yıl garanti sunuyoruz, bu tam huzur ve kalite sağlar.',
    },
    {
      question: 'Sinekliklerimi kendim kurabilir miyim?',
      answer: 'Elbette! Ürünlerimiz net, adım adım kurulum talimatları ve gerekli tüm sabitleme malzemeleri ile birlikte gelir. Çoğu müşteri matkap, tornavida ve mezura gibi temel araçlarla kurulumu kendin yapabilir. Karmaşık kurulumlar için veya şüpheniz varsa, profesyonel montaj hizmetimizi kullanmanızı öneririz.',
    },
    {
      question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
      answer: 'iDEAL, kredi kartı (Visa, MasterCard, American Express), PayPal ve banka havalesi dahil olmak üzere çeşitli güvenli ödeme yöntemlerini kabul ediyoruz. Tüm ödemeler finansal bilgilerinizi korumak için güvenli SSL şifreleme ile işlenir. Durumunuza en uygun ödeme yöntemini seçebilirsiniz.',
    },
    {
      question: 'Şirketler için toptan fiyatlar sunuyor musunuz?',
      answer: 'Evet, şirketler, bayiler ve yükleniciler için özel toptan fiyatlar ve hacim indirimleri sunuyoruz. Sipariş hacmine bağlı olarak perakende fiyatının %10 ile %30 arasında değişen cazip indirimler sunabiliriz. Özel fiyat teklifi için bizimle iletişime geçin ve özel ihtiyaçlarınızı satış ekibimizle görüşün.',
    },
    {
      question: 'Ürünleriniz tüm çerçeve türlerine uygun mu?',
      answer: 'Sinekliklerimiz ve perdelerimiz PVC, ahşap ve alüminyum dahil tüm yaygın çerçeve türlerine uygundur. Döner pencereler, kaydırmalı kapılar, sabit pencere ve kapılar dahil her pencere ve kapı türü için özel çözümlerimiz var. Uzmanlarımız durumunuz için en uygun sistemler hakkında mutlulukla tavsiyede bulunur.',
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
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
            {lang === 'nl'
              ? 'Antwoorden op de meest gestelde vragen over onze producten en diensten.'
              : 'Ürünlerimiz ve hizmetlerimiz hakkında en sık sorulan soruların yanıtları.'}
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {lang === 'nl'
              ? 'Heeft u een vraag die hier niet beantwoord wordt? Neem gerust contact met ons op via WhatsApp of telefoon. Onze klantenservice staat klaar om al uw vragen te beantwoorden en u te helpen bij het vinden van de perfecte oplossing voor uw situatie.'
              : 'Burada yanıtlanmayan bir sorunuz mu var? WhatsApp veya telefon ile bizimle iletişime geçmekten çekinmeyin. Müşteri hizmetlerimiz tüm sorularınızı yanıtlamak ve durumunuz için mükemmel çözüm bulmanıza yardımcı olmak için hazır.'}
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
