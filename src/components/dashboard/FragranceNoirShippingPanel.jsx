import React from 'react';
import { Truck, Banknote } from 'lucide-react';

export default function FragranceNoirShippingPanel({
  config,
  setConfig,
  catalogProducts = []
}) {
  const ship = config.shipping || {
    defaultShippingCost: 14000,
    freeShippingThreshold: 250000,
    enableCOD: true,
    freeShippingProductIds: [],
    codProductIds: []
  };

  const toggleProductFlag = (field, id) => {
    const list = ship[field] || [];
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    setConfig((prev) => ({
      ...prev,
      shipping: { ...ship, [field]: next }
    }));
  };

  return (
    <div style={{ backgroundColor: '#ffffff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '22px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <strong style={{ fontSize: '1rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Truck size={17} color="#c69238" />
          <span>Costos de Envío, Compra Mínima y Pago Contraentrega</span>
        </strong>
        <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: '#64748b' }}>
          El envío se suma al total automáticamente salvo que el producto tenga envío gratis o se alcance el monto mínimo configurado.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
            Costo de Envío Base (COP)
          </label>
          <input
            type="number"
            min={0}
            value={ship.defaultShippingCost}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                shipping: { ...ship, defaultShippingCost: Math.max(0, Number(e.target.value) || 0) }
              }))
            }
            style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontWeight: 700 }}
          />
        </div>

        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '4px' }}>
            Compra Mínima para Envío Gratis (0 = no aplica)
          </label>
          <input
            type="number"
            min={0}
            value={ship.freeShippingThreshold}
            onChange={(e) =>
              setConfig((prev) => ({
                ...prev,
                shipping: { ...ship, freeShippingThreshold: Math.max(0, Number(e.target.value) || 0) }
              }))
            }
            style={{ width: '100%', padding: '9px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontWeight: 700 }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '10px 14px' }}>
          <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 800, color: '#92400e' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Banknote size={16} />
              <span>Habilitar Pago Contraentrega</span>
            </span>
            <input
              type="checkbox"
              checked={ship.enableCOD !== false}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  shipping: { ...ship, enableCOD: e.target.checked }
                }))
              }
            />
          </label>
        </div>
      </div>

      {/* Envío gratis o contraentrega específico por perfume */}
      <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '14px' }}>
        <strong style={{ fontSize: '0.88rem', color: '#0f172a', display: 'block', marginBottom: '10px' }}>
          Opciones Individuales por Perfume (Envío Gratis &amp; Contraentrega)
        </strong>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '8px', maxHeight: '260px', overflowY: 'auto' }}>
          {catalogProducts.map((p) => {
            const hasFreeShip = (ship.freeShippingProductIds || []).includes(p.id);
            const hasCod = (ship.codProductIds || []).includes(p.id);
            return (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '8px 10px',
                  borderRadius: '10px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0'
                }}
              >
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.title}
                </span>
                <div style={{ display: 'flex', gap: '10px', flexShrink: 0, fontSize: '0.7rem', fontWeight: 700 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#047857' }}>
                    <input
                      type="checkbox"
                      checked={hasFreeShip}
                      onChange={() => toggleProductFlag('freeShippingProductIds', p.id)}
                    />
                    <span>Gratis</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#b45309' }}>
                    <input
                      type="checkbox"
                      checked={hasCod}
                      onChange={() => toggleProductFlag('codProductIds', p.id)}
                    />
                    <span>COD</span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
