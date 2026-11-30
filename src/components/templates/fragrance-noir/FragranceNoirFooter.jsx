import React from 'react';

// Logos oficiales de métodos de pago en SVG
const PaymentVisa = () => (
  <svg className="h-5 w-auto" viewBox="0 0 48 16" fill="none">
    <path d="M19.1 1.2L12.5 15.8H8.3L5.1 3.5C4.9 2.7 4.7 2.4 4.1 2C3.1 1.5 1.5 1 0 0.7L0.1 0.3H7C7.9 0.3 8.7 0.9 8.9 1.9L10.6 11L14.7 0.3H19.1ZM35.8 10.7C35.8 6.6 30.1 6.4 30.1 4.6C30.1 4 30.6 3.4 31.8 3.2C32.4 3.1 34 3.1 35.8 3.9L36.5 0.7C35.5 0.3 34.2 0 32.6 0C28.6 0 25.8 2.1 25.8 5.1C25.8 7.3 27.8 8.6 29.3 9.4C30.9 10.2 31.4 10.7 31.4 11.4C31.4 12.5 30.1 13 28.9 13C26.9 13 25.7 12.5 24.8 12.1L24 15.4C25 15.9 26.8 16.3 28.7 16.3C33 16.3 35.8 14.1 35.8 10.7ZM46.4 15.8H50L46.9 0.3H43.6C42.8 0.3 42.1 0.8 41.8 1.5L35.7 15.8H39.9L40.7 13.6H45.8L46.4 15.8ZM41.8 10.6L43.9 4.8L45.1 10.6H41.8ZM25.2 0.3L21.9 15.8H17.9L21.2 0.3H25.2Z" fill="#1A1F71" />
  </svg>
);

const PaymentMastercard = () => (
  <svg className="h-6 w-auto" viewBox="0 0 36 22" fill="none">
    <circle cx="12" cy="11" r="11" fill="#EB001B" />
    <circle cx="24" cy="11" r="11" fill="#F79E1B" />
    <path d="M18 3.5C20.1 5.3 21.5 8 21.5 11C21.5 14 20.1 16.7 18 18.5C15.9 16.7 14.5 14 14.5 11C14.5 8 15.9 5.3 18 3.5Z" fill="#FF5F00" />
  </svg>
);

const PaymentAmex = () => (
  <svg className="h-5 w-auto" viewBox="0 0 38 20" fill="none">
    <rect width="38" height="20" rx="3" fill="#006FCF" />
    <text x="19" y="14" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">AMEX</text>
  </svg>
);

const PaymentPayPal = () => (
  <svg className="h-5 w-auto" viewBox="0 0 60 18" fill="none">
    <path d="M7.5 1.5L3.8 16.5H0.8L4.5 1.5H7.5ZM17.2 6.5C16.8 8.8 15.1 10.4 12.8 10.4H10.3L9.1 15.2H6.5L9.5 3.2H13.6C15.8 3.2 17.5 4.5 17.2 6.5ZM14.4 6.7C14.6 5.4 13.6 4.8 12.4 4.8H11.2L10.3 8.8H11.5C12.8 8.8 14.2 8.4 14.4 6.7Z" fill="#003087" />
    <path d="M22.5 6.5C22.1 8.8 20.4 10.4 18.1 10.4H15.6L14.4 15.2H11.8L14.8 3.2H18.9C21.1 3.2 22.8 4.5 22.5 6.5Z" fill="#0079C1" />
    <text x="32" y="13" fill="#003087" fontSize="11" fontWeight="bold" fontFamily="sans-serif">PayPal</text>
  </svg>
);

export default function FragranceNoirFooter() {
  return (
    <footer id="contacto" className="bg-[#050608] text-neutral-300 pt-16 pb-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ============================================================== */}
        {/* FILA PRINCIPAL: 4 COLUMNAS EDITORIALES                         */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* COLUMNA 1: LOGO E IDENTIDAD (4 columnas) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-white/20 rounded-lg flex flex-col items-center justify-between p-1.5">
                <div className="w-3.5 h-1 border border-white/40 rounded-sm" />
                <div className="w-6 h-4 border border-white/40 rounded-sm relative flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c69238]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white leading-none">
                  Fragrance
                </span>
                <span className="text-[10px] tracking-[0.3em] font-semibold text-[#c69238] uppercase">
                  LUX
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-400 font-light max-w-sm">
              Más que un perfume, una actitud. Curaduría de alta perfumería original con entrega garantizada y asesoría personalizada.
            </p>
          </div>

          {/* COLUMNA 2: ENLACES RÁPIDOS (2 columnas) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">
              Enlaces
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#catalogo" className="hover:text-white transition-colors">Perfumes</a>
              </li>
              <li>
                <a href="#ofertas" className="hover:text-white transition-colors">Ofertas</a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: AYUDA Y POLÍTICAS (3 columnas) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">
              Ayuda
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <a href="#preguntas" className="hover:text-white transition-colors">Preguntas Frecuentes</a>
              </li>
              <li>
                <a href="#envios" className="hover:text-white transition-colors">Envíos y Devoluciones</a>
              </li>
              <li>
                <a href="#pagos" className="hover:text-white transition-colors">Formas de Pago</a>
              </li>
              <li>
                <a href="#terminos" className="hover:text-white transition-colors">Términos y Condiciones</a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: SÍGUENOS Y MÉTODOS DE PAGO (3 columnas) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">
              Síguenos
            </h4>
            
            {/* Redes Sociales */}
            <div className="flex items-center gap-3">
              <a href="#instagram" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:border-[#c69238] transition-all">
                <span className="text-xs font-bold">IG</span>
              </a>
              <a href="#tiktok" aria-label="TikTok" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:border-[#c69238] transition-all">
                <span className="text-xs font-bold">TK</span>
              </a>
              <a href="#youtube" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:border-[#c69238] transition-all">
                <span className="text-xs font-bold">YT</span>
              </a>
              <a href="#facebook" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:border-[#c69238] transition-all">
                <span className="text-xs font-bold">FB</span>
              </a>
            </div>

            {/* Métodos de Pago con fondo blanco limpio para máxima legibilidad */}
            <div className="pt-2">
              <p className="text-[11px] text-neutral-400 mb-2 font-medium">Pagos 100% Seguros</p>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-white shadow-sm border border-neutral-300">
                <PaymentVisa />
                <span className="h-4 w-[1px] bg-neutral-200" />
                <PaymentMastercard />
                <span className="h-4 w-[1px] bg-neutral-200" />
                <PaymentAmex />
                <span className="h-4 w-[1px] bg-neutral-200" />
                <PaymentPayPal />
              </div>
            </div>
          </div>

        </div>

        {/* ============================================================== */}
        {/* BARRA INFERIOR DE COPYRIGHT Y CRÉDITOS                          */}
        {/* ============================================================== */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3">
          <p>© 2026 Fragrance Lux. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1 text-neutral-400">
            Diseñado con <span className="text-red-500">❤️</span> para ti en Zeply
          </p>
        </div>

      </div>
    </footer>
  );
}
