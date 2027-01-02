// Lint del blog y del JSON-LD del sitio. Node puro, sin dependencias.
//   npm run lint
// Sale con codigo 1 si hay errores. Los articulos con `draft: true` se saltean.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {
  ROOT, PUBLIC, LANGS, FORBIDDEN, norm, loadAll, isDraft, frontmatterErrors, walk, jsonLdBlocks, wordCount,
} from './lib.mjs';

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
// Landings de servicio: ES en /agencia-*/ (worker.ar), EN en /*-agency/ (workermkt.com).
const isLanding = (rel) => /^public\/(agencia-[a-z-]+|[a-z-]+-agency)\//.test(rel);
const isEn = (rel) => /^public\/[a-z-]+-agency\//.test(rel);
const FORBIDDEN_EN = ['seamless', 'leverage', 'unlock', 'elevate', 'cutting-edge', 'next level', 'game-changer', 'in today\'s'];

// ---------- articulos ----------

const items = loadAll();
const live = items.filter((it) => !isDraft(it));
const drafts = items.length - live.length;

const slugs = new Map(); // lang:slug -> rel
const seoRows = []; // articulos con seoTitle (title distinto del H1)
for (const it of live) {
  const errs = frontmatterErrors(it);
  for (const e of errs) err(it.rel, e);

  // em dash y frases prohibidas sobre el archivo entero (frontmatter incluido)
  const lines = it.raw.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (line.includes('—')) err(`${it.rel}:${i + 1}`, 'tiene em dash (usa coma, punto o parentesis)');
    const n = norm(line);
    for (const phrase of FORBIDDEN) if (n.includes(phrase)) err(`${it.rel}:${i + 1}`, `frase prohibida "${phrase}"`);
  });

  if (it.fm && it.fm.slug) {
    const key = `${it.lang}:${it.fm.slug}`;
    if (slugs.has(key)) err(it.rel, `slug duplicado (ya lo usa ${slugs.get(key)})`);
    else slugs.set(key, it.rel);
  }

  // avisos (no frenan)
  if (!errs.length) {
    const fm = it.fm;
    if (fm.seoTitle) {
      const t = `${fm.seoTitle} | Worker`;
      const n = [...t].length;
      if (n > 60) err(it.rel, `seoTitle: title de ${n} caracteres (max 60)`);
      seoRows.push(`${it.rel}\n  title (${n}): ${t}\n  desc (${[...String(fm.description)].length}): ${fm.description}`);
    }
    if (fm.tldr.length < 3 || fm.tldr.length > 5) warn(it.rel, `tldr con ${fm.tldr.length} puntos (ideal 3 a 5)`);
    fm.faq.forEach((x, i) => {
      const w = wordCount(String(x.a));
      if (w < 40 || w > 60) warn(it.rel, `faq #${i + 1}: respuesta de ${w} palabras (ideal 40 a 60)`);
    });
    if (fm.translation) {
      const other = LANGS.find((l) => l !== it.lang);
      const pair = live.find((o) => o.lang === other && o.fm && o.fm.slug === fm.translation);
      if (!pair) warn(it.rel, `translation "${fm.translation}" no existe publicada en ${other} (no se emite hreflang)`);
    }
  }
}

// ---------- JSON-LD de todo public/**/*.html ----------

let htmlCount = 0, blocks = 0;
const audit = [];
for (const file of walk(PUBLIC, '.html')) {
  htmlCount++;
  const rel = path.relative(path.dirname(PUBLIC), file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  // JS inline de las paginas del blog: solo compila (no ejecuta) para detectar errores de sintaxis
  if (/^public\/((en\/)?blog|recursos|herramientas)\//.test(rel)) {
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      try { new vm.Script(m[1]); } catch (e) { err(rel, `JS inline con error de sintaxis: ${e.message}`); }
    }
  }
  // Recursos y /herramientas/: el texto visible no puede tener em dash, frases prohibidas ni signos de porcentaje (metricas inventadas)
  if (/^public\/(recursos|herramientas)\//.test(rel)) {
    if (!html.includes('<meta charset="utf-8">')) err(rel, 'falta <meta charset="utf-8">');
    const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
    if (text.includes('—')) err(rel, 'tiene em dash (usa coma, punto o parentesis)');
    if (text.includes('%')) err(rel, 'tiene un signo de porcentaje (no se publican porcentajes sin fuente)');
    const n = norm(text);
    for (const phrase of FORBIDDEN) if (n.includes(phrase)) err(rel, `frase prohibida "${phrase}"`);
  }
  // Landings de servicio y casos: mismo control de texto visible. Los casos pueden tener % (cifras publicadas en la home).
  if (/^public\/(agencia-[a-z-]+|[a-z-]+-agency|casos)\//.test(rel)) {
    if (!html.includes('<meta charset="utf-8">')) err(rel, 'falta <meta charset="utf-8">');
    const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
    if (text.includes('—')) err(rel, 'tiene em dash (usa coma, punto o parentesis)');
    // Las tarjetas de casos citan cifras publicadas en la home; el texto propio de la landing no lleva porcentajes.
    const ownTxt = ((html.match(/<p class="lead">[\s\S]*?<\/p>/) || [''])[0] + (html.match(/<div class="svc-body">[\s\S]*?<\/div>/) || [''])[0]).replace(/<[^>]+>/g, ' ');
    if (isLanding(rel) && ownTxt.includes('%')) err(rel, 'tiene un signo de porcentaje en el texto propio');
    const n = norm(text);
    for (const phrase of FORBIDDEN) if (n.includes(phrase)) err(rel, `frase prohibida "${phrase}"`);
    if (isEn(rel)) for (const w of FORBIDDEN_EN) if (new RegExp(`\\b${w}`).test(n)) err(rel, `frase prohibida "${w}"`);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      try { new vm.Script(m[1]); } catch (e) { err(rel, `JS inline con error de sintaxis: ${e.message}`); }
    }
    audit.push({ rel, html });
  }
  const found = jsonLdBlocks(html);
  for (const [i, raw] of found.entries()) {
    blocks++;
    let data;
    try { data = JSON.parse(raw); } catch (e) { err(rel, `JSON-LD #${i + 1} no parsea: ${e.message}`); continue; }
    const list = Array.isArray(data) ? data : data['@graph'] || [data];
    for (const node of list) {
      if (!node['@type']) err(rel, `JSON-LD #${i + 1} sin @type`);
      if (!data['@context'] && !node['@context']) err(rel, `JSON-LD #${i + 1} sin @context`);
      if (node['@type'] === 'FAQPage' && !(Array.isArray(node.mainEntity) && node.mainEntity.length)) err(rel, 'FAQPage sin mainEntity');
    }
  }
}

// Home: tiene que tener JSON-LD, GTM, canonical y hreflang
for (const [name, canonical] of [['index.html', 'https://worker.ar/'], ['en.html', 'https://workermkt.com/']]) {
  const file = path.join(PUBLIC, name);
  if (!fs.existsSync(file)) { err(`public/${name}`, 'no existe'); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const where = `public/${name}`;
  if (!jsonLdBlocks(html).length) err(where, 'sin JSON-LD');
  if (!html.includes('GTM-MKVW3542')) err(where, 'falta GTM-MKVW3542');
  if (!html.includes(`<link rel="canonical" href="${canonical}">`)) err(where, `falta canonical ${canonical}`);
  for (const hl of ['es', 'en', 'x-default']) if (!new RegExp(`<link rel="alternate" hreflang="${hl}" href="https://(worker\\.ar|workermkt\\.com)/">`).test(html)) err(where, `falta hreflang ${hl}`);
  if (/Pide tu diagn/.test(html)) err(where, 'quedo "Pide tu diagnostico" en el HTML');
}

// ---------- auditoria de landings de servicio y casos ----------

const dec = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (h) => dec(h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));
const len = (s) => [...s].length;
const auditRows = [];
for (const { rel, html } of audit.sort((a, b) => a.rel.localeCompare(b.rel))) {
  const title = dec((html.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]);
  const desc = dec((html.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1]);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => textOf(m[1]).trim());
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [, ''])[1];
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const own = (html.match(/<div class="svc-body">([\s\S]*?)<\/div>/) || [, ''])[1];
  const types = [];
  for (const raw of jsonLdBlocks(html)) { try { const d = JSON.parse(raw); (Array.isArray(d) ? d : [d]).forEach((x) => types.push(x['@type'])); } catch { types.push('NO-PARSEA'); } }
  // Contenido propio de una landing: lead + cuerpo + respuestas de la FAQ (sin tarjetas de casos, links ni CTA).
  const leadTxt = (html.match(/<p class="lead">([\s\S]*?)<\/p>/) || [, ''])[1];
  const faqTxt = [...html.matchAll(/<details><summary>[\s\S]*?<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map((m) => m[1]).join(' ');
  const words = wordCount(textOf(main)), ownWords = own ? wordCount(textOf(leadTxt + ' ' + own + ' ' + faqTxt)) : null;
  const expect = isLanding(rel) ? ['Service', 'FAQPage', 'BreadcrumbList'] : rel === 'public/casos/index.html' ? ['CollectionPage', 'BreadcrumbList'] : ['Article', 'BreadcrumbList'];
  if (len(title) > 60) err(rel, `title de ${len(title)} caracteres (max 60)`);
  if (!title.endsWith('| Worker')) err(rel, 'title no termina en "| Worker"');
  if (len(desc) > 155) err(rel, `description de ${len(desc)} caracteres (max 155)`);
  if (h1s.length !== 1) err(rel, `${h1s.length} H1 (tiene que haber 1)`);
  if (canonical !== (isEn(rel) ? 'https://workermkt.com' : 'https://worker.ar') + '/' + rel.replace(/^public\//, '').replace(/index\.html$/, '')) err(rel, `canonical inesperado ${canonical}`);
  const hreflang = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]}=${m[2]}`);
  if (hreflang.length && !['es', 'en', 'x-default'].every((h) => hreflang.some((x) => x.startsWith(h + '=')))) err(rel, 'hreflang incompleto (es, en y x-default)');
  for (const t of expect) if (!types.includes(t)) err(rel, `falta JSON-LD ${t}`);
  if (ownWords !== null && (ownWords < 600 || ownWords > 1000)) err(rel, `contenido propio de ${ownWords} palabras (600 a 1000)`);
  if (isLanding(rel)) {
    const faqs = [...html.matchAll(/<details><summary>[\s\S]*?<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map((m) => wordCount(textOf(m[1])));
    if (faqs.length < 5 || faqs.length > 6) err(rel, `${faqs.length} preguntas frecuentes (5 o 6)`);
    faqs.forEach((w, i) => { if (w < 40 || w > 60) err(rel, `faq #${i + 1}: ${w} palabras (40 a 60)`); });
    auditRows.push(`${rel}\n  title (${len(title)}): ${title}\n  desc (${len(desc)}): ${desc}\n  h1: ${h1s.join(' / ')}\n  palabras: propias ${ownWords}, main ${words} | faq: ${faqs.join(',')}\n  canonical: ${canonical}\n  hreflang: ${hreflang.join(' ') || 'sin par'}\n  json-ld: ${types.join(', ')}`);
  } else {
    auditRows.push(`${rel}\n  title (${len(title)}): ${title}\n  desc (${len(desc)}): ${desc}\n  h1: ${h1s.join(' / ')}\n  palabras main: ${words}\n  canonical: ${canonical}\n  json-ld: ${types.join(', ')}`);
  }
}
if (auditRows.length) console.log('Auditoria de landings y casos:\n' + auditRows.join('\n'));
if (seoRows.length) console.log('Articulos con seoTitle:\n' + seoRows.join('\n'));

// ---------- reporte ----------

for (const w of warnings) console.warn('aviso  ' + w);
for (const e of errors) console.error('ERROR  ' + e);
console.log(`Lint: ${live.length} articulos revisados (${drafts} borradores salteados), ${htmlCount} HTML con ${blocks} bloques JSON-LD, ${warnings.length} avisos, ${errors.length} errores.`);
process.exit(errors.length ? 1 : 0);
