import React, { useEffect, useState } from 'react';
import { Users, Trash2, Copy, Check, Lock } from 'lucide-react';
import {
  COLLABORATOR_PERMISSIONS,
  COLLABORATORS_SQL,
  collaboratorLimit,
  createCollaborator,
  deleteCollaborator,
  fetchCollaborators,
  updateCollaborator,
} from '../../lib/collaborators';

// Plan efectivo: se lee directo de store.plan, igual que en el resto del
// panel (planHasGateway en plansCatalog y COLLABORATOR_LIMITS aquí).
// No existe un "plan base de la prueba" aparte: la prueba de 7 días entra
// como FREE_TRIAL y hoy equivale al Básico (0 colaboradores, sin pasarela).
// Límites: Básico/prueba 0, Starter 1, Pro VIP 3.
const PLAN_LABELS = {
  FREE_TRIAL: 'Prueba Gratis (7 días)',
  BASIC: 'Plan Básico',
  STARTER: 'Plan Starter',
  PRO: 'Plan Pro VIP',
  ENTERPRISE: 'Plan Pro VIP',
};

export default function CollaboratorsTab({ store, primaryColor = '#0647E8', showToast, onUpgrade }) {
  const planId = String(store?.plan || '').toUpperCase();
  const limit = collaboratorLimit(store?.plan);
  const [list, setList] = useState([]);
  const [missingTable, setMissingTable] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', permissions: ['orders_view'] });
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { collaborators, missingTable: missing } = await fetchCollaborators(store?.id);
    setList(collaborators);
    setMissingTable(missing);
  };

  useEffect(() => { load(); }, [store?.id]);

  // La sección siempre se ve completa (listado + formulario). Lo que se
  // bloquea es solo crear: plan sin colaboradores o límite ya alcanzado.
  const planBlocked = limit === 0;
  const limitReached = !planBlocked && list.length >= limit;
  const createBlocked = planBlocked || limitReached;

  const togglePerm = (id) =>
    setForm((f) => ({
      ...f,
      permissions: f.permissions.includes(id)
        ? f.permissions.filter((p) => p !== id)
        : [...f.permissions, id],
    }));

  const handleCreate = async (e) => {
    e.preventDefault();
    if (createBlocked) return;
    if (form.password.length < 6) { showToast?.('La clave del colaborador debe tener al menos 6 caracteres.'); return; }
    setBusy(true);
    const res = await createCollaborator({ tenantId: store?.id, plan: store?.plan, ...form });
    setBusy(false);
    if (res.error) { showToast?.(res.error); if (res.missingTable) setMissingTable(true); return; }
    showToast?.(`Colaborador ${res.collaborator.full_name} creado. Ya puede entrar con su correo y clave.`);
    setForm({ fullName: '', email: '', password: '', permissions: ['orders_view'] });
    load();
  };

  const card = { backgroundColor: '#ffffff', borderRadius: '20px', padding: '28px', border: '1px solid #e2e8f0', marginBottom: '24px' };
  const inputStyle = {
    padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem',
    backgroundColor: createBlocked ? '#F7F9FC' : '#ffffff',
    color: createBlocked ? '#94a3b8' : '#07111F',
    cursor: createBlocked ? 'not-allowed' : 'text',
  };

  return (
    <div data-tour="collaborators">
      <div style={card}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Users size={22} color={primaryColor} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#07111F', margin: 0, fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}>Colaboradores</h3>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: planBlocked ? '#F7F9FC' : '#eef4ff', color: planBlocked ? '#64748b' : '#0647E8', padding: '3px 8px', borderRadius: '6px', border: planBlocked ? '1px solid #e2e8f0' : 'none' }}>
            {planBlocked ? 'Sin colaboradores en tu plan' : `${list.length} de ${limit} en tu plan`}
          </span>
        </div>
        <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.55, maxWidth: '720px' }}>
          Crea el acceso de tu colaborador con su correo y una clave. Entra al panel de tu tienda
          y solo ve las secciones que le permitas. Nunca puede ver pasarelas, tu plan ni borrar la tienda.
          El <strong>Plan Starter</strong> incluye <strong>1 colaborador</strong> y el <strong>Pro VIP hasta 3</strong>.
        </p>

        {createBlocked && (
          <div style={{ backgroundColor: '#F7F9FC', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '14px 16px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Lock size={18} color="#0647E8" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.88rem', color: '#334155', lineHeight: 1.55, flex: '1 1 320px' }}>
              {planBlocked ? (
                <>
                  Tu {PLAN_LABELS[planId] || 'plan actual'} no incluye colaboradores: por ahora el panel es solo para ti.
                  Cambia al <strong>Plan Starter</strong> para crear 1 colaborador, o al <strong>Pro VIP</strong> para crear hasta 3.
                </>
              ) : (
                <>
                  Ya usaste {limit === 1 ? 'el colaborador' : `los ${limit} colaboradores`} de tu {PLAN_LABELS[planId] || 'plan actual'}.
                  {planId === 'STARTER'
                    ? <> Cambia al <strong>Plan Pro VIP</strong> para crear hasta 3, o elimina el actual para crear otro.</>
                    : <> Elimina un colaborador para crear otro.</>}
                </>
              )}
            </span>
            <button
              type="button"
              onClick={onUpgrade}
              style={{ padding: '11px 20px', borderRadius: '12px', border: 'none', backgroundColor: primaryColor, color: '#fff', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', flexShrink: 0 }}
            >
              Cambiar de plan
            </button>
          </div>
        )}

        {missingTable && !planBlocked && (
          <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '12px', padding: '14px 16px', color: '#92400e', fontSize: '0.86rem', marginBottom: '16px' }}>
            Falta activar la tabla de colaboradores en Supabase. Copia el SQL, pégalo en el SQL Editor y presiona Run.
            <button
              type="button"
              onClick={() => { navigator.clipboard?.writeText(COLLABORATORS_SQL); setCopied(true); }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginLeft: '10px', padding: '7px 14px', borderRadius: '9px', border: 'none', backgroundColor: '#d97706', color: '#fff', fontWeight: 800, cursor: 'pointer' }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'SQL copiado' : 'Copiar SQL'}
            </button>
          </div>
        )}

        {list.length === 0 ? (
          <div style={{ padding: '18px 16px', border: '1px dashed #cbd5e1', borderRadius: '12px', marginBottom: '10px', color: '#64748b', fontSize: '0.88rem', lineHeight: 1.55 }}>
            Todavía no tienes colaboradores. {createBlocked
              ? 'Cuando cambies a un plan con colaboradores, aquí verás su acceso y podrás suspenderlo o eliminarlo.'
              : 'Crea el primero con el formulario de abajo.'}
          </div>
        ) : (
          list.map((c) => (
            <div key={c.id} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '10px' }}>
              <div>
                <div style={{ fontWeight: 800, color: '#07111F' }}>{c.full_name}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  {c.email} · {c.status === 'ACTIVE' ? 'Activo' : 'Suspendido'} ·{' '}
                  {COLLABORATOR_PERMISSIONS.filter((p) => (c.permissions || []).includes(p.id)).map((p) => p.label).join(', ') || 'Sin permisos'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={async () => { await updateCollaborator(c.id, { status: c.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }); load(); }}
                  style={{ padding: '8px 14px', borderRadius: '9px', border: '1px solid #cbd5e1', backgroundColor: '#fff', fontWeight: 700, cursor: 'pointer' }}>
                  {c.status === 'ACTIVE' ? 'Suspender' : 'Reactivar'}
                </button>
                <button type="button" onClick={async () => { await deleteCollaborator(c.id); showToast?.('Colaborador eliminado.'); load(); }}
                  style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #fecaca', backgroundColor: '#fff', color: '#dc2626', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', gap: '5px', alignItems: 'center' }}>
                  <Trash2 size={14} /> Eliminar
                </button>
              </div>
            </div>
          ))
        )}

        <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginTop: '18px' }}>
          <input required={!createBlocked} disabled={createBlocked} placeholder="Nombre del colaborador" value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            style={inputStyle} />
          <input required={!createBlocked} disabled={createBlocked} type="email" placeholder="Correo del colaborador" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={inputStyle} />
          <input required={!createBlocked} disabled={createBlocked} type="password" placeholder="Clave de acceso (mín. 6)" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={inputStyle} />
          <div style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            {COLLABORATOR_PERMISSIONS.map((p) => (
              <label key={p.id} style={{ display: 'inline-flex', gap: '7px', alignItems: 'center', fontSize: '0.86rem', fontWeight: 600, color: createBlocked ? '#94a3b8' : '#334155', cursor: createBlocked ? 'not-allowed' : 'pointer' }}>
                <input type="checkbox" disabled={createBlocked} checked={form.permissions.includes(p.id)} onChange={() => togglePerm(p.id)} />
                {p.label}
              </label>
            ))}
          </div>
          <button type="submit" disabled={busy || createBlocked}
            style={{
              gridColumn: '1 / -1', padding: '13px', borderRadius: '12px', border: 'none',
              backgroundColor: createBlocked ? '#e2e8f0' : primaryColor,
              color: createBlocked ? '#64748b' : '#fff',
              fontWeight: 800, cursor: createBlocked ? 'not-allowed' : busy ? 'wait' : 'pointer',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            }}>
            {createBlocked && <Lock size={15} />}
            {busy ? 'Creando...' : planBlocked ? 'Crear colaborador (disponible desde Starter)' : limitReached ? 'Crear colaborador (límite de tu plan alcanzado)' : 'Crear colaborador'}
          </button>
        </form>
      </div>
    </div>
  );
}
