import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, PieChart } from 'lucide-react';
import { formatCOP } from '../../lib/plansCatalog';

export function LineAreaChartCard({ dailyTotals = [] }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  const w = 360;
  const h = 155;
  const padX = 14;
  const padY = 18;

  const maxVal = Math.max(1, ...dailyTotals.map((d) => d.amount));
  const hasAnySales = dailyTotals.some((d) => d.amount > 0);
  const count = Math.max(2, dailyTotals.length);

  const points = dailyTotals.map((d, i) => {
    const x = padX + (i / (count - 1)) * (w - padX * 2);
    const ratio = hasAnySales ? d.amount / maxVal : 0;
    const y = h - padY - ratio * (h - padY * 2);
    return { x, y, ...d };
  });

  const linePath =
    points.length > 0
      ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      : `M ${padX} ${h - padY} L ${w - padX} ${h - padY}`;

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${h - padY} L ${points[0].x.toFixed(1)} ${h - padY} Z`
      : '';

  const hovered = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      whileHover={{ y: -2 }}
      style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '9px', backgroundColor: '#eff6ff', color: '#0050f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0b1528' }}>Comisiones del Mes</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Tendencia diaria (Día 1 al {dailyTotals.length || 30})</div>
          </div>
        </div>
        {hovered && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '8px', backgroundColor: '#eff6ff', color: '#0050f0' }}>
            Día {hovered.day}: {formatCOP(hovered.amount)}
          </span>
        )}
      </div>

      <div style={{ position: 'relative' }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: '165px', overflow: 'visible' }}>
          <defs>
            <linearGradient id="zeplyAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0050f0" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#008be5" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((g) => {
            const gy = padY + g * (h - padY * 2);
            return <line key={g} x1={padX} y1={gy} x2={w - padX} y2={gy} stroke="#f1f5f9" strokeWidth="1" />;
          })}

          {areaPath && (
            <motion.path
              d={areaPath}
              fill="url(#zeplyAreaGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            />
          )}

          <motion.path
            d={linePath}
            fill="none"
            stroke="#0050f0"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />

          {points.map((pt, idx) => (
            <g key={pt.day} onMouseEnter={() => setHoverIdx(idx)} onMouseLeave={() => setHoverIdx(null)} style={{ cursor: 'pointer' }}>
              <circle cx={pt.x} cy={pt.y} r="7" fill="transparent" />
              {(pt.amount > 0 || hoverIdx === idx) && (
                <motion.circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoverIdx === idx ? 5 : 3.5}
                  fill="#0050f0"
                  stroke="#ffffff"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.015 }}
                />
              )}
            </g>
          ))}
        </svg>

        {!hasAnySales && (
          <div style={{ textAlign: 'center', fontSize: '0.73rem', color: '#94a3b8', marginTop: '-10px', marginBottom: '4px' }}>
            Las curvas subirán automáticamente con cada plan vendido
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, paddingTop: '4px', borderTop: '1px solid #f1f5f9' }}>
        <span>Día 1</span>
        <span>Corte Día 15</span>
        <span>Día {dailyTotals.length || 30}</span>
      </div>
    </motion.div>
  );
}

export function WeeklyBarsChartCard({ weeklyBars = [] }) {
  const [activeBar, setActiveBar] = useState(null);
  const maxBar = Math.max(1, ...weeklyBars.map((b) => b.amount));
  const hasSales = weeklyBars.some((b) => b.amount > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.14 }}
      whileHover={{ y: -2 }}
      style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '9px', backgroundColor: '#ecfdf5', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BarChart3 size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0b1528' }}>Ventas por Semana</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Comparativo semanal del mes</div>
          </div>
        </div>
        {activeBar !== null && weeklyBars[activeBar] && (
          <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '8px', backgroundColor: '#ecfdf5', color: '#15803d' }}>
            {formatCOP(weeklyBars[activeBar].amount)}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '150px', gap: '12px', padding: '10px 6px 0', borderBottom: '1px solid #f1f5f9' }}>
        {weeklyBars.map((bar, idx) => {
          const pct = hasSales ? Math.max(bar.amount > 0 ? 12 : 4, Math.round((bar.amount / maxBar) * 100)) : 8;
          const color = idx % 2 === 0 ? '#0050f0' : '#10b981';

          return (
            <div
              key={bar.label}
              onMouseEnter={() => setActiveBar(idx)}
              onMouseLeave={() => setActiveBar(null)}
              style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', cursor: 'pointer' }}
            >
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#475569', marginBottom: '4px' }}>
                {bar.licenses > 0 ? `${bar.licenses} lic.` : ''}
              </div>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.12 + idx * 0.08 }}
                style={{
                  width: '100%',
                  maxWidth: '34px',
                  borderRadius: '8px 8px 3px 3px',
                  background: idx % 2 === 0 ? 'linear-gradient(180deg, #008be5 0%, #0050f0 100%)' : 'linear-gradient(180deg, #34d399 0%, #10b981 100%)',
                  opacity: activeBar === null || activeBar === idx ? 1 : 0.65,
                  boxShadow: activeBar === idx ? `0 6px 14px ${color}40` : 'none',
                }}
              />
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: '6px' }}>
        {weeklyBars.map((bar) => (
          <div key={bar.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#0b1528' }}>{bar.label}</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>{bar.range}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function TopPlansDonutCard({ donutSegments = [], totalSoldPlans = 0 }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPct = 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.22 }}
      whileHover={{ y: -2 }}
      style={{ backgroundColor: '#ffffff', borderRadius: '18px', padding: '20px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '10px' }}>
        <div style={{ width: '30px', height: '30px', borderRadius: '9px', backgroundColor: '#f3e8ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PieChart size={16} />
        </div>
        <div>
          <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0b1528' }}>Planes Más Vendidos</div>
          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Distribución circular por plan</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '18px', flexWrap: 'wrap', padding: '6px 0' }}>
        <div style={{ position: 'relative', width: '136px', height: '136px' }}>
          <svg width="136" height="136" viewBox="0 0 136 136" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="68" cy="68" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="18" />
            {totalSoldPlans > 0 &&
              donutSegments.map((seg, i) => {
                const segLength = (seg.pct / 100) * circumference;
                const offset = circumference - (accumulatedPct / 100) * circumference;
                accumulatedPct += seg.pct;

                return (
                  <motion.circle
                    key={seg.id}
                    cx="68"
                    cy="68"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="18"
                    strokeDasharray={`${segLength} ${circumference}`}
                    strokeDashoffset={offset}
                    strokeLinecap="butt"
                    initial={{ opacity: 0, strokeDasharray: `0 ${circumference}` }}
                    animate={{ opacity: 1, strokeDasharray: `${segLength} ${circumference}` }}
                    transition={{ duration: 0.75, delay: 0.15 + i * 0.12, ease: 'easeOut' }}
                  />
                );
              })}
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0b1528', lineHeight: 1 }}>{totalSoldPlans}</div>
            <div style={{ fontSize: '0.67rem', fontWeight: 700, color: '#64748b' }}>Planes</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: '130px' }}>
          {donutSegments.map((seg) => (
            <div key={seg.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#334155', fontWeight: 700 }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: seg.color }} />
                {seg.name}
              </span>
              <strong style={{ color: '#0b1528' }}>{seg.pct}% ({seg.count})</strong>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
