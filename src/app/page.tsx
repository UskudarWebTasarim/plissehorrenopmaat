'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import Experience from '@/components/Experience';
import Process from '@/components/Process';
import Applications from '@/components/Applications';
import Trust from '@/components/Trust';
import Market from '@/components/Market';
import Quality from '@/components/Quality';
import Brand from '@/components/Brand';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Popup from '@/components/Popup';
import MobileFixedButtons from '@/components/MobileFixedButtons';
import SchemaMarkup from '@/components/SchemaMarkup';
import { type Language } from '@/lib/translations';

export default function Home() {
  const [lang, setLang] = useState<Language>('nl');

  return (
    <>
      <SchemaMarkup />
      <main className="flex-1">
        <Header lang={lang} onLangChange={setLang} />
        <Hero lang={lang} />
        <Products lang={lang} />
        <Experience lang={lang} />
        <Process lang={lang} />
        <Applications lang={lang} />
        <Trust lang={lang} />
        <Market lang={lang} />
        <Quality lang={lang} />
        <Brand lang={lang} />
        <FAQ lang={lang} />
        <CTA lang={lang} />
        <Footer lang={lang} />
        <Popup lang={lang} />
        <MobileFixedButtons lang={lang} />
      </main>
    </>
  );
}
