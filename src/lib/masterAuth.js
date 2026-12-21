// Acceso a la Consola Central Zeply.
// La clave maestra NO vive en el código: la verifica Supabase Auth en el
// servidor. Aquí solo queda el correo autorizado a entrar.
export const MASTER_ADMIN_EMAIL = 'nexodigitaldev@gmail.com';
export const MASTER_LOGIN_PATH = '/zeply-core-v9x';
export const MASTER_CONSOLE_PATH = '/zeply-core-v9x/console';
export const MASTER_RECOVERY_PATH = '/zeply-core-v9x/recuperar';
export const LEGACY_MASTER_SESSION_KEY = 'zeply_master_admin_session';

export function isMasterUser(user) {
  return Boolean(
    user && typeof user.email === 'string' &&
    user.email.trim().toLowerCase() === MASTER_ADMIN_EMAIL
  );
}

export function clearLegacyMasterSession() {
  try {
    localStorage.removeItem(LEGACY_MASTER_SESSION_KEY);
  } catch {
    // Sin almacenamiento disponible no hay sesión heredada que limpiar.
  }
}
