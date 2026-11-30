import React, { useMemo } from 'react';
import { Sparkles, Shield, Gem } from 'lucide-react';

/**
 * Cintillo animado tipo Marquee con anuncios de valor aleatorios y rotativos para Joyería de Lujo.
 */
export default function JewelryMarquee({ customAnnouncements = null }) {
  // Barajado aleatorio para que los anuncios nunca salgan en secuencia estricta
  const items = useMemo(() => {
    const list = (customAnnouncements && customAnnouncements.length > 0)
      ? [...customAnnouncements]
      : [
          "💎 ENVÍO ASEGURADO A TODA COLOMBIA CON GUÍA DE RASTREO",
          "⚡ ORO LAMINADO 18K CON GARANTÍA DE POR VIDA EN KILATAJE",
          "🎁 ESTUCHE DE TERCIOPELO DE LUJO GRATIS EN TODAS LAS COMPRAS",
          "🛡️ CERTIFICADO DE AUTENTICIDAD FÍSICO INCLUIDO",
          "✨ COLECCIÓN NUPCIAL & COMPROMISO CON DIAMANTES GIA",
          "⌚ RELOJERÍA SUIZA CON GARANTÍA DE PRECISIÓN 24 MESES"
        ];
    
    // Algoritmo Fisher-Yates aleatorio
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }, [customAnnouncements]);

  // Duplicamos la lista para lograr un bucle infinito y continuo sin saltos
  const repeatedItems = [...items, ...items, ...items];

  return (
    <div 
      style={{
        backgroundColor: '#05080e',
        borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
        color: '#f5efe6',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
        zIndex: 50,
        height: '38px',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <style>{`
        @keyframes jewelryTicker {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-jewelry-marquee {
          display: inline-flex;
          align-items: center;
          animation: jewelryTicker 40s linear infinite;
        }
        .animate-jewelry-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="animate-jewelry-marquee">
        {repeatedItems.map((text, idx) => (
          <div 
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '0 28px',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: idx % 2 === 0 ? '#d4af37' : '#ffffff'
            }}
          >
            <span>{text}</span>
            <span style={{ color: '#d4af37', opacity: 0.6 }}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
