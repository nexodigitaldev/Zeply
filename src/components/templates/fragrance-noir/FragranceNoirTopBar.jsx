import React from 'react';
import { Truck, ShieldCheck, Tag } from 'lucide-react';
import { SOCIAL_META } from './FragranceNoirSocialIcons';

export default function FragranceNoirTopBar({ socialLinks = {} }) {
  const activeSocials = SOCIAL_META.filter((s) => socialLinks[s.id]?.enabled);

  return (
    <div className="bg-[#050608] border-b border-white/5 text-neutral-300 text-xs py-2 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">

        {/* Promesas de valor */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 text-[11px] sm:text-xs tracking-wide">
          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <Truck className="w-3.5 h-3.5 text-[#d4a853]" />
            <span>Envíos a todo el país</span>
          </span>

          <span className="hidden md:inline-block text-neutral-700">|</span>

          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d4a853]" />
            <span>Compra segura</span>
          </span>

          <span className="hidden md:inline-block text-neutral-700">|</span>

          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <Tag className="w-3.5 h-3.5 text-[#d4a853]" />
            <span>Los mejores precios</span>
          </span>
        </div>

        {/* Redes sociales habilitadas por el dueño de tienda */}
        {activeSocials.length > 0 && (
          <div className="flex items-center gap-3 text-neutral-400">
            <span className="text-[11px] hidden sm:inline text-neutral-400 font-light">Síguenos:</span>
            <div className="flex items-center gap-2.5">
              {activeSocials.map(({ id, label, Component }) => (
                <a
                  key={id}
                  href={socialLinks[id]?.url || `#${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hover:scale-110 transition-transform duration-200 flex items-center"
                >
                  <Component size={17} />
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
