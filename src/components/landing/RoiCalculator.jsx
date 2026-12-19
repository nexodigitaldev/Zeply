import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { C, FONT_DISPLAY } from './theme';

const fmt = (v) => `$${Math.round(v).toLocaleString('es-CO')}`;
const PLAN_DESDE = 21900;
const PLAN_STARTER = 49900;

// Calculadora de comisiones (mockup aprobado 2026-12-19): lenguaje simple,
// el visitante pone sus números y ve cuánto le quitan hoy en comisiones
// frente al plan fijo de Zeply con 0% de comisión. No promete ahorro.
// Es un panel: vive dentro de la sección de beneficios (FeaturesGrid).
export default function RoiCalculator() {
  const [precio, setPrecio] = useState(90000);
  const [pedidos, setPedidos] = useState(40);
  const [comision, setComision] = useState(15);

  const r = useMemo(() => {
    const ventas = precio * pedidos;
    const quitan = ventas * (comision / 100);
    return { ventas, quitan, diferencia: quitan - PLAN_STARTER };
  }, [precio, pedidos, comision]);

  const slider = (label, value, set, min, max, step, display) => (
    <label style={{ display: 'block' }}>
      <span style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
        fontSize: '0.92rem', fontWeight: 600, color: '#D7E2F0', marginBottom: 10,
      }}>
        {label}
        <strong style={{
          fontFamily: FONT_DISPLAY, fontSize: '1rem', color: C.menta, whiteSpace: 'nowrap',
        }}>
          {display}
        </strong>
      </span>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => set(Number(e.target.value))}
        aria-label={label}
        style={{ width: '100%', accentColor: C.menta, cursor: 'pointer', margin: 0 }}
      />
    </label>
  );

  const fila = (label, valor, color = C.blanco) => (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 14,
      padding: '12px 0', borderTop: '1px solid rgba(255,255,255,0.10)',
    }}>
      <span style={{ fontSize: '0.92rem', color: '#C7D2E3', lineHeight: 1.45 }}>{label}</span>
      <strong style={{
        fontFamily: FONT_DISPLAY, fontSize: '1.12rem', fontWeight: 800,
        color, whiteSpace: 'nowrap', letterSpacing: '-0.01em',
      }}>
        {valor}
      </strong>
    </div>
  );

  return (
    <div
      style={{
        backgroundColor: C.tinta, borderRadius: 26, color: C.blanco,
        padding: 'clamp(22px, 3vw, 30px)', height: '100%', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <h3 style={{
        fontFamily: FONT_DISPLAY, fontSize: 'clamp(1.45rem, 2.6vw, 1.85rem)', fontWeight: 800,
        letterSpacing: '-0.02em', lineHeight: 1.15, margin: '0 0 8px',
      }}>
        ¿Cuánto te quitan hoy por vender?
      </h3>
      <p style={{ fontSize: '0.94rem', lineHeight: 1.6, color: '#C7D2E3', margin: '0 0 24px' }}>
        Mueve los controles con tus números reales y mira, en pesos, cuánto pagas hoy en comisiones comparado con el plan fijo de Zeply.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 26 }}>
        {slider('Precio promedio de lo que vendes', precio, setPrecio, 20000, 500000, 5000, fmt(precio))}
        {slider('Cuántos pedidos vendes al mes', pedidos, setPedidos, 5, 300, 1, `${pedidos}`)}
        {slider('Comisión que te cobra hoy otra plataforma (%)', comision, setComision, 0, 30, 1, `${comision}%`)}
      </div>

      <div style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: 18, padding: '4px 18px 14px' }}>
        {fila('Lo que vendes al mes', fmt(r.ventas))}
        {fila('Hoy te quitan en comisiones', fmt(r.quitan))}
        {fila('Con Zeply (plan Starter, fijo)', fmt(PLAN_STARTER))}
        {r.diferencia > 0 ? (
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.16)', paddingTop: 14, marginTop: 2 }}>
            <div style={{ fontSize: '0.92rem', color: '#C7D2E3' }}>La diferencia a tu favor sería</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: '1.7rem', fontWeight: 800, color: C.menta }}>
              {fmt(r.diferencia)} <span style={{ fontSize: '0.95rem' }}>/ mes</span>
            </div>
          </div>
        ) : (
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.16)', paddingTop: 14, marginTop: 2, display: 'flex', justifyContent: 'space-between', gap: 14, alignItems: 'baseline' }}>
            <span style={{ fontSize: '0.92rem', color: '#C7D2E3' }}>Entre más vendas, más te conviene el plan fijo</span>
            <strong style={{ fontFamily: FONT_DISPLAY, color: C.menta, whiteSpace: 'nowrap' }}>0% comisión</strong>
          </div>
        )}
      </div>

      <p style={{ fontSize: '1rem', lineHeight: 1.6, color: C.blanco, margin: '18px 0 0', fontWeight: 600 }}>
        Hoy pagas {fmt(r.quitan)} al mes en comisiones. Con Zeply pagas tu plan fijo desde {fmt(PLAN_DESDE)} y 0% de comisión.
      </p>
      <p style={{ fontSize: '0.82rem', lineHeight: 1.6, color: '#8FA3BC', margin: '10px 0 24px' }}>
        Es una cuenta con los números que tú pones, no una promesa de ahorro: tu resultado real depende de cuánto vendas. Las pasarelas de pago pueden cobrar su propia tarifa según tu plan.
      </p>

      <Link
        to="/registro"
        style={{
          marginTop: 'auto', backgroundColor: C.menta, color: C.tinta, textDecoration: 'none',
          fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: '0.98rem',
          padding: '15px 20px', borderRadius: 999,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}
      >
        Probar 7 días gratis <ArrowRight size={17} strokeWidth={2.6} />
      </Link>
    </div>
  );
}
