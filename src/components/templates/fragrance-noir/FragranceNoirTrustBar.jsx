import React from 'react';
import { Truck, ShieldCheck, Headphones, CreditCard } from 'lucide-react';

export default function FragranceNoirTrustBar() {
  const trustItems = [
    {
      id: 'envios',
      title: 'Envíos Rápidos',
      subtitle: 'a todo el país',
      icon: Truck
    },
    {
      id: 'segura',
      title: 'Compra Segura',
      subtitle: 'tus datos protegidos',
      icon: ShieldCheck
    },
    {
      id: 'atencion',
      title: 'Atención 24/7',
      subtitle: 'Siempre contigo',
      icon: Headphones
    },
    {
      id: 'pagos',
      title: 'Múltiples Métodos',
      subtitle: 'de Pago protegidos',
      icon: CreditCard
    }
  ];

  return (
    <div className="bg-[#07080b] text-white py-8 border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center gap-3.5 group justify-center md:justify-start"
              >
                <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#d4a853] group-hover:scale-110 group-hover:bg-[#d4a853]/10 transition-all shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-400 font-light">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
