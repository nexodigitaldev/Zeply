import React from 'react';
import {
  Settings,
  Globe2,
  MessageCircle,
  Clock3,
  Database,
  Save,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import SupabaseMigrationBanner from './SupabaseMigrationBanner';
import { PLATFORM_SETTINGS_SQL } from '../../lib/platformSettings';

const card = {
  backgroundColor: '#ffffff',
  borderRadius: '18px',
  padding: '22px',
  border: '1px solid #e2e8f0',
};

const inputStyle = {
  width: '100%',
  padding: '11px 13px',
  borderRadius: '10px',
  border: '1px solid #cbd5e1',
  fontSize: '0.92rem',
  boxSizing: 'border-box',
  color: '#0b1528',
  backgroundColor: '#ffffff',
  outlineColor: '#0050f0',
};

function ModuleHeader({ icon: Icon, title, description, bg, color }) {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '16px' }}>
      <div style={{ width: '40px', height: '40px', borderRadius: '11px', backgroundColor: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={19} />
      </div>
      <div>
        <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0b1528', margin: 0 }}>{title}</h3>
        <p style={{ fontSize: '0.8rem', color: '#64748b', margin: '3px 0 0', lineHeight: 1.45 }}>{description}</p>
      </div>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: '6px' }}>{label}</label>
      {children}
      {hint && <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: '6px 0 0', lineHeight: 1.45 }}>{hint}</p>}
    </div>
  );
}

function StatusRow({ label, value, tone = '#0b1528' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', padding: '10px 0', borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem' }}>
      <span style={{ color: '#64748b', fontWeight: 600 }}>{label}</span>
      <strong style={{ color: tone, textAlign: 'right' }}>{value}</strong>
    </div>
  );
}

export default function MasterSettingsTab({
  isMobile,
  systemSettings,
  setSystemSettings,
  handleSaveSettings,
  savingSettings,
  settingsState,
  onRetrySettings,
  showToast,
  isSupabaseLive,
  tenantsCount,
  advisorsCount,
}) {
  const { loading, missingSchema, error, saveError, updatedAt, source, savedSettings } = settingsState;
  const isDirty = JSON.stringify(systemSettings) !== JSON.stringify(savedSettings);
  const whatsappDigits = String(systemSettings.supportWhatsapp || '').replace(/\D/g, '');
  const whatsappPreview = whatsappDigits.length === 10 ? `+57 ${whatsappDigits}` : 'Escribe 10 dígitos';

  const statusPill = loading
    ? { text: 'Cargando desde Supabase…', bg: '#eff6ff', color: '#0050f0' }
    : missingSchema
      ? { text: 'Falta activar la tabla en Supabase', bg: '#fffbeb', color: '#b45309' }
      : source === 'supabase'
        ? { text: 'Guardado en Supabase', bg: '#dcfce7', color: '#15803d' }
        : { text: 'Valores de este navegador, sin guardar en Supabase', bg: '#fffbeb', color: '#b45309' };

  return (
    <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Encabezado */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: '#0050f0', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Settings size={20} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 900, color: '#0b1528', margin: 0, letterSpacing: '-0.02em' }}>Configuración</h2>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '2px 0 0' }}>
              Parámetros globales de Zeply, guardados en la base de datos.
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 800, padding: '6px 12px', borderRadius: '999px', backgroundColor: statusPill.bg, color: statusPill.color }}>
            {statusPill.text}
          </span>
          <button
            type="submit"
            disabled={savingSettings || loading || !isDirty}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '7px',
              padding: '10px 18px', borderRadius: '10px', border: 'none',
              backgroundColor: savingSettings || loading || !isDirty ? '#94a3b8' : '#0050f0',
              color: '#ffffff', fontWeight: 800, fontSize: '0.86rem',
              cursor: savingSettings || loading || !isDirty ? 'not-allowed' : 'pointer',
            }}
          >
            <Save size={15} />
            <span>{savingSettings ? 'Guardando…' : isDirty ? 'Guardar cambios' : 'Sin cambios por guardar'}</span>
          </button>
        </div>
      </div>

      {missingSchema && (
        <SupabaseMigrationBanner
          onRetry={onRetrySettings}
          showToast={showToast}
          sql={PLATFORM_SETTINGS_SQL}
          title="Falta activar la tabla de configuración en tu base de datos Supabase:"
        />
      )}

      {(saveError || (!missingSchema && error)) && (
        <div style={{ display: 'flex', gap: '9px', alignItems: 'flex-start', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '14px', padding: '13px 16px', color: '#991b1b', fontSize: '0.84rem', lineHeight: 1.5 }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>{saveError || error}</span>
        </div>
      )}

      {!missingSchema && source === 'supabase' && updatedAt && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#15803d', fontSize: '0.8rem', fontWeight: 700 }}>
          <CheckCircle2 size={15} />
          <span>Último guardado en Supabase: {new Date(updatedAt).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}</span>
        </div>
      )}

      {/* Módulos independientes */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '18px', alignItems: 'start' }}>
        <section style={card}>
          <ModuleHeader
            icon={Globe2}
            title="Plataforma"
            description="Nombre interno de Zeply en el panel maestro y en los documentos de cobro. No cambia el logo ni la marca pública de la landing."
            bg="#eff6ff"
            color="#0050f0"
          />
          <Field label="Nombre de la plataforma" hint="Entre 2 y 60 caracteres.">
            <input
              type="text"
              value={systemSettings.platformName}
              maxLength={60}
              onChange={(e) => setSystemSettings({ ...systemSettings, platformName: e.target.value })}
              style={inputStyle}
            />
          </Field>
        </section>

        <section style={card}>
          <ModuleHeader
            icon={MessageCircle}
            title="Soporte"
            description="WhatsApp central de soporte. Lo usan la pestaña Soporte de este panel y el botón de WhatsApp en preguntas frecuentes de la landing."
            bg="#dcfce7"
            color="#16a34a"
          />
          <Field label="WhatsApp de soporte central" hint={`10 dígitos de Colombia, sin el +57. Quedará como ${whatsappPreview}.`}>
            <input
              type="tel"
              inputMode="numeric"
              value={systemSettings.supportWhatsapp}
              maxLength={14}
              onChange={(e) => setSystemSettings({ ...systemSettings, supportWhatsapp: e.target.value.replace(/[^\d+ ]/g, '') })}
              style={inputStyle}
            />
          </Field>
          {whatsappDigits.length === 10 && (
            <a
              href={`https://wa.me/57${whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '12px', fontSize: '0.8rem', fontWeight: 800, color: '#16a34a', textDecoration: 'none' }}
            >
              Probar enlace de WhatsApp <ExternalLink size={13} />
            </a>
          )}
        </section>

        <section style={card}>
          <ModuleHeader
            icon={Clock3}
            title="Prueba gratuita"
            description="Días de prueba para tiendas nuevas. Aplica al registrarse después de guardar; las tiendas ya creadas conservan su fecha de vencimiento."
            bg="#e0f2fe"
            color="#0284c7"
          />
          <Field
            label="Días de prueba gratis"
            hint="Entre 1 y 90 días. Ojo: la landing y los términos dicen hoy «7 días» en texto fijo; si cambias este número, hay que actualizar esos textos para que coincidan."
          >
            <input
              type="number"
              min={1}
              max={90}
              value={systemSettings.trialDays}
              onChange={(e) => setSystemSettings({ ...systemSettings, trialDays: e.target.value === '' ? '' : Number(e.target.value) })}
              style={{ ...inputStyle, maxWidth: '180px' }}
            />
          </Field>
        </section>

        <section style={card}>
          <ModuleHeader
            icon={Database}
            title="Infraestructura"
            description="Estado real de la base de datos y de esta configuración. Solo lectura."
            bg="#f1f5f9"
            color="#475569"
          />
          <div>
            <StatusRow
              label="Conexión con Supabase"
              value={isSupabaseLive ? '● Conectado' : '● Sin conexión'}
              tone={isSupabaseLive ? '#16a34a' : '#dc2626'}
            />
            <StatusRow
              label="Tabla de configuración"
              value={loading ? 'Verificando…' : missingSchema ? 'Pendiente de activar' : 'Activa'}
              tone={missingSchema ? '#b45309' : '#16a34a'}
            />
            <StatusRow label="Tiendas registradas" value={tenantsCount} />
            <StatusRow label="Asesoras registradas" value={advisorsCount} />
            <StatusRow label="Ruta protegida del panel" value="/zeply-core-v9x" />
            <div style={{ paddingTop: '10px', fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.5 }}>
              Solo el correo maestro autenticado puede cambiar esta configuración; la lectura pública cubre únicamente nombre, WhatsApp de soporte y días de prueba, que ya son datos públicos.
            </div>
          </div>
        </section>
      </div>
    </form>
  );
}
