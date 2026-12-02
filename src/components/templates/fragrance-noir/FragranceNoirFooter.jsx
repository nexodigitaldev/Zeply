import React from 'react';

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

            <p className="text-sm text-neutral-400 font-light max-w-sm leading-relaxed">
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

          {/* COLUMNA 4: SÍGUENOS Y MÉTODOS DE PAGO ORIGINALES (3 columnas) */}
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

            {/* Métodos de Pago Originales sobre fondo blanco limpio en una sola línea */}
            <div className="pt-2">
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
