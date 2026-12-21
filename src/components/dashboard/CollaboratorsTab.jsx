import React, { useEffect, useState } from 'react';
import { Users, Trash2, Copy, Check } from 'lucide-react';
import {
  COLLABORATOR_PERMISSIONS,
  COLLABORATORS_SQL,
  collaboratorLimit,
  createCollaborator,
  deleteCollaborator,
  fetchCollaborators,
  updateCollaborator,
} from '../../lib/collaborators';

export default function CollaboratorsTab({ store, primaryColor = '#0050f0', showToast, onUpgrade }) {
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

  const togglePerm = (id) =>
    setForm((f) => ({
      ...f,
      permissions: f.permissions.includes(id)
        ? f.permissions.filter((p) => p !== id)
        : [...f.permissions, id],
    }));

  const handleCreate = async (e) => {
    e.preventDefault();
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

  if (limit === 0) {
    return (
      <div style={card}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: '0 0 10px' }}>Colaboradores</h3>
        <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: 1.55, maxWidth: '700px' }}>
          Tu plan actual es solo para ti. Desde el <strong>Plan Starter</strong> puedes crear
          <strong> 1 colaborador</strong> con permisos, y en <strong>Pro VIP hasta 3</strong>:
          ver métricas, ver o crear pedidos, productos, banners y envíos, sin acceso a pasarelas ni a tu plan.
        </p>
        <button type="button" onClick={onUpgrade} style={{ padding: '12px 24px', borderRadius: '12px', border: 'none', backgroundColor: primaryColor, color: '#fff', fontWeight: 800, cursor: 'pointer' }}>
          Ver planes y subir a Starter
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Users size={22} color={primaryColor} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0b1528', margin: 0 }}>Colaboradores</h3>
          <span style={{ fontSize: '0.72rem', fontWeight: 800, backgroundColor: '#eef4ff', color: '#0647e8', padding: '3px 8px', borderRadius: '6px' }}>
            {list.length} de {limit} en tu plan
          </span>
        </div>
        <p style={{ fontSize: '0.88rem', color: '#64748b', lineHeight: 1.55, maxWidth: '720px' }}>
          Crea el acceso de tu colaborador con su correo y una clave. Entra al panel de tu tienda
          y solo ve las secciones que le permitas. Nunca puede ver pasarelas, tu plan ni borrar la tienda.
        </p>

        {missingTable && (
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

        {list.map((c) => (
          <div key={c.id} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', border: '1px solid #e2e8f0', borderRadius: '12px', marginBottom: '10px' }}>
            <div>
              <div style={{ fontWeight: 800, color: '#0b1528' }}>{c.full_name}</div>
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
        ))}

        {list.length < limit && (
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginTop: '18px' }}>
            <input required placeholder="Nombre del colaborador" value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              style={{ padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
            <input required type="email" placeholder="Correo del colaborador" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{ padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
            <input required type="password" placeholder="Clave de acceso (mín. 6)" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={{ padding: '11px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
            <div style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              {COLLABORATOR_PERMISSIONS.map((p) => (
                <label key={p.id} style={{ display: 'inline-flex', gap: '7px', alignItems: 'center', fontSize: '0.86rem', fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.permissions.includes(p.id)} onChange={() => togglePerm(p.id)} />
                  {p.label}
                </label>
              ))}
            </div>
            <button type="submit" disabled={busy}
              style={{ gridColumn: '1 / -1', padding: '13px', borderRadius: '12px', border: 'none', backgroundColor: primaryColor, color: '#fff', fontWeight: 800, cursor: busy ? 'wait' : 'pointer' }}>
              {busy ? 'Creando...' : 'Crear colaborador'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
