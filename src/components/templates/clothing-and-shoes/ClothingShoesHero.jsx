import React from 'react';
import { ArrowRight, Flame, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function ClothingShoesHero({
  onExploreCatalog,
  onOpenPromoCampaign,
  onOpenProductDetail,
  featuredProduct
}) {
  const displayProduct = featuredProduct || {
    id: "runner-pro-street",
    title: "Runner Pro Street V2",
    price: 79.99,
    comparePrice: 120.00,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80"
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950 text-white overflow-hidden py-14 sm:py-20 lg:py-24">
      {/* Luces de fondo decorativas */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Lado Izquierdo: Propuesta de Valor y CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Flame size={14} className="text-amber-400" />
            <span>Colección Oficial 2025/2026</span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span>Edición Limitada</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white">
            Calzado Ergonómico y Moda Urbana Sin Límites.
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
            Descubre sneakers de alto rendimiento y prendas streetwear fabricadas con tejidos pesados de máxima durabilidad. Tallas exactas, entrega rápida y checkout seguro con Shopify.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="px-7 py-4 bg-white text-slate-950 hover:bg-slate-100 rounded-xl font-extrabold text-sm tracking-wide transition shadow-xl shadow-white/10 flex items-center gap-2 cursor-pointer"
            >
              <span>Explorar Todo el Catálogo</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => onOpenPromoCampaign('2x1')}
              className="px-6 py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-sm tracking-wide transition shadow-xl shadow-rose-600/30 flex items-center gap-2 cursor-pointer"
            >
              <span>Aprovechar 2x1 en Calzado</span>
              <span className="bg-black/30 text-white text-[10px] px-1.5 py-0.5 rounded font-black">HOT</span>
            </button>
          </div>

          {/* Badges de Garantía */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg text-xs">
            <div className="flex items-start gap-2.5">
              <Truck size={18} className="text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white text-sm">Despacho 24h</p>
                <p className="text-slate-400 text-[11px]">Envíos asegurados</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <RefreshCw size={18} className="text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white text-sm">Cambio Gratis</p>
                <p className="text-slate-400 text-[11px]">Garantía de calce</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck size={18} className="text-sky-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white text-sm">Shopify Secure</p>
                <p className="text-slate-400 text-[11px]">Checkout blindado</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lado Derecho: Tarjeta Visual de Producto Estrella */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl bg-gradient-to-tr from-white/15 to-white/5 p-4 border border-white/20 backdrop-blur-xl shadow-2xl">
            <div className="h-80 sm:h-96 rounded-2xl bg-zinc-900 overflow-hidden relative group">
              <img
                src={displayProduct.image}
                alt={displayProduct.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              
              <div className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black uppercase px-2.5 py-1 rounded-md shadow-md">
                -35% OFERTA FLASH
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                <div>
                  <span className="text-xs text-amber-300 font-bold tracking-wider uppercase">Más Vendido</span>
                  <h3 className="text-lg font-black">{displayProduct.title}</h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xl font-black text-white">${displayProduct.price.toFixed(2)}</span>
                    {displayProduct.comparePrice && (
                      <span className="text-xs text-slate-400 line-through">${displayProduct.comparePrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProductDetail(displayProduct)}
                  className="px-4 py-2 bg-white text-slate-900 text-xs font-extrabold rounded-xl hover:bg-slate-200 transition shadow-lg cursor-pointer"
                >
                  Ver Ficha →
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
