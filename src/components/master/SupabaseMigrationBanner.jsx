import React, { useState } from 'react';
import { AlertTriangle, Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';
import {
  ADVISORS_MIGRATION_SQL,
  SUPABASE_SQL_EDITOR_URL,
} from '../../lib/advisorsMigrationSql';

export default function SupabaseMigrationBanner({ onRetry, showToast, compact = false, sql = ADVISORS_MIGRATION_SQL, title = 'Falta activar las tablas nuevas en tu base de datos Supabase:' }) {
  const [copied, setCopied] = useState(false);

  const handleCopySql = () => {
    navigator.clipboard?.writeText(sql);
    setCopied(true);
    showToast?.('SQL copiado. Pégalo en Supabase SQL Editor y presiona Run.');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      style={{
        backgroundColor: '#fffbeb',
        border: '1px solid #fcd34d',
        borderRadius: '16px',
        padding: compact ? '12px 16px' : '16px 18px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#92400e', fontSize: '0.82rem', maxWidth: '680px' }}>
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>{title}</strong>{' '}
          Haz clic en <strong>Copiar SQL</strong>, ábrelo en tu <strong>Supabase SQL Editor</strong>, pega y presiona{' '}
          <strong>Run</strong>. Luego pulsa <strong>Verificar Conexión</strong>.
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
        <button
          type="button"
          onClick={handleCopySql}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 12px',
            borderRadius: '9px',
            border: 'none',
            backgroundColor: '#d97706',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '0.78rem',
            cursor: 'pointer',
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'SQL Copiado' : '1. Copiar SQL'}</span>
        </button>

        <a
          href={SUPABASE_SQL_EDITOR_URL}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 12px',
            borderRadius: '9px',
            border: '1px solid #f59e0b',
            backgroundColor: '#ffffff',
            color: '#92400e',
            fontWeight: 800,
            fontSize: '0.78rem',
            textDecoration: 'none',
          }}
        >
          <span>2. Abrir SQL Editor</span>
          <ExternalLink size={13} />
        </a>

        <button
          type="button"
          onClick={onRetry}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 12px',
            borderRadius: '9px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            color: '#0b1528',
            fontWeight: 800,
            fontSize: '0.78rem',
            cursor: 'pointer',
          }}
        >
          <RefreshCw size={13} />
          <span>3. Verificar Conexión</span>
        </button>
      </div>
    </div>
  );
}
