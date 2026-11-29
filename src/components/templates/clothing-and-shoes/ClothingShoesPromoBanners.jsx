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
      tag: "OFERTA FLASH CALZADO",
      title: "2x1 en Sneakers Urbanos",
      desc: "Combina tus pares favoritos. El de menor valor se descuenta automáticamente en el checkout.",
      cta: "Aprovechar 2x1 →",
      btnBg: '#ffffff',
      btnText: '#be123c',
      bgGradient: "linear-gradient(135deg, #dc2626 0%, #be123c 100%)",
      tagBg: "rgba(0, 0, 0, 0.3)"
    },
    {
      id: "b2",
      campaign: "40off",
      tag: "CUPÓN -40% OFF",
      title: "Hoodies & Chaquetas",
      desc: "Usa el cupón ZEPLY40 al comprar o llévate prendas seleccionadas con 40% de descuento directo.",
      cta: "Comprar Ropa →",
      btnBg: '#fbbf24',
      btnText: '#0f172a',
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      tagBg: "#fbbf24",
      tagText: "#0f172a"
    },
    {
      id: "b3",
      campaign: "envio-gratis",
      tag: "OUTFIT COMPLETO",
      title: "Arma tu Look & Ahorra",
      desc: "Arma tu combo con 1 calzado + 1 prenda de vestir y no pagas nada de flete nacional.",
      cta: "Crear mi Outfit →",
      btnBg: '#ffffff',
      btnText: '#065f46',
      bgGradient: "linear-gradient(135deg, #047857 0%, #0f766e 100%)",
      tagBg: "rgba(0, 0, 0, 0.3)"
    }
  ];

  const list = banners && banners.length > 0 ? banners : defaultBanners;

  return (
    <section 
      style={{
        maxWidth: '1280px',
        margin: '36px auto 16px',
        padding: '0 20px',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px'
        }}
      >
        {list.map((item, index) => {
          const bgGrad = item.bgGradient || (
            index === 0 
              ? "linear-gradient(135deg, #dc2626 0%, #be123c 100%)" 
              : index === 1 
              ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)" 
              : "linear-gradient(135deg, #047857 0%, #0f766e 100%)"
          );
          const btnBackground = item.btnBg || (index === 1 ? '#fbbf24' : '#ffffff');
          const btnTextColor = item.btnText || (index === 0 ? '#be123c' : index === 1 ? '#0f172a' : '#065f46');

          return (
            <div
              key={item.id || index}
              onClick={() => onSelectCampaign(item.campaign)}
              style={{
                background: bgGrad,
                color: '#ffffff',
                borderRadius: '24px',
                padding: '28px 24px',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.16)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.25s, box-shadow 0.25s',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '200px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 22px 45px rgba(0, 0, 0, 0.24)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 0, 0, 0.16)';
              }}
            >
              <div style={{ position: 'relative', zIndex: 10 }}>
                <span 
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    backgroundColor: item.tagBg || 'rgba(0,0,0,0.3)',
                    color: item.tagText || '#ffffff',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    display: 'inline-block',
                    marginBottom: '10px'
                  }}
                >
                  {item.tag}
                </span>

                <h3 
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 900,
                    lineHeight: 1.15,
                    color: '#ffffff',
                    margin: '0 0 8px'
                  }}
                >
                  {item.title}
                </h3>

                <p 
                  style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255, 255, 255, 0.88)',
                    lineHeight: 1.45,
                    margin: 0
                  }}
                >
                  {item.desc}
                </p>
              </div>

              <div style={{ paddingTop: '20px', position: 'relative', zIndex: 10 }}>
                <span 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 20px',
                    backgroundColor: btnBackground,
                    color: btnTextColor,
                    fontWeight: 900,
                    fontSize: '0.82rem',
                    borderRadius: '12px',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.2)'
                  }}
                >
                  <span>{item.cta}</span>
                </span>
              </div>

              {/* Decoración semitransparente */}
              <div 
                style={{
                  position: 'absolute',
                  right: '-16px',
                  bottom: '-20px',
                  opacity: 0.12,
                  pointerEvents: 'none'
                }}
              >
                {index === 0 && <Tag size={120} />}
                {index === 1 && <Percent size={120} />}
                {index === 2 && <Truck size={120} />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
