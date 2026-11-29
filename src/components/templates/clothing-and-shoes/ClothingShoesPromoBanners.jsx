import React from 'react';
import { ArrowRight, Tag, Percent, Truck } from 'lucide-react';

export default function ClothingShoesPromoBanners({
  banners,
  onSelectCampaign
}) {
  const defaultBanners = [
    {
      id: "b1",
      campaign: "2x1",
      tag: "Oferta Flash Calzado",
      title: "2x1 en Sneakers Urbanos",
      desc: "Combina tus pares favoritos. El de menor valor se descuenta automáticamente en el checkout.",
      cta: "Ir a Colección 2x1",
      icon: Tag,
      gradient: "from-red-600 to-rose-700"
    },
    {
      id: "b2",
      campaign: "40off",
      tag: "Cupón -40% OFF",
      title: "Hoodies y Chaquetas",
      desc: "Prendas urbanas con 40% de descuento directo. Aplica en prendas seleccionadas.",
      cta: "Ver Ropa con -40%",
      icon: Percent,
      gradient: "from-slate-900 to-zinc-800"
    },
    {
      id: "b3",
      campaign: "envio-gratis",
      tag: "Outfit Completo",
      title: "Envío Gratis en Packs",
      desc: "Arma tu look combinando 1 calzado + 1 prenda y no pagas nada de flete nacional.",
      cta: "Ver Packs & Outfits",
      icon: Truck,
      gradient: "from-emerald-700 to-teal-800"
    }
  ];

  const list = banners && banners.length > 0 ? banners : defaultBanners;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {list.map((item, index) => {
          const IconComponent = item.icon || Tag;
          const bgGrad = item.gradient || (index === 0 ? "from-red-600 to-rose-700" : index === 1 ? "from-slate-900 to-zinc-800" : "from-emerald-700 to-teal-800");

          return (
            <div
              key={item.id || index}
              onClick={() => onSelectCampaign(item.campaign)}
              className={`cursor-pointer bg-gradient-to-r ${bgGrad} text-white rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:scale-[1.02] hover:shadow-2xl transition-all duration-300`}
            >
              <div className="relative z-10 space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest bg-black/30 px-2.5 py-1 rounded-md inline-block">
                  {item.tag}
                </span>

                <h3 className="text-2xl font-black leading-tight text-white">
                  {item.title}
                </h3>

                <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
                  {item.desc}
                </p>

                <div className="pt-3">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-slate-950 font-bold text-xs rounded-xl shadow-md group-hover:bg-slate-100 transition">
                    <span>{item.cta}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Icono de Fondo Decorativo */}
              <div className="absolute -right-4 -bottom-6 w-32 h-32 opacity-15 group-hover:scale-110 group-hover:opacity-25 transition-all duration-500 pointer-events-none flex items-center justify-center">
                <IconComponent size={110} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
