import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ClothingShoesCategories({ onFilterCategory, onExploreAll }) {
  const categories = [
    {
      id: "calzado",
      title: "Sneakers & Calzado",
      subtitle: "Deportivos, casuales y retro",
      modelsCount: "42 Modelos",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "chaquetas",
      title: "Chaquetas & Hoodies",
      subtitle: "Algodón pesado y térmicas",
      modelsCount: "28 Modelos",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "camisetas",
      title: "Camisetas & Tops",
      subtitle: "Corte regular y oversize 240g",
      modelsCount: "35 Modelos",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "pantalones",
      title: "Jeans & Joggers",
      subtitle: "Corte táctico y comodidad total",
      modelsCount: "19 Modelos",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-wider text-slate-500">
            Navegación Rápida
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Especialidades de la Tienda
          </h2>
        </div>

        <button
          type="button"
          onClick={onExploreAll}
          className="text-sm font-bold text-slate-900 hover:text-slate-600 flex items-center gap-1.5 cursor-pointer"
        >
          <span>Ver catálogo completo</span>
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onFilterCategory(cat.id)}
            className="cursor-pointer group relative rounded-2xl overflow-hidden aspect-4/5 bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block mb-0.5">
                {cat.modelsCount}
              </span>
              <h4 className="text-base sm:text-lg font-black leading-tight">
                {cat.title}
              </h4>
              <p className="text-xs text-slate-300 mt-1 hidden sm:block">
                {cat.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
