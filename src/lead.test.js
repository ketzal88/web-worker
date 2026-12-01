// Tests de POST /api/lead con el campo `recurso` (lead magnets). GHL se simula con un fetch falso.
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.js';
import { RECURSOS, recursoNombre } from './lead-utils.js';

const ORIGIN = 'https://worker.ar';

function post(body, origin = ORIGIN) {
  return new Request('https://worker.ar/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin },
    body: JSON.stringify(body),
  });
}

// Simula GHL. `dup` es el id del contacto existente (o null). Devuelve las llamadas hechas.
function mockGhl({ dup = null } = {}) {
  const calls = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (url, init = {}) => {
    const u = new URL(url);
    const body = init.body ? JSON.parse(init.body) : null;
    calls.push({ method: init.method || 'GET', path: u.pathname, search: u.search, body });
    const res = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
    if (u.pathname === '/contacts/search/duplicate') return dup ? res({ contact: { id: dup } }) : res({}, 404);
    if (u.pathname === '/contacts/' && init.method === 'POST') return res({ contact: { id: 'nuevo1' } });
    return res({ ok: true });
  };
  return { calls, restore: () => { globalThis.fetch = real; } };
}

const env = { GHL_TOKEN: 'x' };
const valid = { recurso: 'auditoria-meta-ads', nombre: 'Prueba Test', email: 'Prueba@Example.com', web: 'ejemplo.com.ar' };

test('RECURSOS tiene los 3 slugs y recursoNombre ignora claves heredadas', () => {
  assert.deepEqual(Object.keys(RECURSOS).sort(), ['auditoria-meta-ads', 'checklist-flujos-email', 'plan-fecha-comercial']);
  assert.equal(recursoNombre('constructor'), '');
  assert.equal(recursoNombre('__proto__'), '');
  assert.equal(recursoNombre('otro'), '');
  assert.equal(recursoNombre(undefined), '');
});

test('recurso valido, contacto nuevo: tags web-recurso + recurso-<slug> y nota "Descargó"', async () => {
  const m = mockGhl();
  try {
    const r = await worker.fetch(post(valid), env);
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { ok: true });
    const tags = m.calls.find((c) => c.path.endsWith('/tags'));
    assert.deepEqual(tags.body.tags, ['web-recurso', 'recurso-auditoria-meta-ads']);
    const note = m.calls.find((c) => c.path.endsWith('/notes'));
    assert.match(note.body.body, /^Descargó Planilla de auditoría de Meta Ads/);
    const create = m.calls.find((c) => c.path === '/contacts/' && c.method === 'POST');
    assert.equal(create.body.email, 'prueba@example.com');
    assert.equal(create.body.phone, undefined);
    const all = JSON.stringify(m.calls);
    for (const t of ['web-mail', 'web-whatsapp', 'web-diagnostico']) assert.ok(!all.includes(t), 'no debe incluir ' + t);
  } finally { m.restore(); }
});

test('recurso valido, contacto existente: solo nota, sin tags ni update', async () => {
  const m = mockGhl({ dup: 'abc123' });
  try {
    const r = await worker.fetch(post({ ...valid, recurso: 'plan-fecha-comercial' }), env);
    assert.equal(r.status, 200);
    assert.ok(!m.calls.some((c) => c.path.endsWith('/tags')));
    assert.ok(!m.calls.some((c) => c.method === 'PUT' || (c.path === '/contacts/' && c.method === 'POST')));
    const note = m.calls.find((c) => c.path === '/contacts/abc123/notes');
    assert.match(note.body.body, /^Descargó Plantilla de plan para fechas comerciales/);
  } finally { m.restore(); }
});

test('recurso invalido, sin nombre o con mail malo: 400 sin tocar GHL', async () => {
  const m = mockGhl();
  try {
    for (const [body, error] of [
      [{ ...valid, recurso: 'constructor' }, 'recurso'],
      [{ ...valid, recurso: 'otro' }, 'recurso'],
      [{ ...valid, nombre: '  ' }, 'nombre'],
      [{ ...valid, email: 'no-es-mail' }, 'mail'],
    ]) {
      const r = await worker.fetch(post(body), env);
      assert.equal(r.status, 400);
      assert.equal((await r.json()).error, error);
    }
    assert.equal(m.calls.length, 0);
  } finally { m.restore(); }
});

test('mantiene Origin check y honeypot', async () => {
  const m = mockGhl();
  try {
    assert.equal((await worker.fetch(post(valid, 'https://evil.example'), env)).status, 403);
    const r = await worker.fetch(post({ ...valid, hp: 'bot' }), env);
    assert.deepEqual(await r.json(), { ok: true });
    assert.equal(m.calls.length, 0);
  } finally { m.restore(); }
});

test('el flujo de diagnostico sigue igual (mail)', async () => {
  const m = mockGhl();
  try {
    const r = await worker.fetch(post({ web: 'ejemplo.com.ar', inv: 'USD 2.000 a 5.000', via: 'mail', email: 'a@example.com', lang: 'es' }), env);
    assert.equal(r.status, 200);
    const tags = m.calls.find((c) => c.path.endsWith('/tags'));
    assert.deepEqual(tags.body.tags, ['web-diagnostico', 'web-mail']);
  } finally { m.restore(); }
});
