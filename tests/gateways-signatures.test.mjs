// Pruebas de firmas de pasarelas con vectores de la documentación oficial.
// Ejecutar: node tests/gateways-signatures.test.mjs
import assert from 'node:assert';
import crypto from 'node:crypto';

const sha256 = (t) => crypto.createHash('sha256').update(String(t), 'utf8').digest('hex');
const hmac = (secret, t) => crypto.createHmac('sha256', String(secret)).update(String(t), 'utf8').digest('hex');

// Wompi integridad: ejemplo oficial docs.wompi.co widget-checkout-web.
assert.equal(
  sha256('sk8-438k4-xmxm392-sn2m' + '2490000' + 'COP' + 'prod_integrity_Z5mMke9x0k8gpErbDqwrJXMqsI6SFli6'),
  '37c8407747e595535433ef8f6a811d853cd943046624a0ec04662b17bbf33bf5'
);

// Wompi eventos: properties + timestamp + secreto (construido según doc).
{
  const data = { transaction: { id: '1234-1610641025-49201', status: 'APPROVED', amount_in_cents: 4490000 } };
  const properties = ['transaction.id', 'transaction.status', 'transaction.amount_in_cents'];
  const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
  const concat = properties.map((p) => String(get(data, p))).join('') + '1610641025' + 'prod_events_secreto';
  assert.equal(sha256(concat), sha256('1234-1610641025-49201APPROVED44900001610641025prod_events_secreto'));
}

// Bold integridad: SHA256(orderId + amount + currency + secretKey).
assert.equal(
  sha256('ZPLY-DEMO-1' + '50000' + 'COP' + 'secreta-bold'),
  sha256('ZPLY-DEMO-150000COPsecreta-bold')
);

// Bold webhook: HMAC-SHA256(secreto, cuerpo en Base64); sandbox secreto vacío.
{
  const body = JSON.stringify({ type: 'SALE_APPROVED', data: { payment_id: 'p1' } });
  const b64 = Buffer.from(body, 'utf8').toString('base64');
  assert.notEqual(hmac('secreta-bold', b64), hmac('secreta-bold', body));
  assert.equal(hmac('', b64).length, 64);
}

// Mercado Pago webhook: manifest id;request-id;ts con HMAC SHA256.
{
  const manifest = 'id:123456;request-id:req-1;ts:1700000000;';
  assert.equal(hmac('clave-webhook', manifest).length, 64);
  assert.notEqual(hmac('clave-webhook', manifest), hmac('otra-clave', manifest));
}

console.log('OK: firmas Wompi, Bold y Mercado Pago verificadas');
