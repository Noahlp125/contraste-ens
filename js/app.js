// Estado, pantallas e interacción
const S0 = () => ({ v: 'resumen', s: 'red', ok: {}, n: {}, d: { ...D0 } });
let S = S0();
try {
  const r = JSON.parse(localStorage.getItem('contraste1'));
  if (r && r.d) S = { ...S0(), ...r };
} catch {}
const save = () => {
  try {
    localStorage.setItem('contraste1', JSON.stringify(S));
  } catch {}
};
const st = (f) => (S.ok[f.k] ? 'ok' : f.st),
  col = (s) => (s === 'ok' ? 'pen' : s === 'nc' ? 'red' : 'amb');
const lab = (f) => (S.ok[f.k] ? (f.k === 'vaga' ? 'Reescrita' : 'Conforme') : f.g);
const nota = (f) =>
  S.ok[f.k]
    ? f.k === 'vaga'
      ? 'Reescrita'
      : 'Corregido'
    : { nc: 'No coincide', sin: 'Sin prueba', ok: 'Conforme', vaga: 'No auditable' }[f.st];
const C8 = F.filter((f) => f.iso),
  nivel = (n) => (n >= 17 ? 'crítico' : n >= 10 ? 'alto' : n >= 5 ? 'medio' : 'bajo');
const riesgo = (f) => (S.ok[f.k] && f.p2 ? [f.p2, f.i2] : [f.p, f.i]);

function vDoc() {
  let ap = '';
  const m = (k) => {
      const f = F.find((x) => x.k === k);
      return `<button class="fra" id="m-${k}" data-k="${k}" aria-pressed="${S.s === k}"><span class="num">${ap}</span><span>${esc(k === 'vaga' && S.ok.vaga ? f.q2 : f.q)}</span><span class="tag ${col(st(f))}">${nota(f)}</span></button>`;
    },
    P = (n, k) => {
      ap = n;
      return m(k);
    };
  $('doc').innerHTML =
    `<table class="cab"><tr><td rowspan="2" style="width:34%"><b>TALLERES LEVANTE</b></td><td colspan="2"><b>Política de seguridad de la información</b></td></tr><tr><td>PO-SEG-01, versión 2.1</td><td>Aprobada el 12/03/2026</td></tr></table>
<h2>4. Comunicaciones y sistemas</h2>${P('4.1', 'red')}${P('4.2', 'parches')}${P('4.3', 'logs')}${P('4.4', 'vaga')}
<h2>5. Control de accesos</h2><p>5.1 Cada persona tendrá una cuenta propia, que no podrá compartir.</p>${P('5.2', 'mfa')}${P('5.3', 'bajas')}
<h2>6. Continuidad y proveedores</h2>${P('6.1', 'copias')}${P('6.2', 'nube')}
<h2>7. Personas</h2>${P('7.1', 'forma')}
<div class="pie"><span>Aprobado por: Dirección General</span><span>Página 3 de 9</span></div>`;
}
function vEv() {
  const f = F.find((x) => x.k === S.s),
    ok = !!S.ok[f.k],
    m = f.ens && med(f.ens),
    r = f.p && riesgo(f),
    rq = m && req(m, S.d);
  $('ev').innerHTML =
    `<div class="fich"><b>${f.f}</b><span class="dim">${ok ? 'Resultado simulado tras corregir' : f.d}</span></div><div class="cuerpo">${f.e(ok)}</div>`;
  $('hoja').innerHTML =
    `<h2 class="${col(st(f))}">${ok ? f.t2 : f.t}</h2><div class="acc">${f.st !== 'ok' ? `<button class="btn" id="fix">${ok ? 'Deshacer la corrección' : f.k === 'vaga' ? 'Usar el texto propuesto' : f.st === 'sin' ? 'Simular que llega el certificado' : 'Simular la corrección'}</button>` : ''}<button class="btn alt" id="sig">Siguiente frase</button></div><dl>
<dt>Valoración</dt><dd><span class="tag ${col(st(f))}">${lab(f)}</span></dd>
${m ? `<dt>ISO 27001</dt><dd>${f.iso}</dd><dt>ENS</dt><dd>${f.ens}, ${m.n}. ${rq === '-' ? 'No exigida en esta categoría. Se mantiene por el riesgo.' : '<b>' + rtx(rq) + '</b>'}</dd>` : ''}
<dt>Hallazgo</dt><dd>${f.h}</dd>${f.c ? `<dt>Causa</dt><dd>${f.c}</dd>` : ''}
${r ? `<dt>Riesgo</dt><dd><b>${r[0] * r[1]} de 25, ${nivel(r[0] * r[1])}</b> (probabilidad ${r[0]}, impacto ${r[1]})${ok ? `. Antes, ${f.p * f.i}` : ''}</dd>` : ''}
<dt>Qué haría</dt><dd>${f.a} <span class="dim">${f.w}. ${f.by}.</span></dd>${f.x ? `<dt>A tener en cuenta</dt><dd>${f.x}</dd>` : ''}
<dt><label for="nt">Mis notas</label></dt><dd><textarea id="nt" placeholder="Se añaden al informe">${esc(S.n[f.k] || '')}</textarea></dd></dl>
`;
  $('nt').oninput = (e) => {
    S.n[f.k] = e.target.value;
    save();
    vInf();
  };
  if ($('fix'))
    $('fix').onclick = () => {
      S.ok[f.k] = !ok;
      all();
      $('fix')?.focus();
    };
  const ord = ['red', 'parches', 'logs', 'vaga', 'mfa', 'bajas', 'copias', 'nube', 'forma'];
  $('sig').onclick = () => {
    S.s = ord[(ord.indexOf(f.k) + 1) % 9];
    all();
    $('sig').focus({ preventScroll: true });
  };
}
const TIT = {
  red: 'Cerrar el paso de la oficina a la planta',
  mfa: 'Activar el doble factor en 2 cuentas',
  bajas: 'Desactivar 3 cuentas e investigar un acceso',
  copias: 'Recuperar el ERP completo en una prueba',
  nube: 'Pedir la certificación al proveedor cloud',
};
let cel = null;
function vRes() {
  const pos = C8.map((f) => ({ f, p: riesgo(f)[0], i: riesgo(f)[1] })),
    post = Math.round(100 - (pos.reduce((t, x) => t + x.p * x.i, 0) / pos.length) * 4),
    dem = C8.filter((f) => st(f) === 'ok').length,
    nc = C8.filter((f) => st(f) === 'nc').length,
    ap = M.filter((m) => req(m, S.d) !== '-').length,
    c = cat(S.d);
  if (cel && !pos.some((x) => x.p + '-' + x.i === cel)) cel = null;
  const lv = (n) => (n >= 17 ? 4 : n >= 10 ? 3 : n >= 5 ? 2 : 1),
    L = (cel ? pos.filter((x) => x.p + '-' + x.i === cel) : pos.filter((x) => st(x.f) !== 'ok')).sort(
      (a, b) => b.p * b.i - a.p * a.i,
    );
  $('v-resumen').innerHTML =
    `<div class="sheet bar"><span><span class="dot ${nc ? '' : 'pen'}"></span>${nc ? 'Todavía no conviene pedir la auditoría de certificación' : 'La muestra revisada está lista para auditarse'}</span><button class="lnk" id="r-rev">Abrir la revisión</button></div>
<section class="sheet kpi" aria-label="Indicadores"><div><span>Postura de riesgo</span><strong>${post}<small>/100</small></strong><i style="--w:${post}%;--c:#45a8e8"></i></div><div><span>Controles demostrados</span><strong>${dem}<small>/8</small></strong><i style="--w:${dem * 12.5}%;--c:#5fb87f"></i></div><div><span>No conformidades</span><strong class="${nc ? 'red' : 'pen'}">${nc}</strong><i style="--w:${nc * 12.5}%;--c:#e0625a"></i></div><div><span>Medidas ENS exigidas</span><strong>${ap}<small>/73, ${c ? 'categoría ' + CATS[c].toLowerCase() : 'sin categoría'}</small></strong><i style="--w:${ap / 0.73}%;--c:#dca945"></i></div></section>
<div class="g2"><section class="sheet pad"><div class="ph"><h2>Mapa de riesgos actual</h2>${cel ? '<button class="lnk" id="r-all">Quitar selección</button>' : ''}</div><div class="hm">${[
      5, 4, 3, 2, 1,
    ]
      .map(
        (p) =>
          `<span>${['', 'Muy baja', 'Baja', 'Media', 'Alta', 'Muy alta'][p]}</span>` +
          [1, 2, 3, 4, 5]
            .map((i) => {
              const n = pos.filter((x) => x.p === p && x.i === i),
                k = p + '-' + i;
              return n.length
                ? `<button class="l${lv(p * i)}" id="c-${k}" data-c="${k}" aria-pressed="${cel === k}" aria-label="${n.length} riesgos, probabilidad ${p}, impacto ${i}: ${n.map((x) => x.f.n).join(', ')}">${n.length}</button>`
                : `<i class="l${lv(p * i)}"></i>`;
            })
            .join(''),
      )
      .join(
        '',
      )}<span></span>${['Muy bajo', 'Bajo', 'Medio', 'Alto', 'Muy alto'].map((x) => `<span class="x">${x}</span>`).join('')}</div><p class="dim" style="font-size:13px;margin-top:10px">Vertical, probabilidad. Horizontal, impacto. Postura = 100 menos el riesgo medio sobre 25.</p></section>
<section class="sheet pad"><div class="ph"><h2>${cel ? 'Riesgos de la casilla' : 'Acciones prioritarias'}</h2></div><div style="margin-top:8px">${L.length ? L.map(({ f, p, i }) => `<button class="pr" data-k="${f.k}"><span class="dot ${col(st(f))}"></span><span>${st(f) === 'ok' ? f.n : TIT[f.k]}</span><span class="tag ${p * i >= 17 ? 'red' : p * i >= 10 ? 'amb' : 'pen'}">${p * i} de 25</span><small>${f.w}. ${f.by}</small></button>`).join('') : '<p style="padding:16px 0">No quedan acciones pendientes en la muestra.</p>'}</div></section></div>
<section class="sheet pad"><div class="ph"><h2>Del papel a la evidencia</h2></div><div class="scroll"><table class="dat" style="min-width:760px"><thead><tr><th scope="col">Control</th><th scope="col">Lo que muestra el sistema</th><th scope="col">ISO 27001</th><th scope="col">ENS</th><th scope="col">Estado</th></tr></thead><tbody>${C8.map((f) => `<tr data-k="${f.k}"><td><button class="lnk" style="padding:0;text-align:left" data-k="${f.k}">${f.n}</button></td><td>${S.ok[f.k] ? f.t2 : f.t}</td><td>${f.iso}</td><td>${f.ens}</td><td><span class="tag ${col(st(f))}">${lab(f)}</span></td></tr>`).join('')}</tbody></table></div></section>`;
}
$('v-resumen').onclick = (e) => {
  const c = e.target.closest('[data-c]'),
    k = e.target.closest('[data-k]');
  if (c) {
    cel = cel === c.dataset.c ? null : c.dataset.c;
    vRes();
    $('c-' + c.dataset.c)?.focus();
  } else if (e.target.id === 'r-all') {
    cel = null;
    vRes();
  } else if (k || e.target.id === 'r-rev') {
    if (k) S.s = k.dataset.k;
    S.v = 'revision';
    all();
    scrollTo(0, 0);
  }
};
function vDims() {
  $('dims').innerHTML = DIM.map(
    ([k, n, w]) =>
      `<fieldset class="dimf"><legend>${n}</legend><p class="why">${w}</p><div class="seg">${NIV.map((x, i) => `<label><input type="radio" name="d${k}" id="d${k}${i}" value="${i}" ${S.d[k] === i ? 'checked' : ''}>${x}</label>`).join('')}</div></fieldset>`,
  ).join('');
  $('dims').onchange = (e) => {
    S.d[e.target.name[1]] = +e.target.value;
    save();
    vCat();
    vSoa();
    vInf();
    vEv();
    vRes();
    pinta();
  };
}
function vCat() {
  const c = cat(S.d),
    R = M.map((m) => ({ ...m, r: req(m, S.d), r0: req(m, D0) })),
    ap = R.filter((m) => m.r !== '-'),
    rf = ap.filter((m) => m.r !== 'a'),
    ch = R.filter((m) => m.r !== m.r0);
  const nx =
    c === 0
      ? 'Ninguna dimensión está afectada. Valora al menos una.'
      : c === 1
        ? 'Basta una autoevaluación para declarar la conformidad (artículo 38).'
        : 'Hace falta una auditoría de certificación (artículo 38).';
  const sg =
    c === 1
      ? '<p style="margin-top:8px"><b>Atención:</b> en categoría básica el ENS deja de exigir la separación de redes (mp.com.4). El riesgo de parar la fábrica no cambia, así que mantendría el control por ISO 27001.</p>'
      : c === 3
        ? '<p style="margin-top:8px"><b>Atención:</b> en categoría alta ya no basta con VLAN para separar la planta (mp.com.4). El ENS pide VPN o medios físicos separados, más R4.</p>'
        : '';
  $('catres').innerHTML =
    `<div class="res"><strong>${c ? 'Categoría ' + CATS[c] : 'Sin categoría'}</strong><span>${ap.length} de 73 medidas exigidas, ${rf.length} con refuerzos</span></div><p>${nx}</p>${sg}${ch.length ? `<p style="margin-top:8px" class="pen">${ch.length} medidas cambian respecto a la valoración inicial.</p>` : ''}`;
  const q = $('q').value.trim().toLowerCase(),
    t = $('flt').value;
  const L = R.filter(
    (m) =>
      (t === 'all' ||
        (t === 'ap' && m.r !== '-') ||
        (t === 'ref' && m.r !== '-' && m.r !== 'a') ||
        (t === 'na' && m.r === '-') ||
        (t === 'chg' && m.r !== m.r0)) &&
      (!q || (m.c + ' ' + m.n).toLowerCase().includes(q)),
  );
  $('med').innerHTML = L.length
    ? `<table class="dat"><thead><tr><th scope="col" style="width:92px">Código</th><th scope="col">Medida</th><th scope="col" style="width:38%">Exigencia</th></tr></thead><tbody>${L.map((m) => `<tr class="${m.r === '-' ? 'na' : m.r !== m.r0 ? 'bien' : ''}"><td>${m.c}</td><td>${m.n}</td><td>${rtx(m.r)}</td></tr>`).join('')}</tbody></table>`
    : '<p style="padding:18px 0">Ninguna medida coincide con la búsqueda.</p>';
}
function vSoa() {
  $('soa').innerHTML =
    `<table class="dat" style="min-width:1000px;font-size:15px"><thead><tr>${['Control', 'ISO 27001', 'ENS', 'Exigencia en categoría ' + (CATS[cat(S.d)] || 'sin definir').toLowerCase(), 'Por qué aplica', 'Estado', 'Evidencia'].map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${C8.map(
      (f) => {
        const r = req(med(f.ens), S.d);
        return `<tr><td><b>${f.n}</b></td><td>${f.iso}</td><td>${f.ens}</td><td>${r === '-' ? 'No exigida. Se mantiene por riesgo' : rtx(r)}</td><td>${f.j}</td><td><span class="tag ${col(st(f))}">${lab(f)}</span></td><td>${S.ok[f.k] ? 'Simulada tras corregir' : f.f + ', ' + f.d.slice(0, 10)}</td></tr>`;
      },
    ).join('')}</tbody></table>`;
}
function vInf() {
  const nc = C8.filter((f) => st(f) === 'nc'),
    si = C8.filter((f) => st(f) === 'sin'),
    ok = C8.filter((f) => st(f) === 'ok'),
    pe = [...nc, ...si].sort((a, b) => b.p * b.i - a.p * a.i),
    vg = !S.ok.vaga,
    c = cat(S.d),
    sim = Object.values(S.ok).some(Boolean),
    nt = F.filter((f) => (S.n[f.k] || '').trim());
  const pl = (n, a, b) => (n === 1 ? a : b),
    arr = [
      nc.length && `en ${nc.length} los sistemas contradicen la política`,
      si.length && `en ${si.length} falta la prueba`,
    ]
      .filter(Boolean)
      .join(' y ');
  $('inf').innerHTML =
    `<p class="dim" style="display:flex;flex-wrap:wrap;gap:4px 24px;justify-content:space-between"><span>Informe de revisión, Talleres Levante, S.L.</span><span>21 de diciembre de 2026</span></p>
<h1>${pe.length ? 'No recomiendo pedir todavía la auditoría de certificación' : 'La muestra revisada está lista para auditarse'}</h1>
<p>De los 8 controles revisados, ${ok.length} ${pl(ok.length, 'se puede demostrar', 'se pueden demostrar')}${arr ? `, ${arr}` : ''}. ${pe.length ? 'Un auditor vería lo mismo, porque también trabaja con evidencias. Propongo resolverlo antes, en este orden.' : 'Falta ampliar la revisión al resto de controles antes de pedir la certificación.'}</p>
${sim ? '<p class="pen">Este informe incluye correcciones simuladas en la demo.</p>' : ''}
${pe.length ? `<h2>Plan de acción</h2><div class="scroll"><table class="dat" style="font-size:15px"><thead><tr>${['Qué hacer', 'Riesgo', 'Responsable', 'Fecha'].map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${pe.map((f) => `<tr><td><b>${f.n}.</b> ${f.a}</td><td style="white-space:nowrap">${f.p * f.i} de 25</td><td>${f.w}</td><td style="white-space:nowrap">${f.by}</td></tr>`).join('')}</tbody></table></div>` : ''}
${st(F[0]) === 'nc' || st(F[3]) === 'nc' || st(F[2]) === 'nc' ? `<h2>Decisiones para dirección</h2>${st(F[0]) === 'nc' ? '<p>Autorizar una parada de 30 minutos en la línea 2 para cerrar el acceso desde la oficina.</p>' : ''}${st(F[2]) === 'nc' ? '<p>Abrir una investigación sobre la cuenta usada el 2 de diciembre, 18 días después de la baja.</p>' : ''}${st(F[3]) === 'nc' ? '<p>Decir cuántas horas puede estar la empresa sin ERP. Con ese dato se decide si la recuperación es suficiente.</p>' : ''}` : ''}
<h2>Alcance y método</h2><p>Se han contrastado 8 compromisos de la política PO-SEG-01 con registros, configuraciones y pruebas técnicas tomadas entre el 10 y el 16 de diciembre de 2026. ${c ? `El sistema se ha valorado como categoría ${CATS[c]} del ENS.` : 'El sistema está sin categorizar.'} El riesgo es probabilidad por impacto, de 1 a 5 cada uno.</p>
${vg ? '<p>El apartado 4.4 de la política no se puede auditar: no concreta qué se hace ni cada cuánto. Se propone un texto nuevo.</p>' : ''}
${ok.length ? `<h2>Lo que ya se puede demostrar</h2><p>${ok.map((f) => f.n).join(', ')}.</p>` : ''}
${nt.length ? `<h2>Notas de la revisión</h2>${nt.map((f) => `<p><b>${f.n}.</b> ${esc(S.n[f.k])}</p>`).join('')}` : ''}
<h2>Límites</h2><p>Es una muestra. No sustituye a la auditoría interna completa ni acredita la conformidad con ISO 27001 o con el ENS.</p>
<p style="margin-top:26px;border-top:1px solid var(--line);padding-top:14px">Ainhoa López Perelló</p>`;
}
function pinta() {
  vDoc();
  $('tit').textContent = H[S.v];
  $('irinf').hidden = S.v === 'informe';
  document
    .querySelectorAll('#tabs button')
    .forEach((b) => b.setAttribute('aria-selected', b.dataset.v === S.v));
  for (const [v] of T) $('v-' + v).hidden = v !== S.v;
}
const T = [
  ['resumen', 'Resumen'],
  ['revision', 'Revisión'],
  ['categoria', 'Categoría ENS'],
  ['aplicabilidad', 'Aplicabilidad'],
  ['informe', 'Informe'],
  ['otra', 'Análisis con IA'],
];
const ICO = {
    resumen: '<path d="M3 3v18h18M8 17v-5M13 17V7M18 17v-8"/>',
    revision: '<path d="M14 3H6v18h12V7zM14 3v4h4M9 13l2 2 4-4"/>',
    categoria: '<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>',
    aplicabilidad: '<path d="M4 4h16v16H4zM4 10h16M10 10v10"/>',
    informe: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>',
    otra: '<path d="m12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  },
  H = {
    resumen: 'Resumen de seguridad',
    revision: 'Política frente a evidencias',
    categoria: 'Categoría ENS',
    aplicabilidad: 'Declaración de aplicabilidad',
    informe: 'Informe para dirección',
    otra: 'Análisis con IA',
  };
$('irinf').onclick = () => {
  S.v = 'informe';
  save();
  pinta();
  scrollTo(0, 0);
};
$('tabs').innerHTML = T.map(
  ([v, n]) =>
    `<button role="tab" id="t-${v}" data-v="${v}" aria-controls="v-${v}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICO[v]}</svg>${n}</button>`,
).join('');
const all = () => {
  save();
  vRes();
  vEv();
  vCat();
  vSoa();
  vInf();
  pinta();
};
$('tabs').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    S.v = b.dataset.v;
    save();
    pinta();
    scrollTo(0, 0);
  }
};
$('tabs').onkeydown = (e) => {
  const i = T.findIndex((t) => t[0] === S.v),
    n = /ArrowRight|ArrowDown/.test(e.key) ? 1 : /ArrowLeft|ArrowUp/.test(e.key) ? -1 : 0;
  if (n) {
    e.preventDefault();
    S.v = T[(i + n + 6) % 6][0];
    save();
    pinta();
    $('t-' + S.v).focus();
  }
};
const abre = (e) => {
  const m = e.target.closest('[data-k]');
  if (!m) return;
  S.s = m.dataset.k;
  all();
  $('m-' + S.s).focus({ preventScroll: true });
  if (innerWidth < 1101)
    $('ev').scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    });
};
$('doc').onclick = abre;
$('q').oninput = vCat;
$('flt').onchange = vCat;
$('reset').onclick = () => {
  const v = S.v;
  S = S0();
  S.v = v;
  cel = null;
  $('q').value = '';
  $('flt').value = 'all';
  vDims();
  all();
};
$('copiar').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('inf').innerText);
    $('copok').textContent = 'Copiado.';
  } catch {
    $('copok').textContent = 'No se ha podido copiar. Selecciona el texto y cópialo a mano.';
  }
};
