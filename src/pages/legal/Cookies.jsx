import React from 'react';
import LegalPage, { Aviso, CorreoLegal, TablaLegal } from './LegalPage';
import { RUTAS_LEGALES } from '../../lib/legalConfig';

const secciones = [
  {
    id: 'que-son',
    titulo: 'Qué son las cookies',
    contenido: (
      <>
        <p>
          Las cookies son pequeños archivos que un sitio web guarda en tu navegador o dispositivo. Sirven para que el
          sitio «recuerde» cosas entre visitas: por ejemplo, que ya iniciaste sesión o cómo dejaste configurada una
          preferencia. También existen tecnologías similares, como el almacenamiento local del navegador, que cumplen
          funciones parecidas; en esta política nos referimos a todas ellas como «cookies».
        </p>
        <p>
          Las cookies no son programas y no pueden ejecutar código en tu dispositivo. Algunas duran solo mientras
          tienes el navegador abierto (<strong>cookies de sesión</strong>) y otras permanecen un tiempo definido (
          <strong>cookies persistentes</strong>).
        </p>
      </>
    ),
  },
  {
    id: 'tipos',
    titulo: 'Qué tipos de cookies usa Zeply',
    contenido: (
      <>
        <TablaLegal
          encabezados={['Tipo', 'Para qué sirve', '¿Puedes desactivarla?']}
          filas={[
            [
              'Esenciales y de sesión',
              'Mantener tu sesión iniciada de forma segura, proteger formularios y permitir funciones básicas como administrar tu tienda o completar un pedido.',
              'No de forma individual: sin ellas el servicio no funciona. Puedes bloquearlas en el navegador, pero no podrás iniciar sesión ni usar funciones básicas.',
            ],
            [
              'De preferencias',
              'Recordar ajustes que eliges, como preferencias de visualización o de configuración, para no pedirlos en cada visita.',
              'Sí, desde tu navegador. El sitio seguirá funcionando, pero tendrá que pedirte esos ajustes de nuevo.',
            ],
            [
              'De analítica (si aplica)',
              'Medir de forma agregada cómo se usa el sitio (páginas visitadas, funciones usadas) para mejorar el servicio, cuando estas herramientas estén activas.',
              'Sí, desde tu navegador o con las opciones que ofrezca la herramienta de analítica, sin que eso afecte el uso básico.',
            ],
          ]}
        />
        <Aviso tono="menta">
          Zeply no usa cookies para vender tus datos personales. El tratamiento de datos asociado a las cookies se
          rige por la <a href={RUTAS_LEGALES.privacidad}>política de privacidad</a>.
        </Aviso>
        <p>
          Ten en cuenta que <strong>cada tienda creada en Zeply</strong> puede usar sus propias herramientas o
          enlaces a servicios de terceros (por ejemplo, WhatsApp o una pasarela de pago), que pueden guardar sus
          propias cookies bajo sus propias políticas. Zeply no controla las cookies de esos terceros.
        </p>
      </>
    ),
  },
  {
    id: 'finalidad',
    titulo: 'Finalidad y duración',
    contenido: (
      <>
        <p>En concreto, las cookies de Zeply se usan para:</p>
        <ul>
          <li>Autenticarte y mantener tu sesión segura mientras administras tu tienda.</li>
          <li>Recordar preferencias y el estado de funciones de la plataforma o de una tienda.</li>
          <li>Proteger la seguridad del servicio y prevenir abusos.</li>
          <li>Entender el uso general del sitio y mejorarlo, cuando la analítica esté activa.</li>
        </ul>
        <p>
          Las cookies de sesión se eliminan al cerrar el navegador o al cerrar sesión. Las persistentes permanecen
          hasta que vencen o hasta que las borras desde tu navegador.
        </p>
      </>
    ),
  },
  {
    id: 'desactivar',
    titulo: 'Cómo desactivar o borrar las cookies',
    contenido: (
      <>
        <p>
          Puedes bloquear, limitar o borrar las cookies en cualquier momento desde la configuración de tu navegador.
          La ruta exacta varía según el navegador, pero por lo general está en:
        </p>
        <ul>
          <li>
            <strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies y otros datos de sitios.
          </li>
          <li>
            <strong>Edge:</strong> Configuración → Cookies y permisos del sitio.
          </li>
          <li>
            <strong>Firefox:</strong> Ajustes → Privacidad y seguridad → Cookies y datos del sitio.
          </li>
          <li>
            <strong>Safari:</strong> Ajustes o Preferencias → Privacidad.
          </li>
        </ul>
        <p>
          Allí puedes borrar las cookies ya guardadas, bloquear las de sitios específicos o bloquearlas todas. Si
          usas Zeply en varios dispositivos o navegadores, debes ajustar cada uno por separado.
        </p>
      </>
    ),
  },
  {
    id: 'efecto',
    titulo: 'Qué pasa si las desactivas',
    contenido: (
      <>
        <ul>
          <li>
            <strong>Si bloqueas las esenciales:</strong> no podrás iniciar sesión ni administrar tu tienda, y algunas
            funciones de compra o de pedido pueden dejar de funcionar.
          </li>
          <li>
            <strong>Si bloqueas las de preferencias:</strong> el sitio funciona, pero no recordará tus ajustes entre
            visitas.
          </li>
          <li>
            <strong>Si bloqueas las de analítica:</strong> no afecta tu uso; simplemente no contaremos tu visita en
            las estadísticas agregadas.
          </li>
        </ul>
        <p>
          Si después de bloquear cookies algo deja de funcionar, puedes volver a permitirlas para Zeply desde la
          misma configuración del navegador.
        </p>
      </>
    ),
  },
  {
    id: 'cambios-contacto',
    titulo: 'Cambios y contacto',
    contenido: (
      <>
        <p>
          Podemos actualizar esta política si cambian las cookies que usamos o las herramientas del servicio. La
          versión vigente será la publicada en esta página, con su fecha de actualización.
        </p>
        <p>
          Si tienes preguntas sobre cookies o sobre tus datos, escríbenos a <CorreoLegal />. Consulta también la{' '}
          <a href={RUTAS_LEGALES.privacidad}>política de privacidad</a> y los{' '}
          <a href={RUTAS_LEGALES.terminos}>términos y condiciones</a>.
        </p>
      </>
    ),
  },
];

export default function Cookies() {
  return (
    <LegalPage
      pagina="cookies"
      titulo="Política de cookies"
      resumen="Qué cookies usa Zeply, para qué sirven y cómo desactivarlas desde tu navegador, explicado en lenguaje sencillo."
      secciones={secciones}
    />
  );
}
