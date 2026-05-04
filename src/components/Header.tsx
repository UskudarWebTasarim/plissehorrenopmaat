'use client';

import { useState } from 'react';
import { translations, type Language } from '@/lib/translations';

interface HeaderProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
}

export default function Header({ lang, onLangChange }: HeaderProps) {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">PH</span>
            </div>
            <span className="font-semibold text-secondary text-lg hidden sm:block">
              Plissé Horren
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-gray-700 hover:text-primary transition-colors">
              {lang === 'nl' ? 'Home' : 'Ana Sayfa'}
            </a>
            <a href="#products" className="text-gray-700 hover:text-primary transition-colors">
              {t.products.title}
            </a>
            <a href="#brand" className="text-gray-700 hover:text-primary transition-colors">
              {t.brand.title}
            </a>
            <a href="#faq" className="text-gray-700 hover:text-primary transition-colors">
              {lang === 'nl' ? 'Veelgestelde Vragen' : 'SSS'}
            </a>
            <a href="#contact" className="text-gray-700 hover:text-primary transition-colors">
              {lang === 'nl' ? 'Contact' : 'İletişim'}
            </a>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onLangChange('nl')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                lang === 'nl'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🇳🇱 NL
            </button>
            <button
              onClick={() => onLangChange('tr')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                lang === 'tr'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🇹🇷 TR
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t">
            <a href="#hero" className="block text-gray-700 hover:text-primary transition-colors">
              {lang === 'nl' ? 'Home' : 'Ana Sayfa'}
            </a>
            <a href="#products" className="block text-gray-700 hover:text-primary transition-colors">
              {t.products.title}
            </a>
            <a href="#brand" className="block text-gray-700 hover:text-primary transition-colors">
              {t.brand.title}
            </a>
            <a href="#faq" className="block text-gray-700 hover:text-primary transition-colors">
              {lang === 'nl' ? 'Veelgestelde Vragen' : 'SSS'}
            </a>
            <a href="#contact" className="block text-gray-700 hover:text-primary transition-colors">
              {lang === 'nl' ? 'Contact' : 'İletişim'}
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
