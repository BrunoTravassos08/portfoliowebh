/* Case page shared by the Blocko apps: app.html?a=<id> reads SITE.apps[id] (data.js).
   Runs before app.js so the headline split, tones and carousel find the finished page. */
(() => {
  const S = window.SITE, apps = S.apps || {};
  let id = new URLSearchParams(location.search).get('a');
  if (!apps[id]) id = Object.keys(apps)[0];
  const A = apps[id], dir = `img/apps/${id}/`;
  const $ = s => document.getElementById(s);
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  document.title = `${A.name} · Bruno Travassos`;
  const root = document.documentElement.style;
  root.setProperty('--ap-bg', A.bg); root.setProperty('--ap-accent', A.accent); root.setProperty('--ap-status', A.status || '#fff');
  $('apEyebrow').textContent = A.eyebrow;
  $('apName').textContent = A.name;
  $('apIcon').src = dir + 'icon.webp';
  $('apWho').textContent = A.who;
  $('apLede').innerHTML = A.lede;
  $('apFacts').innerHTML = A.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  /* optional: stack: [[name, 'img/tools/x.webp']] shows integrated tech logos as one more fact row */
  if (A.stack && A.stack.length) $('apFacts').insertAdjacentHTML('beforeend', `<div class="ap-stack-row"><dt>${esc(A.stackLabel || 'Integrações')}</dt><dd><ul class="ap-stack">${A.stack.map(([n, ic]) => `<li title="${esc(n)}"><span class="tool-ic" style="--ic:${/^var\(--t-[a-z0-9-]+\)$/.test(ic) ? ic : `url(${esc(ic)})`}" aria-hidden="true"></span><small>${esc(n)}</small></li>`).join('')}</ul></dd></div>`);

  /* optional buttons under the intro: actions: [[label, href, 'download'|'external']] */
  const dl = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/></svg>';
  const ext = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  if (A.actions && A.actions.length) {
    const box = $('apActions'); box.hidden = false;
    box.innerHTML = A.actions.map(([t, href, kind], i) => kind === 'download'
      ? `<a class="btn${i ? '' : ' solid'} magnet" href="${esc(href)}" download>${esc(t)} ${dl}</a>`
      : `<a class="btn${i ? '' : ' solid'} magnet" href="${esc(href)}" target="_blank" rel="noopener">${esc(t)} ${ext}</a>`).join('');
    if (A.actionsNote) box.insertAdjacentHTML('beforeend', `<p class="ap-note">${esc(A.actionsNote)}</p>`);
  }

  /* optional: back link to another category, site cases show the web section first */
  if (A.category) document.querySelector('.back').href = 'projetos.html#' + encodeURIComponent(A.category);
  if (A.webFirst) $('celular').before($('web'));
  if (A.phoneTitle) $('celular').querySelector('h2').innerHTML = A.phoneTitle;

  const parts = [];
  const phoneSec = () => {
  /* ---------- phone screens ---------- */
  if (A.phone && A.phone.length) {
    $('celular').hidden = false; parts.push(['celular', 'Celular']);
    const rail = $('apPhones');
    rail.innerHTML = A.phone.map(([f, t, d, kind], i) => {
      const src = dir + (f.startsWith('s-') ? f : 'm-' + f) + '.webp';
      return `<figure class="ap-ph${kind === 'story' ? ' story' : ''}">
        <div class="phone"><div class="screen" tabindex="0" aria-label="${esc(t)}, role para ver"><img src="${src}" alt="Tela ${esc(t)} do ${esc(A.name)}" ${i > 2 ? 'loading="lazy"' : ''} draggable="false"></div><span class="island"></span></div>
        <figcaption><b>${pad(i + 1)}</b> ${esc(t)}<span>${esc(d)}</span></figcaption></figure>`;
    }).join('');
    const count = $('apPhoneCount'), n = A.phone.length;
    const step = () => rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 24);
    const sync = () => { const i = Math.min(n - 1, Math.round(rail.scrollLeft / step())); count.innerHTML = `<b>${pad(i + 1)}</b> / ${pad(n)}`; };
    rail.addEventListener('scroll', sync, { passive: true }); sync();
    const sec = $('celular');
    sec.querySelector('.prev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
    sec.querySelector('.next').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
    // drag the rail sideways with the mouse; vertical drags scroll the phone screen
    let down = null;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      const sc = e.target.closest('.screen');
      down = { x: e.clientX, y: e.clientY, l: rail.scrollLeft, sc, t: sc ? sc.scrollTop : 0, axis: null };
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.axis && Math.hypot(dx, dy) > 5) { down.axis = Math.abs(dx) > Math.abs(dy) || !down.sc ? 'x' : 'y'; rail.classList.add('dragging'); }
      if (down.axis === 'x') rail.scrollLeft = down.l - dx;
      if (down.axis === 'y') down.sc.scrollTop = down.t - dy;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      if (down.axis === 'x') { const s = step(); rail.scrollTo({ left: Math.round(rail.scrollLeft / s) * s, behavior: 'smooth' }); }
      rail.classList.remove('dragging'); down = null;
    });
  }

  };
  const webSec = () => {
  /* ---------- web screens ---------- */
  if (A.web && A.web.length) {
    $('web').hidden = false; parts.push(['web', A.webLabel || 'Sistema web']);
    if (A.webTitle) $('web').querySelector('h2').innerHTML = A.webTitle;
    $('apAddr').textContent = A.addr || '';
    const tabs = $('apTabs'), screen = $('apScreen'), img = screen.querySelector('img');
    tabs.innerHTML = A.web.map(([, t], i) => `<button type="button" role="tab" data-i="${i}" aria-selected="false"><span>${pad(i + 1)}</span>${esc(t)}</button>`).join('');
    const btns = [...tabs.children];
    const show = i => {
      const [f, t, d] = A.web[i];
      btns.forEach((b, j) => b.setAttribute('aria-selected', i === j));
      $('apNum').textContent = `${pad(i + 1)} / ${pad(A.web.length)}`;
      $('apTabName').textContent = t; $('apTabDesc').textContent = d;
      img.classList.add('out');
      const next = new Image();
      next.onload = () => { img.src = next.src; img.alt = `Tela ${t} do ${A.name}`; screen.scrollTop = 0; img.classList.remove('out'); };
      next.src = dir + 'd-' + f + '.webp';
    };
    tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
    tabs.addEventListener('keydown', e => {
      const i = btns.indexOf(document.activeElement); if (i < 0) return;
      const j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
      if (j >= 0 && j < btns.length) { btns[j].focus(); show(j); e.preventDefault(); }
    });
    // drag to scroll with the mouse inside the browser
    let d = null;
    screen.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { d = { y: e.clientY, t: screen.scrollTop }; screen.classList.add('grab'); } });
    addEventListener('pointermove', e => { if (d) screen.scrollTop = d.t - (e.clientY - d.y); });
    addEventListener('pointerup', () => { d = null; screen.classList.remove('grab'); });
    show(0);
  }
  };
  if (A.webFirst) { webSec(); phoneSec(); } else { phoneSec(); webSec(); }

  /* ---------- brand ---------- */
  if (A.brand) { $('marca').hidden = false; parts.push(['marca', 'Marca']); $('apBrand').src = dir + A.brand + '.webp'; $('apBrand').alt = `Identidade visual ${A.name}`; }

  /* ---------- launch carousel (rendered by app.js) ---------- */
  if (A.carousel && (S.carousels || {})[A.carousel]) { $('lancamento').hidden = false; parts.push(['lancamento', 'Lançamento']); $('apCarousel').dataset.carousel = A.carousel; }

  parts.forEach(([sid], i) => { const e = document.querySelector(`#${sid} [data-n]`); e.textContent = `${pad(i + 1)} · ${e.textContent}`; });
  // alternate graphite / light slides like the rest of the portfolio
  parts.forEach(([sid], i) => { document.getElementById(sid).dataset.tone = i % 2 ? 'dark' : 'light'; });
  $('apToc').innerHTML = parts.map(([sid, t], i) => `<a href="#${sid}"><b>${pad(i + 1)}</b> ${t}</a>`).join('');
})();
