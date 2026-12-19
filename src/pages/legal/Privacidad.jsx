import React from 'react';
import LegalPage, { Aviso, CorreoLegal, TablaLegal } from './LegalPage';
import { RUTAS_LEGALES, textoResponsable, textoUbicacion } from '../../lib/legalConfig';

const secciones = [
  {
    id: 'responsable',
    titulo: 'Quién es el responsable de tus datos',
    contenido: (
      <>
        <p>
          Esta política explica cómo <strong>Zeply</strong> trata los datos personales en su plataforma de tiendas en
          línea, conforme a la <strong>Ley 1581 de 2012</strong> de protección de datos personales de Colombia y sus
          normas reglamentarias.
        </p>
        <p>
          El responsable del tratamiento de los datos de las cuentas y tiendas de Zeply es {textoResponsable()},
          ubicado en {textoUbicacion()}. Puedes contactarnos para temas de privacidad por <CorreoLegal />.
        </p>
        <Aviso tono="menta">
          <strong>En resumen:</strong> recogemos los datos necesarios para que tu tienda funcione, no vendemos datos
          personales y puedes pedir conocer, corregir o suprimir tus datos cuando la ley lo permita.
        </Aviso>
      </>
    ),
  },
  {
    id: 'roles',
    titulo: 'Dos roles distintos: Zeply y cada tienda',
    contenido: (
      <>
        <p>En Zeply conviven dos tratamientos de datos diferentes, y es importante distinguirlos:</p>
        <ul>
          <li>
            <strong>Datos de los usuarios de Zeply</strong> (quienes crean y administran tiendas): Zeply es el{' '}
            <strong>responsable</strong> de estos datos y esta política los regula.
          </li>
          <li>
            <strong>Datos de los compradores de cada tienda</strong> (nombre, contacto, dirección de envío y detalle
            de sus pedidos): la <strong>tienda que vende es la responsable</strong> de esos datos frente a sus
            clientes, porque es quien decide venderles y recoger su información. Zeply actúa solo como{' '}
            <strong>encargado</strong>: almacena y procesa esa información para que la tienda pueda operar, siguiendo
            las instrucciones de la tienda y esta política.
          </li>
        </ul>
        <p>
          Si eres comprador de una tienda creada en Zeply y quieres ejercer tus derechos sobre tus datos de compra,
          dirígete primero a esa tienda, que es la responsable. Si no obtienes respuesta, escríbenos por{' '}
          <CorreoLegal /> y te ayudaremos a canalizar tu solicitud.
        </p>
      </>
    ),
  },
  {
    id: 'datos-recogidos',
    titulo: 'Qué datos recogemos',
    contenido: (
      <>
        <p>Según cómo uses la plataforma, podemos tratar estas categorías de datos:</p>
        <TablaLegal
          encabezados={['Categoría', 'Ejemplos', 'De quién']}
          filas={[
            [
              'Cuenta y contacto',
              'Nombre, correo electrónico, número de teléfono o WhatsApp y datos de acceso gestionados por el proveedor de autenticación.',
              'Usuario de Zeply',
            ],
            [
              'Tienda y catálogo',
              'Nombre de la tienda, logo, productos, precios, descripciones, fotos, dominio y configuración de la tienda.',
              'Usuario de Zeply',
            ],
            [
              'Pedidos y compradores',
              'Nombre del comprador, contacto, dirección de envío, productos pedidos, valores y estado del pedido o del pago.',
              'Compradores de cada tienda',
            ],
            [
              'Pagos del plan',
              'Referencias y estado de los pagos de tu suscripción. No almacenamos datos completos de tarjetas; los procesa la pasarela.',
              'Usuario de Zeply',
            ],
            [
              'Datos técnicos y de uso',
              'Dirección IP, tipo de dispositivo y navegador, registros de actividad y cookies, según la política de cookies.',
              'Usuarios y visitantes',
            ],
            [
              'Soporte y comunicaciones',
              'Mensajes que nos envías y el historial de atención de tus solicitudes.',
              'Usuario de Zeply',
            ],
          ]}
        />
        <p>
          No pedimos datos sensibles (como origen étnico, convicciones religiosas, datos de salud o vida sexual) para
          usar Zeply. Si una tienda decide recoger información adicional de sus compradores, es su responsabilidad
          hacerlo conforme a la ley.
        </p>
      </>
    ),
  },
  {
    id: 'finalidades',
    titulo: 'Para qué usamos los datos',
    contenido: (
      <>
        <p>Usamos los datos personales únicamente para finalidades relacionadas con el servicio:</p>
        <ul>
          <li>Crear y administrar tu cuenta y tu tienda, y permitirte iniciar sesión de forma segura.</li>
          <li>Mostrar tu tienda y tu catálogo a tus compradores y procesar los pedidos que recibas.</li>
          <li>Cobrar tu plan, gestionar renovaciones y llevar los registros contables que exige la ley.</li>
          <li>Enviarte avisos del servicio: seguridad, vencimientos, cambios importantes y respuestas de soporte.</li>
          <li>Prevenir fraude y abusos, y proteger la seguridad de la plataforma y de las tiendas.</li>
          <li>Mejorar el servicio a partir de estadísticas de uso, procurando usar datos agregados cuando sea posible.</li>
          <li>Cumplir obligaciones legales y requerimientos de autoridades competentes.</li>
        </ul>
        <p>
          El tratamiento se apoya en tu autorización, en la ejecución del contrato de suscripción y en las
          obligaciones legales aplicables. <strong>No vendemos datos personales</strong> ni los cedemos a terceros
          para su publicidad.
        </p>
      </>
    ),
  },
  {
    id: 'encargados',
    titulo: 'Proveedores que nos ayudan (encargados)',
    contenido: (
      <>
        <p>
          Para operar, Zeply se apoya en proveedores tecnológicos que tratan datos por cuenta nuestra, solo para
          prestarnos su servicio:
        </p>
        <TablaLegal
          encabezados={['Proveedor', 'Para qué lo usamos']}
          filas={[
            ['Supabase', 'Base de datos, autenticación de cuentas y almacenamiento de la información de las tiendas.'],
            ['Vercel', 'Alojamiento (hosting) y entrega de la plataforma web.'],
            [
              'Pasarelas de pago (como Wompi, PSE o Nequi, según el plan)',
              'Procesar pagos en línea de planes y de compras en tiendas con venta automática. Cada pasarela trata los datos de pago bajo sus propias políticas.',
            ],
            [
              'WhatsApp (Meta)',
              'Cuando una tienda recibe pedidos por WhatsApp, la conversación ocurre en esa plataforma y se rige por sus condiciones.',
            ],
          ]}
        />
        <p>
          Estos proveedores pueden cambiar con el tiempo si el servicio lo requiere; en ese caso actualizaremos esta
          política. Solo compartimos con cada proveedor los datos necesarios para su función.
        </p>
      </>
    ),
  },
  {
    id: 'transferencias',
    titulo: 'Servidores fuera de Colombia',
    contenido: (
      <>
        <p>
          Los proveedores de nube que usamos (como Supabase y Vercel) pueden almacenar o procesar información en
          servidores ubicados <strong>fuera de Colombia</strong>. Esto significa que tus datos pueden transmitirse a
          esos encargados en otros países únicamente para operar la plataforma.
        </p>
        <p>
          Procuramos trabajar con proveedores reconocidos que aplican medidas de seguridad y confidencialidad, y
          limitamos esa transmisión a lo necesario para prestar el servicio. Al registrarte y usar Zeply autorizas
          este tratamiento en los términos de esta política.
        </p>
      </>
    ),
  },
  {
    id: 'derechos',
    titulo: 'Tus derechos como titular',
    contenido: (
      <>
        <p>Conforme a la Ley 1581 de 2012, como titular de tus datos personales tienes derecho a:</p>
        <ul>
          <li>
            <strong>Conocer</strong> qué datos tuyos tratamos y cómo los usamos.
          </li>
          <li>
            <strong>Actualizar y rectificar</strong> tus datos cuando estén incompletos, inexactos o desactualizados.
          </li>
          <li>
            <strong>Suprimir</strong> tus datos cuando ya no sean necesarios para las finalidades informadas o cuando
            el tratamiento no respete la ley, salvo que exista una obligación legal de conservarlos.
          </li>
          <li>
            <strong>Revocar</strong> la autorización que nos diste, cuando no exista un deber legal o contractual que
            obligue a mantener el tratamiento.
          </li>
          <li>Solicitar prueba de la autorización otorgada, cuando aplique.</li>
          <li>
            Presentar quejas ante la <strong>Superintendencia de Industria y Comercio (SIC)</strong> por infracciones
            a la ley de protección de datos.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'ejercer-derechos',
    titulo: 'Cómo ejercer tus derechos',
    contenido: (
      <>
        <p>
          Escríbenos a <CorreoLegal /> indicando tu nombre, el correo de tu cuenta, el derecho que quieres ejercer y
          una descripción clara de tu solicitud. Podemos pedirte información adicional razonable para verificar tu
          identidad antes de entregar o suprimir datos; <strong>nunca te pediremos tu contraseña</strong>.
        </p>
        <ul>
          <li>
            <strong>Consultas</strong> (conocer tus datos): las atendemos en un plazo máximo de{' '}
            <strong>diez (10) días hábiles</strong> desde su recibo, conforme a la ley; si no es posible, te
            informaremos el motivo y la nueva fecha, que no superará cinco (5) días hábiles adicionales.
          </li>
          <li>
            <strong>Reclamos</strong> (corrección, actualización o supresión): los atendemos en un plazo máximo de{' '}
            <strong>quince (15) días hábiles</strong>; si no es posible, te informaremos el motivo y la nueva fecha,
            que no superará ocho (8) días hábiles adicionales.
          </li>
        </ul>
        <p>
          Si tu solicitud es sobre datos de una compra que hiciste en una tienda, recuerda que la responsable es esa
          tienda; podemos redirigirte a ella o apoyarte a canalizar la solicitud.
        </p>
      </>
    ),
  },
  {
    id: 'conservacion',
    titulo: 'Cuánto tiempo conservamos los datos',
    contenido: (
      <>
        <p>
          Conservamos tus datos mientras tu cuenta o tu tienda estén activas y sean necesarios para las finalidades
          de esta política. Después, los conservamos solo durante el tiempo que exijan obligaciones legales,
          contables o de seguridad, o para atender reclamaciones.
        </p>
        <p>
          Cumplidos esos plazos, los datos se suprimen o se anonimizan. Es posible que copias residuales permanezcan
          por un tiempo breve en respaldos de seguridad antes de su eliminación definitiva.
        </p>
      </>
    ),
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad de la información',
    contenido: (
      <>
        <p>
          Aplicamos medidas razonables de seguridad administrativas y técnicas para proteger los datos: acceso
          restringido a la información, conexiones cifradas (HTTPS) y proveedores de nube reconocidos para la base de
          datos y el alojamiento.
        </p>
        <p>
          Ningún sistema en línea es completamente infalible, así que no podemos garantizar seguridad absoluta. Tu
          parte es clave: usa una contraseña única y segura, no la compartas y avísanos si sospechas un acceso no
          autorizado a tu cuenta.
        </p>
      </>
    ),
  },
  {
    id: 'menores',
    titulo: 'Menores de edad',
    contenido: (
      <>
        <p>
          Zeply está dirigido a negocios y a personas con capacidad legal para contratar; no está dirigido a menores
          de edad y no recogemos intencionalmente datos de menores para crear cuentas.
        </p>
        <p>
          Si excepcionalmente se tratan datos de un menor, se hará respetando su interés prevalente y con la
          autorización de su representante legal, conforme a la Ley 1581 de 2012. Si detectas que un menor nos
          entregó datos sin esa autorización, escríbenos a <CorreoLegal /> para revisarlo.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    titulo: 'Cookies',
    contenido: (
      <p>
        Zeply usa cookies y tecnologías similares para mantener tu sesión, recordar preferencias y, cuando aplique,
        medir el uso del sitio. El detalle está en la{' '}
        <a href={RUTAS_LEGALES.cookies}>política de cookies</a>, donde también explicamos cómo desactivarlas desde tu
        navegador.
      </p>
    ),
  },
  {
    id: 'cambios-contacto',
    titulo: 'Cambios a esta política y contacto',
    contenido: (
      <>
        <p>
          Podemos actualizar esta política cuando cambie el servicio, nuestros proveedores o la ley. La versión
          vigente será la publicada en esta página, con su fecha de actualización; si el cambio es importante, lo
          informaremos además por la plataforma o por los medios de contacto registrados.
        </p>
        <p>
          Para cualquier pregunta sobre privacidad o sobre tus datos, escríbenos a <CorreoLegal />. También puedes
          consultar los <a href={RUTAS_LEGALES.terminos}>términos y condiciones</a> del servicio.
        </p>
      </>
    ),
  },
];

export default function Privacidad() {
  return (
    <LegalPage
      pagina="privacidad"
      titulo="Política de privacidad"
      resumen="Cómo Zeply trata tus datos personales según la Ley 1581 de 2012 de Colombia: qué recogemos, para qué, con qué proveedores y cómo ejercer tus derechos."
      secciones={secciones}
    />
  );
}
