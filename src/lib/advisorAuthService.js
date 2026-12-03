import { supabase } from './supabase';
import { sanitizeInput, isValidEmail } from './security';
import {
  hashAdvisorPassword,
  verifyAdvisorPassword,
  saveAdvisorSession,
} from './advisorService';

export async function updateAdvisorProfile(advisorId, { fullName, whatsapp, documentId }) {
  const cleanName = sanitizeInput(fullName);
  const cleanPhone = String(whatsapp || '').replace(/\D/g, '');
  if (!cleanName || cleanPhone.length < 7) {
    return { advisor: null, error: { message: 'Nombre y WhatsApp válido son obligatorios.' } };
  }

  const { data, error } = await supabase
    .from('advisors')
    .update({
      full_name: cleanName,
      whatsapp: cleanPhone,
      document_id: sanitizeInput(documentId || ''),
      updated_at: new Date().toISOString(),
    })
    .eq('id', advisorId)
    .select()
    .single();

  if (error) return { advisor: null, error };
  const safe = { ...data };
  delete safe.password_hash;
  saveAdvisorSession(safe);
  return { advisor: safe, error: null };
}

export async function changeAdvisorPassword(advisorId, currentPassword, newPassword) {
  if (!currentPassword || !newPassword || newPassword.length < 6) {
    return { ok: false, error: { message: 'La nueva contraseña debe tener al menos 6 caracteres.' } };
  }

  const { data: adv, error: fetchErr } = await supabase
    .from('advisors')
    .select('id, password_hash')
    .eq('id', advisorId)
    .single();

  if (fetchErr || !adv) {
    return { ok: false, error: fetchErr || { message: 'Cuenta no encontrada.' } };
  }

  const valid = await verifyAdvisorPassword(currentPassword, adv.password_hash);
  if (!valid) {
    return { ok: false, error: { message: 'La contraseña actual no coincide.' } };
  }

  const nextHash = await hashAdvisorPassword(newPassword);
  const { error: updErr } = await supabase
    .from('advisors')
    .update({ password_hash: nextHash, updated_at: new Date().toISOString() })
    .eq('id', advisorId);

  if (updErr) return { ok: false, error: updErr };
  return { ok: true, error: null };
}

/**
 * Paso 1 de recuperación: valida correo y WhatsApp registrado contra Supabase
 * y genera un código temporal de 6 dígitos con vencimiento de 30 minutos.
 */
export async function requestAdvisorPasswordReset(email, whatsappVerification) {
  const cleanEmail = sanitizeInput(email).toLowerCase();
  const cleanPhone = String(whatsappVerification || '').replace(/\D/g, '');
  if (!isValidEmail(cleanEmail) || cleanPhone.length < 7) {
    return { resetCode: null, error: { message: 'Ingresa un correo válido y tu WhatsApp registrado.' } };
  }

  const { data: adv, error } = await supabase
    .from('advisors')
    .select('id, full_name, email, whatsapp, status')
    .eq('email', cleanEmail)
    .maybeSingle();

  if (error) return { resetCode: null, error };
  if (!adv) {
    return { resetCode: null, error: { message: 'No encontramos ninguna asesora con ese correo.' } };
  }

  const storedPhone = String(adv.whatsapp || '').replace(/\D/g, '');
  const phoneMatches =
    storedPhone === cleanPhone ||
    storedPhone.endsWith(cleanPhone.slice(-7)) ||
    cleanPhone.endsWith(storedPhone.slice(-7));

  if (!phoneMatches) {
    return {
      resetCode: null,
      error: { message: 'El número de WhatsApp no coincide con el registrado en esta cuenta.' },
    };
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();

  const { error: updErr } = await supabase
    .from('advisors')
    .update({
      reset_token: code,
      reset_token_expires_at: expiresAt,
      updated_at: new Date().toISOString(),
    })
    .eq('id', adv.id);

  if (updErr) {
    return { resetCode: null, error: updErr };
  }

  return { resetCode: code, advisorName: adv.full_name, error: null };
}

export async function confirmAdvisorPasswordReset(email, resetCode, newPassword) {
  const cleanEmail = sanitizeInput(email).toLowerCase();
  const cleanCode = sanitizeInput(resetCode).trim();
  if (!isValidEmail(cleanEmail) || !cleanCode || !newPassword || newPassword.length < 6) {
    return { ok: false, error: { message: 'Completa el código y una contraseña de mínimo 6 caracteres.' } };
  }

  const { data: adv, error } = await supabase
    .from('advisors')
    .select('id, reset_token, reset_token_expires_at')
    .eq('email', cleanEmail)
    .maybeSingle();

  if (error || !adv) {
    return { ok: false, error: error || { message: 'Cuenta no encontrada.' } };
  }

  if (!adv.reset_token || adv.reset_token !== cleanCode) {
    return { ok: false, error: { message: 'Código de verificación inválido.' } };
  }

  const expiresMs = adv.reset_token_expires_at ? new Date(adv.reset_token_expires_at).getTime() : 0;
  if (!expiresMs || Date.now() > expiresMs) {
    return { ok: false, error: { message: 'El código expiró. Solicita uno nuevo.' } };
  }

  const nextHash = await hashAdvisorPassword(newPassword);
  const { error: updErr } = await supabase
    .from('advisors')
    .update({
      password_hash: nextHash,
      reset_token: null,
      reset_token_expires_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', adv.id);

  if (updErr) return { ok: false, error: updErr };
  return { ok: true, error: null };
}
