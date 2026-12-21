import crypto from 'node:crypto';
import {
  PROVIDERS, decryptJson, getGateway, getTenantBySlug, isMissingSchema,
  planHasGateway, platformGatewayEnabled, serverReady, sha256Hex,
  siteOrigin, supabaseRest,
} from './_shared.js';

// Crea el cobro en servidor: el total se recalcula aquí desde los ítems,
// nunca se confía en el total que mande el navegador.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Método no permitido.' });
  if (!serverReady()) return res.status(503).json({ message: 'Pagos en línea no disponibles por ahora.' });
  const { slug, provider, items, customer, shippingCop, discountCop } = req.body || {};
  if (!PROVIDERS.includes(provider)) return res.status(400).json({ message: 'Pasarela no soportada.' });
  if (!(await platformGatewayEnabled(provider))) {
    return res.status(403).json({ message: 'Esta pasarela está deshabilitada por Zeply por ahora. Pide por WhatsApp.' });
  }

  const tenant = await getTenantBySlug(slug);
  if (!tenant) return res.status(404).json({ message: 'Tienda no encontrada.' });
  if (!planHasGateway(tenant.plan)) {
    return res.status(403).json({ message: 'Esta tienda recibe pedidos por WhatsApp.' });
  }

  const cleanItems = (Array.isArray(items) ? items : [])
    .map((i) => ({
      name: String(i?.name || 'Producto').slice(0, 120),
      quantity: Math.max(1, Math.min(999, parseInt(i?.quantity, 10) || 1)),
      unitPrice: Math.round(Number(i?.unitPrice) || 0),
    }))
    .filter((i) => i.unitPrice > 0);
  if (!cleanItems.length) return res.status(400).json({ message: 'Tu carrito está vacío.' });

  const subtotal = cleanItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const shipping = Math.max(0, Math.round(Number(shippingCop) || 0));
  const discount = Math.min(subtotal, Math.max(0, Math.round(Number(discountCop) || 0)));
  const amountCop = subtotal + shipping - discount;
  if (amountCop < 1000) return res.status(400).json({ message: 'El monto mínimo para pagar en línea es $1.000 COP.' });

  // Producción manda; si solo hay pruebas, cobro de prueba rotulado.
  let gateway = await getGateway(tenant.id, provider, 'production');
  if (!gateway || gateway.status !== 'CONNECTED') {
    gateway = await getGateway(tenant.id, provider, 'sandbox');
  }
  if (!gateway || gateway.status !== 'CONNECTED') {
    return res.status(409).json({ message: 'Esta pasarela no está activa en la tienda. Pide por WhatsApp.' });
  }
  const environment = gateway.environment;
  let credentials;
  try { credentials = decryptJson(gateway.credentials_encrypted); }
  catch { return res.status(500).json({ message: 'No se pudo leer la configuración de la pasarela. Avísale a la tienda.' }); }

  const reference = `ZPLY-${tenant.slug.slice(0, 20)}-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`.toUpperCase();
  const origin = siteOrigin(req);
  const returnUrl = `${origin}/tienda/${tenant.slug}?pago=${encodeURIComponent(reference)}`;

  const insert = await supabaseRest('gateway_payments', {
    method: 'POST',
    body: [{
      tenant_id: tenant.id,
      provider,
      environment,
      reference,
      amount_cop: amountCop,
      currency: 'COP',
      status: 'PENDING',
      customer: {
        name: String(customer?.name || '').slice(0, 120),
        phone: String(customer?.phone || '').slice(0, 30),
        email: String(customer?.email || '').slice(0, 160),
        city: String(customer?.city || '').slice(0, 80),
        address: String(customer?.address || '').slice(0, 200),
      },
      items: cleanItems,
    }],
    prefer: 'return=minimal',
  });
  if (!insert.ok) {
    return res.status(503).json({
      missingSchema: isMissingSchema(insert),
      message: 'No se pudo iniciar el pago. Pide por WhatsApp mientras tanto.',
    });
  }

  if (provider === 'wompi') {
    const amountInCents = amountCop * 100;
    const integrity = sha256Hex(`${reference}${amountInCents}COP${credentials.integritySecret}`);
    const params = new URLSearchParams({
      'public-key': credentials.publicKey,
      currency: 'COP',
      'amount-in-cents': String(amountInCents),
      reference,
      'signature:integrity': integrity,
      'redirect-url': returnUrl,
    });
    return res.status(200).json({
      ok: true, provider, environment, reference, amountCop,
      redirectUrl: `https://checkout.wompi.co/p/?${params.toString()}`,
    });
  }

  if (provider === 'bold') {
    const integrity = sha256Hex(`${reference}${amountCop}COP${credentials.secretKey}`);
    return res.status(200).json({
      ok: true, provider, environment, reference, amountCop,
      bold: {
        apiKey: credentials.identityKey,
        amount: amountCop,
        currency: 'COP',
        orderId: reference,
        integritySignature: integrity,
        redirectionUrl: returnUrl,
        description: `Pedido ${reference} en ${tenant.name}`,
      },
    });
  }

  // Mercado Pago Checkout Pro: preferencia creada en servidor.
  const preference = {
    items: [
      ...cleanItems.map((i) => ({
        title: i.name, quantity: i.quantity, unit_price: i.unitPrice, currency_id: 'COP',
      })),
      ...(shipping > 0 ? [{ title: 'Envío', quantity: 1, unit_price: shipping, currency_id: 'COP' }] : []),
      ...(discount > 0 ? [{ title: 'Descuento', quantity: 1, unit_price: -discount, currency_id: 'COP' }] : []),
    ],
    external_reference: reference,
    back_urls: { success: returnUrl, failure: returnUrl, pending: returnUrl },
    auto_return: 'approved',
    notification_url: `${origin}/api/gateways/webhook/mercadopago?tenant=${tenant.id}&env=${environment}`,
    statement_descriptor: tenant.name.slice(0, 22),
  };
  const mpRes = await fetch('https://api.mercadopago.com/checkout/preferences', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${credentials.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(preference),
  }).catch(() => null);
  const mpData = mpRes ? await mpRes.json().catch(() => null) : null;
  const redirectUrl = environment === 'sandbox'
    ? mpData?.sandbox_init_point || mpData?.init_point
    : mpData?.init_point;
  if (!mpRes?.ok || !redirectUrl) {
    await supabaseRest(`gateway_payments?reference=eq.${reference}`, {
      method: 'PATCH', body: { status: 'ERROR', updated_at: new Date().toISOString() }, prefer: 'return=minimal',
    }).catch(() => null);
    return res.status(502).json({ message: 'Mercado Pago no aceptó el cobro. Revisa las credenciales de la tienda o pide por WhatsApp.' });
  }
  return res.status(200).json({ ok: true, provider, environment, reference, amountCop, redirectUrl });
}
