import React from 'react';
import { ArrowLeft, HelpCircle, Truck, CreditCard, FileText } from 'lucide-react';

const PAGE_ICONS = {
  faq: HelpCircle,
  shipping: Truck,
  payment: CreditCard,
  terms: FileText
};

export default function FragranceNoirInfoPage({
  pageId = 'faq',
  helpPages = {},
  onSelectPage,
  onBackHome
}) {
  const pageData = helpPages[pageId] || helpPages.faq || {
    title: 'Información de la Tienda',
    subtitle: '',
    content: ''
  };
  const ActiveIcon = PAGE_ICONS[pageId] || HelpCircle;

  const navItems = [
    { id: 'faq', label: helpPages.faq?.title || 'Preguntas Frecuentes' },
    { id: 'shipping', label: helpPages.shipping?.title || 'Envíos y Devoluciones' },
    { id: 'payment', label: helpPages.payment?.title || 'Formas de Pago' },
    { id: 'terms', label: helpPages.terms?.title || 'Términos y Condiciones' }
  ];

  return (
    <section className="bg-[#faf7f2] min-h-[70vh] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-700 hover:text-[#9e7225] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a la tienda</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          {/* Menú lateral de Ayuda */}
          <aside className="md:col-span-4 bg-white rounded-2xl border border-neutral-200 p-4 sm:p-5 shadow-sm space-y-2">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9e7225] px-2 pb-1">
              Centro de Ayuda
            </p>
            {navItems.map((item) => {
              const Icon = PAGE_ICONS[item.id] || FileText;
              const isActive = item.id === pageId;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectPage?.(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#07080b] text-[#e2b467] font-semibold shadow-sm'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Contenido Principal Editorial */}
          <article className="md:col-span-8 bg-white rounded-3xl border border-neutral-200 p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex items-start gap-4 border-b border-neutral-100 pb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#07080b] text-[#e2b467] flex items-center justify-center shrink-0">
                <ActiveIcon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900">
                  {pageData.title}
                </h1>
                {pageData.subtitle && (
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {pageData.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-line space-y-4">
              {pageData.content}
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
