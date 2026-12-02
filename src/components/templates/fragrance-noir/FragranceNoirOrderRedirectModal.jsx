import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { BrandWhatsAppLogo } from './FragranceNoirSocialIcons';

const REDIRECT_SECONDS = 10;

export default function FragranceNoirOrderRedirectModal({
  orderModalData,
  onClose
}) {
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    if (!orderModalData) return undefined;
    setSecondsLeft(REDIRECT_SECONDS);

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          window.open(orderModalData.whatsappUrl, '_blank');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [orderModalData]);

  if (!orderModalData) return null;

  const progressPct = ((REDIRECT_SECONDS - secondsLeft) / REDIRECT_SECONDS) * 100;

  return (
    <div className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-[#0b0c10] text-white rounded-3xl border border-[#c69238]/60 shadow-2xl p-6 sm:p-8 text-center space-y-5">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-300 hover:text-white cursor-pointer"
          aria-label="Cerrar aviso"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Animación de confirmación */}
        <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" />
          <div className="relative w-16 h-16 rounded-full bg-emerald-500/25 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-lg">
            <Check className="w-8 h-8 stroke-[2.5]" />
          </div>
        </div>

        <div className="space-y-2">
          <span className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#c69238]/15 border border-[#c69238]/40 text-[#e2b467]">
            Orden #{orderModalData.orderId}
          </span>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
            Pedido creado, reenviándote a WhatsApp
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            {secondsLeft > 0
              ? `Estamos preparando tu resumen detallado. Redirigiendo automáticamente en ${secondsLeft} segundos...`
              : 'Resumen enviado. Si no se abrió automáticamente, pulsa el botón inferior.'}
          </p>
        </div>

        {/* Barra de progreso animada de 10 segundos */}
        <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#25D366] via-[#c69238] to-[#e8be74] transition-all duration-1000 ease-linear"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <a
          href={orderModalData.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 shadow-lg transition-transform hover:scale-[1.02]"
        >
          <BrandWhatsAppLogo size={20} />
          <span>Ir a WhatsApp ahora</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
