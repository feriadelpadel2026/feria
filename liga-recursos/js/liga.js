/* Liga Interclub · comportamiento de la web (sin dependencias). */
(function () {
  const L = window.LIGA, $ = s => document.querySelector(s);
  const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','setiembre','octubre','noviembre','diciembre'];
  const DIA = ['dom','lun','mar','mié','jue','vie','sáb'];
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\+/g,'mas').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const ini = n => n.replace(/[^A-Za-z0-9+ ]/g,'').split(' ').filter(Boolean).slice(0,2).map(w => w[0]).join('').toUpperCase();
  const fecha = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  window.LI_SLUG = slug;

  // Contacto
  const mail = 'mailto:' + L.contacto.email;
  [['#liMail2', mail], ['#liMail3', mail], ['#liSponMail', mail + '?subject=' + encodeURIComponent('Patrocinio Liga Interclub 2027')], ['#liIg', L.contacto.instagram]]
    .forEach(([s, h]) => { const e = $(s); if (e) e.href = h; });
  if ($('#liMail3')) $('#liMail3').textContent = L.contacto.email;
  if ($('#liOfi')) $('#liOfi').textContent = L.contacto.oficina;

  // Próximo evento
  const hoy = new Date(); hoy.setHours(0,0,0,0);
  const prox = L.calendario.find(e => fecha(e.fin || e.f) >= hoy);
  if ($('#liNext') && prox) { const d = fecha(prox.f); $('#liNext').innerHTML = (prox.url ? `<a class="li-nextlink" href="${prox.url}" aria-label="Más información"></a>` : '') + `<span style="font-size:26px">📅</span><div><b>${esc(prox.t)}</b><small>${DIA[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]} de ${d.getFullYear()}${prox.s ? ' · ' + esc(prox.s) : ''}</small></div>`; }
  else if ($('#liNext')) $('#liNext').remove();

  // Menú: marca la página actual
  { let pg = (location.pathname.split('/').filter(Boolean).pop() || 'index').replace('.html', '');
    pg = { inicio: 'index', 'normativa-liga': 'liga', 'normativa-series': 'series' }[pg] || pg;
    document.querySelectorAll('.li-menu a[data-p]').forEach(a => { if (a.dataset.p === pg) a.classList.add('on'); }); }

  // Fiesta del Padel: cuenta atrás y calendario
  (function () {
    const t = new Date('2027-01-23T16:00:00-06:00'), box = $('#liCount');
    const cal = $('#liCal23'); if (cal) cal.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('La Fiesta del Padel · Liga Interclub') + '&dates=20270123T220000Z/20270124T060000Z&location=' + encodeURIComponent('Volea Escazú') + '&details=' + encodeURIComponent('Premiación 2026, Feria del Padel, exhibición de Sanyo Gutiérrez y presentación de la temporada 2027.');
    if (!box) return;
    const tick = () => { let d = Math.max(0, t - Date.now()); if (!d) { box.innerHTML = '<div style="min-width:auto"><b>¡Hoy!</b><small>Te esperamos</small></div>'; return; }
      const D = Math.floor(d / 864e5), H = Math.floor(d / 36e5) % 24, M = Math.floor(d / 6e4) % 60;
      box.innerHTML = [[D, 'días'], [H, 'horas'], [M, 'min']].map(([v, l]) => `<div><b>${v}</b><small>${l}</small></div>`).join(''); };
    tick(); setInterval(tick, 30000);
  })();

  // Divisiones
  if ($('#liDivs')) $('#liDivs').innerHTML = L.divisiones.map(v => `<div class="li-card li-div"><span class="li-tag">${v.nivel}</span><h3>${v.nombre}</h3><p class="cats"><b>${v.rango}</b><span>Femenino y masculino</span></p><p>${v.txt}</p><ul>${L.clubes.filter(c => c.d === v.id).map(c => `<li>${esc(c.n)}${c.camp ? ' 🏆' : ''}</li>`).join('')}</ul></div>`).join('');

  // Calendario
  function cal(f) {
    const box = $('#liCal'); if (!box) return;
    const ev = L.calendario.filter(e => f === 'todo' || e.tipo === f), meses = {};
    ev.forEach(e => { const d = fecha(e.f), k = d.getFullYear() + '-' + d.getMonth(); (meses[k] = meses[k] || { d, ev: [] }).ev.push(e); });
    box.innerHTML = Object.values(meses).map(m => `<div class="li-month"><h3>${MES[m.d.getMonth()]} ${m.d.getFullYear()}</h3>${m.ev.map(e => { const d = fecha(e.f), fin = e.fin ? fecha(e.fin) : null;
      return `<div class="li-ev ${e.tipo}"><div class="li-day"><small>${DIA[d.getDay()]}</small><b>${d.getDate()}</b></div><div><div class="t">${esc(e.t)}</div><div class="s">${fin ? 'Hasta el ' + fin.getDate() + ' de ' + MES[fin.getMonth()] + (e.s ? ' · ' : '') : ''}${e.s ? esc(e.s) : ''}</div></div></div>`; }).join('')}</div>`).join('');
  }
  window.liFiltro = f => { document.querySelectorAll('#liFilt button').forEach(b => b.classList.toggle('on', b.dataset.f === f)); cal(f); };
  if ($('#liFilt')) $('#liFilt').addEventListener('click', e => { if (e.target.dataset.f) liFiltro(e.target.dataset.f); });
  cal('todo');

  // Clubes y mapa
  const col = { 'Primera': '#071634', 'Segunda': '#ce1126', 'Oeste': '#0f7a4f' };
  const divN = { 'Primera': 'Primera División', 'Segunda': 'Segunda División', 'Oeste': 'División Oeste' };
  function ver(c) {
    if (!$('#liMap')) return;
    $('#liMap').src = 'https://maps.google.com/maps?q=' + encodeURIComponent(c.q) + '&z=14&output=embed';
    $('#liMapN').textContent = c.n; $('#liMapU').textContent = divN[c.d] + ' · ' + c.u;
    $('#liGo').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.q);
    $('#liWz').href = c.w || ('https://waze.com/ul?q=' + encodeURIComponent(c.q)); 
    document.querySelectorAll('.li-club').forEach(x => x.classList.toggle('on', x.dataset.n === c.n));
  }
  function clubs(d) {
    const box = $('#liClubs'); if (!box) return;
    const list = L.clubes.filter(c => d === 'todo' || c.d === d);
    box.innerHTML = list.map(c => `<div class="li-club" data-n="${esc(c.n)}"><span class="li-ini" style="background:${col[c.d]}">${c.logo ? `<img src="${c.logo}" alt="">` : esc(ini(c.n))}</span><div><b>${esc(c.n)}${c.camp ? ' 🏆' : ''}</b><small>${divN[c.d]} · ${esc(c.u)}</small></div></div>`).join('');
    box.onclick = e => { const el = e.target.closest('.li-club'); if (el) ver(L.clubes.find(c => c.n === el.dataset.n)); };
    if (list[0]) ver(list[0]);
    const f = $('#liCFilt'); if (!f) return;
    if (!$('#liCInfo')) f.insertAdjacentHTML('afterend', '<div class="li-cinfo" id="liCInfo"></div>');
    $('#liCInfo').innerHTML = L.divisiones.filter(v => d === 'todo' || v.id === d).map(v => `<span style="--c:${col[v.id]}"><b>${v.nombre}</b> · ${v.rango.replace(/^De/, 'de')} · ${L.clubes.filter(c => c.d === v.id).length} clubes</span>`).join('');
  }
  if ($('#liCFilt')) $('#liCFilt').addEventListener('click', e => { const d = e.target.dataset.d; if (!d) return; document.querySelectorAll('#liCFilt button').forEach(b => b.classList.toggle('on', b.dataset.d === d)); clubs(d); });
  clubs('todo');

  // Franja de logos de los clubes
  if ($('#liLogos')) { const ls = L.clubes.map(c => c.logo ? `<img src="${c.logo}" alt="${esc(c.n)}" title="${esc(c.n)}">` : `<span class="li-wm" title="${esc(c.n)}">${esc(c.n)}</span>`).join('');
    $('#liLogos').innerHTML = `<div class="li-track">${ls}${ls}</div>`; }

  // Patrocinadores y app
  if ($('#liSpons')) $('#liSpons').innerHTML = L.patrocinadores.map(p => `<${p.url ? 'a href="' + p.url + '" target="_blank" rel="noopener"' : 'div'} class="li-card li-spon" style="text-decoration:none">${p.logo ? `<img class="li-slogo" src="${p.logo}" alt="${esc(p.n)}">` : `<b>${esc(p.n)}</b>`}<span>${esc(p.r)}</span></${p.url ? 'a' : 'div'}>`).join('');
  if ($('#liAppBtns')) { const a = L.padelflow;
    $('#liAppBtns').innerHTML = [a.ios && `<a class="li-btn navy" href="${a.ios}" target="_blank" rel="noopener"> App Store</a>`, a.android && `<a class="li-btn navy" href="${a.android}" target="_blank" rel="noopener">▶ Google Play</a>`, a.web && `<a class="li-btn ghost" href="${a.web}" target="_blank" rel="noopener">thepadelflow.com</a>`].filter(Boolean).join(''); }

  // Estatutos: acceso por club
  const sel = $('#liUser');
  if (sel) sel.innerHTML += L.clubes.map(c => `<option value="${slug(c.n)}">${esc(c.n)}</option>`).join('');
  const api = (fn, args) => fetch(L.api, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ fn, args }), credentials: 'omit' }).then(r => r.json());
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function abrir(key, club) {
    const enc = await fetch('https://feriadelpadel2026.github.io/feria/liga-recursos/estatutos.enc.json', { cache: 'no-store' }).then(r => r.json());
    const k = await crypto.subtle.importKey('raw', b64(key), 'AES-GCM', false, ['decrypt']);
    const html = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(enc.iv) }, k, b64(enc.ct)));
    $('#liEstText').innerHTML = html; $('#liClubName').textContent = club;
    $('#liLockBox').hidden = true; $('#liEst').hidden = false;
  }
  window.liSalir = () => { try { sessionStorage.removeItem('liSes'); } catch (e) {} $('#liEstText').innerHTML = ''; $('#liEst').hidden = true; $('#liLockBox').hidden = false; $('#liPass').value = ''; };
  if ($('#liLogin')) $('#liLogin').addEventListener('submit', async e => {
    e.preventDefault(); const btn = e.target.querySelector('button'); $('#liErr').textContent = ''; btn.disabled = true; btn.textContent = 'Entrando…';
    try {
      let r; for (let i = 0; i < 3; i++) { r = await api('ligaLogin', [sel.value, $('#liPass').value]); if (r.ok || !/disponible/i.test(r.e || '')) break; await new Promise(z => setTimeout(z, 2000)); }
      if (!r.ok) throw new Error(r.e || 'No se pudo entrar.');
      try { sessionStorage.setItem('liSes', JSON.stringify(r.r)); } catch (x) {}
      await abrir(r.r.key, r.r.club);
    } catch (x) { $('#liErr').textContent = x.message === 'Failed to fetch' ? 'Sin conexión. Inténtalo de nuevo.' : x.message; }
    btn.disabled = false; btn.textContent = 'Entrar';
  });
  try { const s = JSON.parse(sessionStorage.getItem('liSes') || 'null'); if (s && $('#liEst')) abrir(s.key, s.club); } catch (e) {}
})();
