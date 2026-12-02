import React from 'react';
import { SOCIAL_META } from './FragranceNoirSocialIcons';

export default function FragranceNoirFooter({
  storeName = 'Fragrance Lux',
  socialLinks = {},
  helpPages = {},
  onGoHome,
  onSelectCategory,
  onSelectHelpPage
}) {
  const activeSocials = SOCIAL_META.filter((s) => socialLinks[s.id]?.enabled);
  const [firstWord, ...restWords] = storeName.trim().split(' ');
  const subWord = restWords.join(' ') || 'LUX';

  return (
    <footer className="bg-[#050608] text-neutral-300 pt-16 pb-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* FILA PRINCIPAL: 4 COLUMNAS EDITORIALES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">

          {/* COLUMNA 1: LOGO E IDENTIDAD */}
          <div className="lg:col-span-4 space-y-4">
            <button onClick={onGoHome} className="flex items-center gap-3 text-left cursor-pointer">
              <div className="w-9 h-9 border border-white/20 rounded-lg flex flex-col items-center justify-between p-1.5">
                <div className="w-3.5 h-1 border border-white/40 rounded-sm" />
                <div className="w-6 h-4 border border-white/40 rounded-sm relative flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c69238]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white leading-none">
                  {firstWord || 'Fragrance'}
                </span>
                <span className="text-[10px] tracking-[0.28em] font-semibold text-[#c69238] uppercase">
                  {subWord}
                </span>
              </div>
            </button>

            <p className="text-sm text-neutral-400 font-light max-w-sm leading-relaxed">
              Más que un perfume, una actitud. Curaduría de alta perfumería original con entrega garantizada y asesoría personalizada.
            </p>
          </div>

          {/* COLUMNA 2: ENLACES RÁPIDOS (SIN CONTACTO) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">
              Enlaces
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <button onClick={onGoHome} className="hover:text-white transition-colors cursor-pointer">
                  Inicio
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory?.('all')} className="hover:text-white transition-colors cursor-pointer">
                  Perfumes
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory?.('ofertas')} className="hover:text-white transition-colors cursor-pointer">
                  Ofertas
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: AYUDA Y POLÍTICAS (PÁGINAS INDIVIDUALES ADMINISTRABLES) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">
              Ayuda
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <button onClick={() => onSelectHelpPage?.('faq')} className="hover:text-white transition-colors cursor-pointer text-left">
                  {helpPages.faq?.title || 'Preguntas Frecuentes'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectHelpPage?.('shipping')} className="hover:text-white transition-colors cursor-pointer text-left">
                  {helpPages.shipping?.title || 'Envíos y Devoluciones'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectHelpPage?.('payment')} className="hover:text-white transition-colors cursor-pointer text-left">
                  {helpPages.payment?.title || 'Formas de Pago'}
                </button>
              </li>
              <li>
                <button onClick={() => onSelectHelpPage?.('terms')} className="hover:text-white transition-colors cursor-pointer text-left">
                  {helpPages.terms?.title || 'Términos y Condiciones'}
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: SÍGUENOS (LOGOS ORIGINALES HABILITADOS) & MÉTODOS DE PAGO */}
          <div className="lg:col-span-3 space-y-4">
            {activeSocials.length > 0 && (
              <div>
                <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono mb-3">
                  Síguenos
                </h4>
                <div className="flex items-center gap-3">
                  {activeSocials.map(({ id, label, Component }) => (
                    <a
                      key={id}
                      href={socialLinks[id]?.url || `#${id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:scale-110 hover:border-[#c69238] transition-all"
                    >
                      <Component size={20} />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Logos Originales de Pago sobre fondo blanco limpio en una sola línea */}
            <div className="pt-1">
              <p className="text-[11px] text-neutral-400 mb-2.5 font-medium">Métodos de Pago</p>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white shadow-sm border border-neutral-200 whitespace-nowrap">
                <img src="/assets/payments/nequi.png" alt="Nequi" className="h-[16px] w-auto object-contain shrink-0" />
                <img src="/assets/payments/bre-b.png" alt="Bre-B" className="h-[16px] w-auto object-contain shrink-0" />
                <img src="/assets/payments/mastercard.png" alt="Mastercard" className="h-[17px] w-auto object-contain shrink-0" />
                <img src="/assets/payments/visa.png" alt="Visa" className="h-[14px] w-auto object-contain shrink-0" />
              </div>
            </div>
          </div>

        </div>

        {/* BARRA INFERIOR DE COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3">
          <p>© 2026 {storeName}. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1 text-neutral-400">
            Diseñado con <span className="text-red-500">❤️</span> para ti en Zeply
          </p>
        </div>

      </div>
    </footer>
  );
}
