import React from 'react';
import LegalPage, { Aviso, CorreoLegal, TablaLegal } from './LegalPage';
import { RUTAS_LEGALES, textoResponsable, textoUbicacion } from '../../lib/legalConfig';

const secciones = [
  {
    id: 'aceptacion',
    titulo: 'Aceptación y quién presta el servicio',
    contenido: (
      <>
        <p>
          Estos términos regulan el uso de <strong>Zeply</strong>, una plataforma en línea para crear y administrar
          tiendas virtuales. Al registrarte, crear una tienda o usar la plataforma, aceptas estos términos y la{' '}
          <a href={RUTAS_LEGALES.privacidad}>política de privacidad</a>. Si no estás de acuerdo, no uses el servicio.
        </p>
        <p>
          El servicio lo presta {textoResponsable()}, desde {textoUbicacion()}. En estos términos, «Zeply» o
          «nosotros» se refiere a ese responsable; «usuario» o «tienda» se refiere a la persona o negocio que crea
          una tienda en la plataforma; y «comprador» es el cliente final de cada tienda.
        </p>
        <Aviso tono="menta">
          <strong>En resumen:</strong> Zeply te da la tecnología para tener tu tienda en línea. Los productos que
          vendes, sus precios, envíos y garantías son responsabilidad de tu tienda, no de Zeply.
        </Aviso>
      </>
    ),
  },
  {
    id: 'que-es-zeply',
    titulo: 'Qué es Zeply (y qué no es)',
    contenido: (
      <>
        <p>
          Zeply es un servicio de software por suscripción (SaaS) <strong>multitenant</strong>: cada usuario crea su
          propia tienda dentro de la plataforma, con su catálogo, su enlace y su configuración. Según el plan
          contratado, la tienda puede recibir pedidos por WhatsApp y, en el plan que lo incluye, vender de forma
          automática con pago en línea.
        </p>
        <p>
          Zeply <strong>no es el vendedor</strong> de los productos o servicios que cada tienda ofrece, no es dueño de
          ese inventario y no hace parte del contrato de compraventa entre la tienda y sus compradores. Zeply tampoco
          es una entidad financiera ni una pasarela de pagos: los pagos en línea los procesan terceros autorizados,
          como se explica más abajo.
        </p>
      </>
    ),
  },
  {
    id: 'cuenta',
    titulo: 'Tu cuenta y su seguridad',
    contenido: (
      <>
        <ul>
          <li>
            Para crear una tienda debes registrarte con datos veraces y mantenerlos actualizados, incluido un medio
            de contacto válido. Eres responsable de la información que registras.
          </li>
          <li>
            Debes tener capacidad legal para contratar. Si registras una tienda a nombre de un negocio, declaras que
            tienes autorización para hacerlo.
          </li>
          <li>
            Tu contraseña es personal e intransferible. Eres responsable de las actividades que se realicen desde tu
            cuenta; si sospechas un acceso no autorizado, cámbiala y avísanos de inmediato por{' '}
            <CorreoLegal />.
          </li>
          <li>
            Zeply nunca te pedirá tu contraseña por WhatsApp, correo o llamada. Desconfía de quien lo haga en
            nuestro nombre.
          </li>
          <li>
            Cada tienda es independiente: el acceso a una tienda no da acceso a las demás, y debes respetar esa
            separación.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'prueba-gratis',
    titulo: 'Prueba gratuita de 7 días',
    contenido: (
      <>
        <p>
          Las tiendas nuevas pueden probar Zeply durante <strong>7 días gratis, sin tarjeta</strong>. Como no pedimos
          tarjeta para la prueba, <strong>al terminar no se hace ningún cobro automático</strong>: simplemente
          decides si contratas un plan para seguir vendiendo.
        </p>
        <p>
          Al finalizar la prueba sin contratar un plan, el acceso a las funciones de la tienda puede limitarse o
          suspenderse hasta que actives un plan. La prueba es una oportunidad para conocer la plataforma; Zeply puede
          ajustar sus condiciones o su duración para registros futuros, sin afectar las pruebas ya iniciadas.
        </p>
      </>
    ),
  },
  {
    id: 'planes-precios',
    titulo: 'Planes y precios',
    contenido: (
      <>
        <p>
          Zeply ofrece planes mensuales en <strong>pesos colombianos (COP)</strong>. Los precios vigentes al momento
          de publicar estos términos son:
        </p>
        <TablaLegal
          encabezados={['Plan', 'Precio mensual (COP)', 'Para quién es']}
          filas={[
            ['Básico', '$21.900', 'Negocios que empiezan: conecta tu dominio propio o usa subdominio Zeply, pedidos por WhatsApp, sin pasarela de pago.'],
            ['Starter', '$49.900', 'Marcas en crecimiento: más productos, dominio propio y pasarela de pago en línea.'],
            ['Pro VIP', '$89.900', 'Tiendas que venden en automático: productos ilimitados y pasarela de pago en línea.'],
          ]}
        />
        <p>
          Las características y límites exactos de cada plan (número de productos, banners, dominio propio, pasarelas,
          soporte, entre otros) son los publicados en la página de planes al momento de contratar. Antes de confirmar
          un pago verás el valor total a pagar por el periodo elegido.
        </p>
        <p>
          Los precios pueden cambiar para periodos futuros. Un cambio de precio <strong>no afecta el periodo que ya
          pagaste</strong>; aplicaría desde la siguiente renovación, y te lo informaremos por los medios de contacto
          registrados o dentro de la plataforma.
        </p>
      </>
    ),
  },
  {
    id: 'pagos-renovacion',
    titulo: 'Pagos, renovación y cancelación',
    contenido: (
      <>
        <ul>
          <li>
            <strong>Pago anticipado:</strong> el plan se paga por adelantado por el periodo contratado (por ejemplo,
            un mes o el periodo promocional que hayas elegido). El acceso a las funciones del plan se mantiene
            durante ese periodo.
          </li>
          <li>
            <strong>Renovación:</strong> para seguir usando las funciones de tu plan debes renovarlo antes de su
            vencimiento. Si el plan vence sin renovación, la tienda puede quedar limitada o suspendida hasta que la
            reactives; eso no borra de inmediato tu información, pero no garantizamos conservarla indefinidamente
            sin un plan activo.
          </li>
          <li>
            <strong>Cancelación:</strong> puedes cancelar tu plan en cualquier momento. La cancelación evita
            renovaciones futuras y conservas el acceso hasta el final del periodo ya pagado. Salvo que la ley
            disponga otra cosa, no hay reembolso proporcional por el tiempo no usado de un periodo ya iniciado.
          </li>
          <li>
            <strong>Errores de cobro:</strong> si detectas un cobro duplicado o un error atribuible a Zeply,
            escríbenos por <CorreoLegal /> y lo revisaremos; si el error se confirma, haremos la corrección o el
            reembolso correspondiente.
          </li>
          <li>
            <strong>Promociones:</strong> los descuentos o periodos promocionales aplican solo en las condiciones
            publicadas para cada oferta y no se acumulan entre sí, salvo que se indique lo contrario.
          </li>
        </ul>
        <p>
          Nada de lo anterior limita los derechos irrenunciables que te reconozca la ley colombiana de protección al
          consumidor.
        </p>
      </>
    ),
  },
  {
    id: 'comision-pasarelas',
    titulo: '0% de comisión Zeply y pasarelas de pago',
    contenido: (
      <>
        <p>
          <strong>Zeply cobra 0% de comisión por tus ventas.</strong> Lo que vendas en tu tienda es tuyo; Zeply solo
          cobra el valor de tu plan.
        </p>
        <p>
          Cuando tu plan incluye venta automática con pago en línea (plan Pro VIP, con opciones como{' '}
          <strong>Wompi, PSE y Nequi</strong> según disponibilidad), el pago lo procesa la pasarela correspondiente,
          que es un tercero independiente. Ten en cuenta:
        </p>
        <ul>
          <li>
            La pasarela o el banco <strong>puede cobrar su propia tarifa</strong> por procesar el pago. Esa tarifa no
            la cobra Zeply ni hace parte del 0% de comisión.
          </li>
          <li>
            La activación de una pasarela puede requerir registro, validación de identidad y aprobación por parte de
            esa entidad, según sus propias reglas. Zeply no garantiza que una pasarela apruebe una cuenta.
          </li>
          <li>
            Los tiempos de abono del dinero, las retenciones, las devoluciones (contracargos) y las disputas de pago
            se rigen por las condiciones de la pasarela y son responsabilidad de la tienda frente a sus compradores.
          </li>
          <li>
            Zeply no almacena los datos completos de tarjetas de tus compradores; esos datos los trata directamente
            la pasarela de pago.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'responsabilidad-tienda',
    titulo: 'Responsabilidad de cada tienda',
    contenido: (
      <>
        <p>Cada tienda es la única responsable de su negocio. En particular, la tienda responde por:</p>
        <ul>
          <li>La legalidad, calidad, seguridad y disponibilidad de los productos o servicios que ofrece.</li>
          <li>La veracidad de precios, descripciones, fotos, existencias, promociones y condiciones publicadas.</li>
          <li>La atención a sus compradores antes, durante y después de la venta.</li>
          <li>Los envíos, tiempos de entrega, costos de transporte y el estado en que llega cada pedido.</li>
          <li>Las garantías, cambios, devoluciones y el derecho de retracto cuando aplique según la ley.</li>
          <li>La facturación, los impuestos y las obligaciones comerciales y tributarias de su actividad.</li>
          <li>
            Publicar sus propias políticas comerciales (envíos, cambios, garantías) y tratar los datos personales de
            sus compradores conforme a la ley, como se explica en la{' '}
            <a href={RUTAS_LEGALES.privacidad}>política de privacidad</a>.
          </li>
        </ul>
        <p>
          Si un comprador reclama por una compra, la reclamación corresponde a la tienda que vendió. Zeply puede
          facilitar el contacto entre las partes cuando esté a su alcance, pero no asume la obligación de responder
          por el producto, el envío o la garantía.
        </p>
      </>
    ),
  },
  {
    id: 'whatsapp-automatica',
    titulo: 'Venta por WhatsApp y venta automática',
    contenido: (
      <>
        <p>
          Según tu plan, tu tienda puede recibir pedidos <strong>por WhatsApp</strong> (el comprador arma su pedido y
          lo envía a tu número) y, en el plan Pro VIP, vender de forma <strong>automática</strong> con checkout y
          pago en línea. Las funciones disponibles son las del plan contratado; una función de un plan superior no
          está incluida en los planes menores.
        </p>
        <p>
          WhatsApp es un servicio de un tercero (Meta) con sus propias condiciones. Eres responsable de usar tu
          número conforme a esas reglas, de responder a tus compradores y de no enviar mensajes masivos no
          solicitados. Zeply no controla la disponibilidad de WhatsApp ni las decisiones que esa plataforma tome
          sobre tu número.
        </p>
      </>
    ),
  },
  {
    id: 'uso-aceptable',
    titulo: 'Uso aceptable',
    contenido: (
      <>
        <p>Al usar Zeply te comprometes a no:</p>
        <ul>
          <li>Vender productos o servicios ilegales, prohibidos o que requieran permisos que no tengas.</li>
          <li>Cometer fraude, engañar compradores o publicar información falsa o engañosa.</li>
          <li>Suplantar a otra persona, marca o negocio, o infringir derechos de propiedad intelectual.</li>
          <li>Enviar spam o mensajes masivos no solicitados a compradores o a terceros.</li>
          <li>
            Intentar acceder a cuentas o tiendas ajenas, vulnerar la seguridad de la plataforma, introducir código
            malicioso o interferir con el funcionamiento del servicio.
          </li>
          <li>Usar la plataforma para actividades que violen la ley colombiana o los derechos de terceros.</li>
        </ul>
        <p>
          Si detectamos un uso contrario a estos términos, podemos suspender o cerrar la tienda o la cuenta, como se
          explica en la sección de suspensión, sin perjuicio de las acciones legales que correspondan.
        </p>
      </>
    ),
  },
  {
    id: 'propiedad-intelectual',
    titulo: 'Propiedad intelectual y tu contenido',
    contenido: (
      <>
        <p>
          El software, la marca Zeply, su logo, el diseño de la plataforma y su documentación pertenecen a Zeply o a
          sus licenciantes. Estos términos no te transfieren ningún derecho sobre ellos, más allá de usar la
          plataforma según tu plan.
        </p>
        <p>
          El contenido que subes a tu tienda (nombre, logo, fotos, descripciones y demás material) sigue siendo tuyo
          o de quien te lo haya autorizado. Al subirlo, nos autorizas a almacenarlo y mostrarlo únicamente para
          operar y presentar tu tienda dentro de la plataforma. Declaras que tienes derecho a usar ese contenido y
          respondes por cualquier reclamo de terceros sobre él.
        </p>
        <p>
          Si consideras que un contenido publicado en una tienda de Zeply infringe tus derechos, repórtalo por{' '}
          <CorreoLegal /> indicando el enlace y la explicación del caso, y lo revisaremos.
        </p>
      </>
    ),
  },
  {
    id: 'disponibilidad',
    titulo: 'Disponibilidad del servicio',
    contenido: (
      <>
        <p>
          Trabajamos para que Zeply esté disponible y funcione bien, pero es un servicio en línea que depende de
          proveedores de nube, redes y terceros (como pasarelas de pago o WhatsApp). Por eso{' '}
          <strong>no garantizamos disponibilidad ininterrumpida ni ausencia total de errores</strong>.
        </p>
        <p>
          Podemos realizar mantenimientos y mejoras que impliquen interrupciones temporales; procuraremos que sean
          breves y, cuando sea posible, avisarlas. También podemos modificar, agregar o retirar funciones de la
          plataforma; si un cambio afecta de forma importante una función central de tu plan vigente, lo informaremos
          por los medios disponibles.
        </p>
        <p>
          Te recomendamos conservar copia propia de la información importante de tu negocio (catálogo, fotos y
          registros de ventas). Zeply aplica medidas razonables de respaldo, pero no sustituye tus propios registros.
        </p>
      </>
    ),
  },
  {
    id: 'suspension',
    titulo: 'Suspensión y terminación',
    contenido: (
      <>
        <p>
          Podemos suspender o terminar tu cuenta o tu tienda si incumples estos términos, si tu actividad genera un
          riesgo de fraude o de daño a terceros o a la plataforma, si un pago es rechazado o reversado de forma
          indebida, o si una autoridad competente lo ordena. Cuando sea razonablemente posible, te avisaremos el
          motivo y, si el incumplimiento puede corregirse, te daremos oportunidad de hacerlo.
        </p>
        <p>
          Tú puedes dejar de usar Zeply y cancelar tu plan en cualquier momento, según la sección de pagos y
          cancelación. Al terminar la relación, cesa tu derecho a usar la plataforma; las obligaciones ya causadas
          (por ejemplo, valores pendientes o responsabilidades frente a tus compradores) subsisten.
        </p>
      </>
    ),
  },
  {
    id: 'limitacion-responsabilidad',
    titulo: 'Limitación de responsabilidad',
    contenido: (
      <>
        <p>
          En la máxima medida permitida por la ley colombiana, Zeply no responde por: las ventas, productos, envíos
          o garantías de cada tienda; las decisiones o fallas de terceros como pasarelas de pago, bancos o WhatsApp;
          ni por daños indirectos o lucro cesante derivados del uso o la imposibilidad de uso de la plataforma.
        </p>
        <p>
          Cuando la ley lo permita, la responsabilidad total de Zeply frente a un usuario por reclamaciones
          relacionadas con el servicio no superará el valor que ese usuario haya pagado a Zeply por su plan en los{' '}
          <strong>12 meses anteriores</strong> al hecho que origina la reclamación. Esta limitación no aplica en
          casos de dolo o culpa grave, ni limita derechos irrenunciables del consumidor.
        </p>
      </>
    ),
  },
  {
    id: 'cambios-terminos',
    titulo: 'Cambios a estos términos',
    contenido: (
      <>
        <p>
          Podemos actualizar estos términos para reflejar cambios del servicio, de los planes o de la ley. La versión
          vigente será la publicada en esta página, con su fecha de actualización. Si el cambio es importante, lo
          informaremos además por la plataforma o por los medios de contacto registrados.
        </p>
        <p>
          Si no estás de acuerdo con un cambio, puedes cancelar tu plan; seguir usando Zeply después de publicado el
          cambio significa que lo aceptas para el uso futuro.
        </p>
      </>
    ),
  },
  {
    id: 'ley-aplicable',
    titulo: 'Ley aplicable y contacto',
    contenido: (
      <>
        <p>
          Estos términos se rigen por las <strong>leyes de la República de Colombia</strong>. Antes de acudir a una
          autoridad, te invitamos a intentar resolver cualquier diferencia directamente con nosotros escribiendo a{' '}
          <CorreoLegal />. Si no se logra un acuerdo, conocerán del asunto los jueces competentes en Colombia.
        </p>
        <p>
          Para temas de datos personales, consulta la <a href={RUTAS_LEGALES.privacidad}>política de privacidad</a>;
          para el uso de cookies, la <a href={RUTAS_LEGALES.cookies}>política de cookies</a>.
        </p>
      </>
    ),
  },
];

export default function Terminos() {
  return (
    <LegalPage
      pagina="terminos"
      titulo="Términos y condiciones"
      resumen="Las reglas de uso de Zeply: planes, prueba gratuita, pagos, 0% de comisión y la responsabilidad de cada tienda frente a sus compradores. En español claro, sin letra pequeña escondida."
      secciones={secciones}
    />
  );
}
