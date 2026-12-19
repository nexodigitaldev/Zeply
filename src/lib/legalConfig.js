// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN LEGAL DE ZEPLY
//
// ⚠️ TODO (Otto): completa las constantes marcadas con TODO antes de publicar
// estas páginas como definitivas. Mientras un valor sea `null`, las páginas
// legales muestran un texto genérico y NO inventan ningún dato.
//
// Datos conocidos (2026-12-19): Zeply lo opera una persona natural con RUT,
// todavía sin registro en Cámara de Comercio. Por eso aquí NO hay razón
// social ni NIT de empresa inventados. El correo del administrador maestro
// NO es un correo público y NO debe publicarse en estas páginas.
// ─────────────────────────────────────────────────────────────────────────────

export const LEGAL = {
  // Nombre comercial del servicio.
  marca: 'Zeply',

  // TODO (Otto): nombre completo de la persona natural responsable de Zeply,
  // tal como debe aparecer en los términos y en la política de privacidad.
  // Ejemplo de formato: 'Nombre Apellido'. Déjalo en null si prefieres que
  // las páginas digan solo «la persona natural responsable de Zeply».
  responsableNombre: null,

  // TODO (Otto): identificación del responsable SOLO si decides publicarla
  // (por ejemplo, el NIT del RUT). No es obligatorio inventar una; si queda
  // en null, las páginas no muestran ninguna identificación.
  responsableIdentificacion: null,

  // Descripción veraz de la forma de operación. No cambiar a una razón
  // social hasta que exista registro en Cámara de Comercio.
  responsableTipo: 'persona natural con RUT, sin registro en Cámara de Comercio todavía',

  // TODO (Otto): ciudad desde la que operas (por ejemplo, 'Bogotá').
  // Si queda en null, las páginas dicen solo «Colombia».
  responsableCiudad: null,

  responsablePais: 'Colombia',

  // TODO (Otto): dirección física SOLO si decides publicarla. Si queda en
  // null, las páginas no muestran ninguna dirección.
  responsableDireccion: null,

  // TODO (Otto): correo público de contacto legal y de privacidad
  // (por ejemplo, un buzón tipo legal@ o privacidad@ del dominio de Zeply).
  // NO usar el correo del administrador maestro: ese no es público.
  // Mientras sea null, las páginas indican ejercer los derechos por el
  // canal de contacto publicado en la plataforma, sin inventar un correo.
  correoLegal: null,

  // Fecha de última actualización de las tres páginas legales.
  fechaActualizacion: '19 de diciembre de 2026',
};

// Rutas públicas de las páginas legales. App.jsx debe registrar exactamente
// estas rutas para que los enlaces entre páginas funcionen.
export const RUTAS_LEGALES = {
  terminos: '/terminos',
  privacidad: '/privacidad',
  cookies: '/cookies',
};

export const PAGINAS_LEGALES = [
  { clave: 'terminos', ruta: RUTAS_LEGALES.terminos, etiqueta: 'Términos y condiciones' },
  { clave: 'privacidad', ruta: RUTAS_LEGALES.privacidad, etiqueta: 'Política de privacidad' },
  { clave: 'cookies', ruta: RUTAS_LEGALES.cookies, etiqueta: 'Política de cookies' },
];

// Texto del responsable listo para mostrar, sin inventar datos:
// - Con nombre: «Nombre Apellido, persona natural con RUT…»
// - Sin nombre (TODO pendiente): «la persona natural responsable de Zeply…»
export function textoResponsable() {
  if (LEGAL.responsableNombre) {
    const id = LEGAL.responsableIdentificacion
      ? `, identificada con ${LEGAL.responsableIdentificacion}`
      : '';
    return `${LEGAL.responsableNombre}${id}, ${LEGAL.responsableTipo}`;
  }
  return `la persona natural responsable de ${LEGAL.marca} (${LEGAL.responsableTipo})`;
}

// «Bogotá, Colombia» si la ciudad ya se completó; «Colombia» si sigue en TODO.
export function textoUbicacion() {
  return LEGAL.responsableCiudad
    ? `${LEGAL.responsableCiudad}, ${LEGAL.responsablePais}`
    : LEGAL.responsablePais;
}

export default LEGAL;
