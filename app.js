/* ---------- Versão do Claude (artifact): Projetos e cases abrem no GitHub Pages ----------
   O artifact aceita no máximo 511 arquivos, então lá ficam só Início, Sobre e Vídeos. As páginas abaixo e as imagens
   que só elas usam existem apenas no repositório. No próprio GitHub Pages (e em localhost) nada disto age. */
const BT_LITE = location.protocol !== 'file:' && !/(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname);
if (BT_LITE) {
  const PAGES = 'https://brunotravassos08.github.io/portfoliowebh/';
  const fix = a => {
    const h = a.getAttribute('href') || '';
    if (!/^(projetos|app|blocko|deluccky)\.html(?=[?#]|$)/.test(h)) return;
    const u = new URL(h, PAGES);
    if (window.BT_LANG && !u.searchParams.has('lang')) u.searchParams.set('lang', window.BT_LANG);
    a.href = u.href; a.target = '_blank'; a.rel = 'noopener';
  };
  const fixAll = n => { if (n.matches('a[href]')) fix(n); n.querySelectorAll('a[href]').forEach(fix); };
  fixAll(document.documentElement);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && fixAll(n)))).observe(document.documentElement, { childList: true, subtree: true });
}

/* ---------- Início · "Vídeos novos": os 4 vídeos mais novos da videoteca (videos-data.js); roda antes do resto, que cuida da prévia e do play ---------- */
(() => {
  const list = document.querySelector('#videos .vid-list');
  if (!list || !window.BT_VIDEOS) return;
  const { ALL } = window.BT_VIDEOS;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const top = ALL.slice(0, 4);
  list.innerHTML = top.map(v => {
    const tall = v.ratio !== '16:9';
    const link = v.case || `videos.html?v=${encodeURIComponent(v.key)}`;
    return `<li class="vid${tall ? ' vid-tall' : ''}">
        <div class="vid-media"${tall ? ` style="--poster:url('img/${v.poster}')"` : ''}>
          <img src="img/${v.poster}" alt="" loading="lazy" width="960" height="540">
          <video data-src="img/${v.src}" poster="img/${v.poster}" muted playsinline preload="none" width="1280" height="720" aria-label="${esc(v.name)}"></video>
          ${v.isNew ? '<span class="new-badge"><i></i>Novo</span>' : ''}
          <button type="button" class="vid-play" aria-label="Assistir ${esc(v.name)}${v.silent ? '' : ' com som'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></button>
          <time>${v.time}</time>
        </div>
        <h3>${esc(v.name)}</h3>
        <p>${esc(v.client || v.cat.client)} · ${esc(v.note.split(" · ")[0])} · <a href="${link}">${v.case ? 'ver no case' : 'ver na videoteca'}</a></p>
      </li>`;
  }).join('');
  const more = document.getElementById('vidMore');
  if (more) more.textContent = `Mais ${ALL.length - top.length} vídeos na videoteca, entre ${window.BT_VIDEOS.LIB.map(c => /^[A-Z0-9]+$/.test(c.name) ? c.name : c.name.charAt(0).toLowerCase() + c.name.slice(1)).join(', ').replace(/, ([^,]*)$/, ' e $1')}`;
})();
(() => {
  const S = window.SITE;
  // projeto mais novo = maior `added` (AAAA-MM-DD) no data.js; empate = o que vem antes na lista.
  // Ele abre os destaques da home e ganha o selo "Novo projeto" (também no card em Projetos).
  const newest = S.projects.reduce((n, p) => (p.added || '') > (n.added || '') ? p : n, S.projects[0]);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- each page opens at the top; a link with #id (e.g. Contato) jumps straight to it ---------- */
  const nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
  if (nav.type !== 'back_forward') {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    let touched = false;
    const mark = () => { touched = true; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, mark, { once: true, passive: true }));
    const toStart = () => {
      if (touched) return;
      let el = null;
      try { const id = decodeURIComponent(location.hash.slice(1)); el = id && document.getElementById(id); } catch (e) {}
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    toStart();
    addEventListener('load', toStart, { once: true });
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${d}"/></svg>`;
  const ARROW_L = 'M15 5l-7 7 7 7', ARROW_R = 'M9 5l7 7-7 7', OUT = 'M5 19 19 5M9 5h10v10';
  // a slide is an image name (img/<name>.webp) or a video file (img/<name>.mp4, poster img/<name>.webp)
  // telas de app (m-/s-) e imagens horizontais (d-, marca, guias 16:9) entram inteiras, sem corte, numa moldura
  const fitOf = s => /apps\/[^/]+\/(m-|s-)/.test(s) ? 'phone' : /apps\/[^/]+\/(d-|marca)|deluccky\/(id|bio)-/.test(s) ? 'wide' : '';
  const media = (s, alt, lazy) => {
    const el = s.endsWith('.mp4')
      ? `<video src="img/${s}" poster="img/${s.replace(/\.mp4$/, '.webp')}" muted loop playsinline data-auto preload="none" aria-label="${alt}" width="1080" height="1350"></video>`
      : `<img src="img/${s}.webp" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async" width="1080" height="1350" draggable="false">`;
    const f = fitOf(s);
    return f ? `<span class="fit ${f}">${el}</span>` : el;
  };
  // looping videos only download and play while on screen
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px' }) : null;
  const watch = root => root.querySelectorAll('video[data-auto]').forEach(v => vio ? vio.observe(v) : (v.autoplay = true));

  // slides "grNN-k" formam um post (carrossel); slides soltos são a apresentação do projeto
  const groupsOf = c => {
    const deck = [], posts = [], by = {};
    c.slides.forEach(s => {
      const m = /^([a-z]+\d+)-(\d+)$/.exec(s);
      if (!m) return deck.push(s);
      if (!by[m[1]]) posts.push(by[m[1]] = { id: m[1], slides: [] });
      by[m[1]].slides.push(s);
    });
    posts.forEach((p, i) => { p.title = (c.posts || {})[p.id] || `Post ${String(i + 1).padStart(2, '0')}`; });
    return { deck, posts };
  };
  /* ---------- WhatsApp a um toque: "Falar comigo" abre a conversa citando o último case visto ---------- */
  const EN = window.BT_LANG === 'en';
  const WA = '<svg class="wa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.2c-.6 3.6 3.200 7.400 6.800 6.800l.4-1.700-2-1-.9.9c-1.200-.5-2-1.300-2.500-2.500l.9-.9-1-2z" fill="currentColor" stroke="none"/></svg>';
  const waLink = pt => `https://wa.me/${S.contact.whatsapp}?text=${encodeURIComponent(pt)}`;
  const lastSeen = {
    get() { try { return S.projects.find(p => p.id === sessionStorage.getItem('bt-last')); } catch (e) {} },
    set(p) { try { sessionStorage.setItem('bt-last', p.id); } catch (e) {} setTalk(p); }
  };
  // case aberto nesta página (app.html?a=, blocko.html, deluccky.html)
  const here = (() => {
    const f = location.pathname.split('/').pop();
    if (f === 'app.html') { const a = new URLSearchParams(location.search).get('a'); return S.projects.find(p => p.id === ((S.apps || {})[a] ? a : Object.keys(S.apps || {})[0])); }
    return f && S.projects.find(p => p.page === f);
  })();
  const talk = S.contact.whatsapp ? [...document.querySelectorAll('.cta .btns a.solid, [data-talk]')] : [];
  function setTalk(p) {
    talk.forEach(a => {
      a.href = waLink(p ? `Olá, Bruno! Vi o case ${p.name} no seu portfólio e quero conversar sobre um projeto.` : 'Olá, Bruno! Vi seu portfólio e quero conversar sobre um projeto.');
      a.target = '_blank'; a.rel = 'noopener';
      const ic = a.querySelector('svg:not(.wa)'); if (ic) ic.outerHTML = WA;
    });
  }
  // botão fixo do WhatsApp no canto de todas as páginas (dentro da ficha do case ele vai junto, ver openCase)
  const wpp = S.contact.whatsapp ? document.createElement('a') : null;
  if (wpp) {
    wpp.className = 'wpp'; wpp.href = 'sobre.html#contato'; wpp.setAttribute('aria-label', 'Falar comigo no WhatsApp');
    wpp.innerHTML = '<span aria-hidden="true">Falar comigo</span><svg class="wa" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
    document.body.append(wpp); talk.push(wpp);
    // no fim da página ele sobe junto com o rodapé, para não cobrir o texto
    const foot = document.querySelector('footer');
    const lift = () => { wpp.style.setProperty('--up', (foot ? Math.max(0, Math.round(innerHeight - foot.getBoundingClientRect().top)) : 0) + 'px'); };
    addEventListener('scroll', lift, { passive: true }); addEventListener('resize', lift); window.ResizeObserver && new ResizeObserver(lift).observe(document.body); lift();
  }
  if (here) lastSeen.set(here); else setTalk(lastSeen.get());
  addEventListener('pageshow', e => { if (e.persisted) here ? lastSeen.set(here) : setTalk(lastSeen.get()); });
  // videoteca: "Quero um Reel assim" também abre a conversa, já dizendo o que a pessoa quer
  if (S.contact.whatsapp) document.querySelectorAll('.vt-lib a[href^="sobre.html"][href$="#contato"]').forEach(a => {
    const t = a.textContent.replace(/[→\s]+$/, '').trim();
    a.href = waLink(EN ? `Hi Bruno! I saw your videos on your portfolio. ${t}.` : `Oi, Bruno! Vi seus vídeos no portfólio. ${t}.`);
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* ---------- depoimentos e resultados (Início) ---------- */
  (() => {
    const word = document.querySelector('.bala-w'), quotes = [...document.querySelectorAll('.say-q blockquote')], rows = [...document.querySelectorAll('.vw li:not(.vw-sub)')];
    if (reduce || !word && !rows.length) return;
    // "BALA" ganha os outros AAAAA conforme a pessoa rola
    const as = word ? (word.innerHTML = word.textContent.replace(/A(?=A*$)/g, '<s>A</s>'), [...word.querySelectorAll('s')].slice(1)) : [];
    // as falas se acendem palavra por palavra (o texto fica inteiro no HTML)
    const split = n => [...n.childNodes].forEach(c => {
      if (c.nodeType !== 3) return split(c);
      const f = document.createDocumentFragment();
      c.data.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const w = document.createElement('w'); w.textContent = t; f.append(w); });
      c.replaceWith(f);
    });
    const sets = quotes.map(q => { split(q); return [q, [...q.querySelectorAll('w')]]; });
    const step = (el, from, to) => { const y = el.getBoundingClientRect().top / innerHeight; return Math.min(1, Math.max(0, (from - y) / (from - to))); };
    const paint = () => {
      if (word) { const n = Math.round(step(word, .82, .38) * as.length); as.forEach((s, i) => s.classList.toggle('off', i >= n)); }
      sets.forEach(([q, ws]) => { const n = Math.ceil(step(q, .85, .3) * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); });
    };
    addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); paint();
    // números contam e as barras crescem uma vez
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target); e.target.classList.remove('pre');
      const b = e.target.querySelector('b'), end = b.textContent, n = +b.dataset.n, dec = (String(b.dataset.n).split('.')[1] || '').length, sep = /\d\.\d/.test(end) ? '.' : ',', t0 = performance.now();
      const unit = end.replace(/^[\d.,]+/, '');
      const tick = t => { const k = Math.min(1, (t - t0) / 1400), v = n * (1 - Math.pow(1 - k, 4)); b.textContent = k < 1 ? v.toFixed(dec).replace('.', sep) + unit : end; k < 1 && requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: .6 });
    rows.forEach(r => { r.classList.add('pre'); io.observe(r); });
  })();

  /* ---------- orçamento em 3 toques: a frase se completa e o terceiro toque abre o WhatsApp ---------- */
  (() => {
    const box = document.getElementById('orcamento');
    if (!box || !S.contact.whatsapp) return box && box.remove();
    const slots = [...box.querySelectorAll('.slot')], asks = [...box.querySelectorAll('.ask')], end = box.querySelector('.quote-end'), send = end.querySelector('a');
    send.insertAdjacentHTML('beforeend', ' ' + WA);
    const pick = [null, null, null];
    const link = () => waLink(EN
      ? `Hi Bruno! I saw your portfolio and would like a quote.\n\nI need: ${pick[0]}\nWhen: ${pick[1]}\nBusiness: ${pick[2]}`
      : `Oi, Bruno! Vi seu portfólio e quero um orçamento.\n\nPreciso de: ${pick[0]}\nPrazo: ${pick[1]}\nNegócio: ${pick[2]}`);
    const go = n => { // n = pergunta aberta (3 = frase completa)
      asks.forEach((a, i) => { a.classList.toggle('on', i === n); a.inert = i !== n; });
      slots.forEach((s, i) => { s.classList.toggle('now', i === n); s.classList.toggle('full', !!pick[i]); s.disabled = !pick[i] && i !== n; });
      end.hidden = n < 3; box.classList.toggle('done', n === 3);
      if (n === 3) send.href = link();
    };
    asks.forEach((a, i) => a.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      pick[i] = b.textContent.trim();
      a.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b));
      slots[i].innerHTML = `<span>${esc(pick[i])}</span>`; slots[i].setAttribute('aria-label', pick[i]);
      const next = pick.indexOf(null);
      go(next < 0 ? 3 : next);
      if (next < 0) { window.open(link(), '_blank', 'noopener'); send.focus({ preventScroll: true }); }
      else if (e.detail === 0) asks[next].querySelector('button').focus({ preventScroll: true }); // teclado: segue para a próxima pergunta
    }));
    slots.forEach((s, i) => s.addEventListener('click', () => go(i)));
    const names = slots.map(s => s.getAttribute('aria-label'));
    box.querySelector('[data-again]').addEventListener('click', () => {
      pick.fill(null); slots.forEach((s, i) => { s.innerHTML = ''; s.setAttribute('aria-label', names[i]); });
      asks.forEach(a => a.querySelectorAll('button').forEach(b => b.removeAttribute('aria-pressed'))); go(0);
    });
    go(0);
  })();

  /* ---------- feed que se monta: os nove posts voam e fecham a grade 3x3 conforme a rolagem ---------- */
  (() => {
    const sec = document.querySelector('.feedup');
    if (!sec) return;
    const grid = sec.querySelector('.feed-grid'), im = [...grid.children];
    // as imagens só baixam quando a seção está a uma tela de distância
    const near = new IntersectionObserver(e => {
      if (!e.some(x => x.isIntersecting)) return;
      near.disconnect(); im.forEach(i => { i.src = i.dataset.src; });
    }, { rootMargin: '100% 0px' });
    near.observe(sec);
    if (reduce) return;
    sec.classList.add('live');
    // de onde cada post sai (em larguras e alturas de tela), giro, tamanho e a vez dele de pousar
    const FROM = [[-.72, -.5, -28, 1.5, 2], [-.3, -.95, 18, 1.2, 5], [.42, -.8, 26, 1.7, 1], [-.95, .1, 22, 1.3, 7], [-.38, .75, -16, 2.1, 0], [.6, .12, -24, 1.4, 4], [-.7, .7, 30, 1.8, 3], [.1, 1, -20, 1.3, 8], [.5, .72, 16, 1.6, 6]];
    const back = t => { const c = 1.15, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
    let now = -1, want = 0, raf = 0;
    const draw = () => {
      const W = innerWidth, H = innerHeight;
      im.forEach((el, i) => {
        const [fx, fy, r, s, n] = FROM[i], t = Math.min(1, Math.max(0, (now - n * .062) / .5)), k = 1 - back(t);
        el.style.transform = t === 1 ? '' : `perspective(1200px) translate3d(${fx * W * k}px, ${fy * H * k}px, 0) rotate(${r * k}deg) rotateY(${r * 1.6 * k}deg) scale(${1 + (s - 1) * k})`;
        el.style.zIndex = t === 1 ? 0 : 9 - n;
      });
      grid.classList.toggle('shut', now > .985);
    };
    const tick = () => { now += (want - now) * .16; if (Math.abs(want - now) < .0008) now = want; draw(); raf = now === want ? 0 : requestAnimationFrame(tick); };
    const read = () => {
      const r = sec.getBoundingClientRect(), H = innerHeight;
      // começa quando a seção entra na tela e fecha um pouco antes de ela soltar
      want = Math.min(1, Math.max(0, (H * .75 - r.top) / (r.height - H + H * .75 - H * .3)));
      if (now < 0) { now = want; draw(); } else if (want !== now && !raf) raf = requestAnimationFrame(tick);
    };
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', () => { now = -1; read(); }); read();
  })();

  /* ---------- menu de cima: some ao descer, volta ao subir ---------- */
  (() => {
    const head = document.querySelector('header.top'), root = document.documentElement;
    if (!head) return;
    let last = scrollY, run = 0;
    const show = on => root.classList.toggle('nav-off', !on);
    addEventListener('scroll', () => {
      const y = Math.min(Math.max(0, scrollY), root.scrollHeight - innerHeight), d = y - last; last = y; // sem o elástico do iPhone
      if (y < 90) { run = 0; return show(true); }
      if (Math.abs(d) > innerHeight * .8) { run = 0; return; } // salto de link, não é rolagem
      run = Math.sign(d) === Math.sign(run) ? run + d : d;
      if (run > 12) show(false); else if (run < -8) show(true);
    }, { passive: true });
    head.addEventListener('focusin', () => show(true)); // quem navega pelo teclado sempre vê o menu
  })();

  /* ---------- menu do celular ---------- */
  (() => {
    const bar = document.querySelector('header.top .bar'), links = bar ? [...bar.querySelectorAll('nav a')] : [];
    if (!links.length || !window.HTMLDialogElement) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'menu-btn'; btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = 'Menu <i aria-hidden="true"></i>';
    (bar.querySelector('.bar-end') || bar.lastElementChild).append(btn);
    const m = document.createElement('dialog');
    m.className = 'mnav'; m.setAttribute('aria-label', 'Menu');
    m.innerHTML = `<div class="bar"><a href="index.html">Bruno <b>Travassos</b></a><button type="button" class="mnav-x">Fechar ${icon('M5 5l14 14M19 5 5 19')}</button></div>
      <nav class="mnav-links" aria-label="Páginas"></nav>
      <div class="mnav-end">${S.contact.whatsapp ? `<a class="btn solid" data-talk href="sobre.html#contato">Falar comigo ${WA}</a>` : ''}${S.contact.instagram ? `<a class="btn" href="https://www.instagram.com/${S.contact.instagram}/" target="_blank" rel="noopener">Instagram</a>` : ''}</div>`;
    document.body.append(m);
    const box = m.querySelector('nav');
    m.querySelectorAll('[data-talk]').forEach(a => talk.push(a));
    const close = now => {
      if (!m.open || m.classList.contains('out')) return;
      const end = () => { m.classList.remove('out'); m.close(); };
      if (now || reduce) return end();
      m.classList.add('out'); setTimeout(end, 300);
    };
    btn.addEventListener('click', () => {
      setTalk(here || lastSeen.get());
      box.innerHTML = links.map((a, i) => `<a href="${esc(a.getAttribute('href'))}"${a.getAttribute('aria-current') ? ' aria-current="page"' : ''} style="--i:${i}"><span>${esc(a.textContent)}</span></a>`).join('');
      m.classList.toggle('light', document.body.classList.contains('dark'));
      m.showModal();
    });
    m.addEventListener('cancel', e => { e.preventDefault(); close(); });
    m.addEventListener('click', e => { if (e.target.closest('.mnav-x')) close(); else if (e.target.closest('.mnav-links a')) close(true); });
    matchMedia('(min-width: 861px)').addEventListener('change', e => e.matches && close(true));
    addEventListener('pagehide', () => close(true));
  })();

  /* ---------- próximo projeto (fim de cada case), na ordem da página Projetos ---------- */
  const nextOf = p => S.projects[(S.projects.indexOf(p) + 1) % S.projects.length];
  const nextHtml = (n, inSheet) => {
    const stay = inSheet && !n.page;
    return `<${stay ? 'button type="button" data-next' : `a href="${n.page || 'projetos.html?p=' + n.id}"`} class="nextp-in" data-id="${n.id}">
        <span class="nextp-tx"><span class="eyebrow">Próximo projeto</span><span class="nm">${esc(n.name)}</span><span class="rl">${esc(n.role)}</span><span class="go">${icon('M4 12h16M13 5l7 7-7 7')}</span></span>
        <span class="nextp-pic"><img src="img/${n.slides[0]}.webp" alt="" loading="lazy" width="1080" height="1350"></span>
      </${stay ? 'button' : 'a'}>`;
  };
  if (here) {
    const sec = document.createElement('section');
    sec.className = 'wrap nextp'; sec.dataset.tone = 'dark'; sec.dataset.scene = 'work';
    sec.innerHTML = nextHtml(nextOf(here));
    document.querySelector('main').append(sec);
  }

  /* ---------- split headline letters ---------- */
  document.querySelectorAll('[data-split]').forEach(h => {
    const txt = h.textContent.trim();
    h.setAttribute('aria-label', txt); h.textContent = '';
    let i = 0;
    txt.split(' ').forEach((word, w) => {
      if (w) h.appendChild(document.createTextNode(' '));
      const ws = document.createElement('span'); ws.className = 'w'; ws.setAttribute('aria-hidden', 'true');
      [...word].forEach(ch => {
        const s = document.createElement('span');
        s.textContent = ch; s.style.animationDelay = (i++ * 0.04) + 's';
        ws.appendChild(s);
      });
      h.appendChild(ws);
    });
  });

  /* ---------- featured cases with carousels (home) ---------- */
  /* Início · Vídeos novos: prévia muda no hover (mouse), clique toca com som; só um vídeo por vez */
  const vids = [...document.querySelectorAll('.vid')];
  if (vids.length) {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const arm = v => { if (!v.src) v.src = v.dataset.src; };
    const stop = (el, keep) => { if (el === keep) return; const v = el.querySelector('video'); v.pause(); el.classList.remove('preview', 'playing'); v.controls = false; v.muted = true; };
    vids.forEach(el => {
      const v = el.querySelector('video');
      el.querySelector('.vid-play').addEventListener('click', () => {
        vids.forEach(o => stop(o, el));
        document.querySelectorAll('video').forEach(o => { if (o !== v && !o.paused && !o.muted) o.pause(); });
        arm(v);
        el.classList.remove('preview'); el.classList.add('playing');
        v.controls = true; v.muted = false; v.loop = false; v.currentTime = 0;
        v.play().catch(() => {});
        v.focus({ preventScroll: true });
      });
      v.addEventListener('ended', () => stop(el));
      if (fine && !reduce) {
        el.addEventListener('mouseenter', () => { if (el.classList.contains('playing')) return; arm(v); v.loop = true; v.play().then(() => { if (!el.classList.contains('playing')) el.classList.add('preview'); }).catch(() => {}); });
        el.addEventListener('mouseleave', () => { if (el.classList.contains('playing')) return; v.pause(); el.classList.remove('preview'); });
      }
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) { const el = e.target; if (el.classList.contains('playing')) { el.querySelector('video').pause(); } } }), { threshold: 0 });
      vids.forEach(el => io.observe(el));
    }
  }

  const featured = document.getElementById('featured');
  if (featured) {
    // carrossel da home: `home` no data.js, senão os slides (3+), senão capa + marca + telas do app
    const homeSlides = p => {
      if (p.home) return p.home;
      if ((p.slides || []).length >= 3) return p.slides;
      const a = (S.apps || {})[p.id], dir = `apps/${p.id}/`;
      if (!a) return p.slides || [];
      const ph = (a.phone || []).slice(0, 4).map(([f]) => dir + (f.startsWith('s-') ? f : 'm-' + f));
      const web = (a.web || []).slice(0, ph.length ? 2 : 5).map(([f]) => dir + 'd-' + f);
      return [p.slides[0], ...(a.brand ? [dir + a.brand] : []), ...ph, ...web];
    };
    const pool = S.projects.filter(p => p !== newest && homeSlides(p).length >= 3);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    pool.unshift(newest);
    featured.innerHTML = pool.slice(0, 3).map(p => `
      <article class="case" data-id="${p.id}">
        <div class="case-top">
          <div class="case-title">
            ${p === newest ? '<span class="new-badge"><i></i>Novo projeto</span>' : ''}
            <h3>${esc(p.name)}<small>${esc(p.role)}</small></h3>
            ${p.page
              ? `<a class="btn case-link magnet" href="${p.page}">Ver case completo ${icon(OUT)}</a>`
              : BT_LITE
                ? `<a class="btn case-link magnet" href="projetos.html?p=${p.id}">Ver projeto ${icon(OUT)}</a>`
                : `<button class="btn case-link magnet" type="button" data-open>Ver projeto ${icon(OUT)}</button>`}
          </div>
          <div>
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="carousel"></div>
      </article>`).join('');
    featured.addEventListener('click', e => {
      const b = e.target.closest('[data-open]');
      if (b) openProject(S.projects.find(p => p.id === b.closest('.case').dataset.id));
    });
    featured.querySelectorAll('.case').forEach(el => { const p = S.projects.find(p => p.id === el.dataset.id); carousel(el.querySelector('.carousel'), { ...p, slides: homeSlides(p) }); });
    const total = document.getElementById('total');
    if (total) total.textContent = S.projects.length;
  }

  /* ---------- ferramentas: entrada em cascata ---------- */
  const tools = document.querySelector('.tools');
  // a última célula ocupa o que sobra da última linha, para a grade fechar sempre alinhada
  if (tools) {
    const more = tools.querySelector('.tool-more'), n = tools.querySelectorAll('.tool').length;
    const cnt = tools.querySelector('[data-tools-count]'); if (cnt) cnt.textContent = n;
    const fill = () => {
      if (!more) return;
      const c = parseInt(getComputedStyle(tools).getPropertyValue('--cols')) || 8, r = n % c;
      more.hidden = r === 0; more.style.gridColumn = r ? `span ${c - r}` : '';
    };
    fill(); addEventListener('resize', fill);
  }
  if (tools && !reduce && 'IntersectionObserver' in window) {
    const cols = () => parseInt(getComputedStyle(tools).getPropertyValue('--cols')) || 8;
    [...tools.children].forEach((li, i) => li.style.setProperty('--i', i));
    const setDelay = () => { const c = cols(); [...tools.children].forEach((li, i) => li.style.setProperty('--d', ((i % c) + Math.floor(i / c)) * 0.06 + 's')); };
    setDelay(); addEventListener('resize', setDelay);
    tools.classList.add('pre');
    new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { tools.classList.add('on'); o.disconnect(); setTimeout(() => tools.classList.remove('pre', 'on'), 2800); } }), { threshold: .2 }).observe(tools);
  }

  // extra carousels placed by a page (case pages)
  document.querySelectorAll('[data-carousel]').forEach(h => {
    const c = S.projects.find(p => p.id === h.dataset.carousel) || (S.carousels || {})[h.dataset.carousel];
    if (c) carousel(h, c);
  });

  // stage = ficha do projeto: slides inteiros e centralizados, com miniaturas (img/mini) no lugar dos pontinhos
  const miniOf = s => 'img/mini/' + s.replace(/\.mp4$/, '').replace(/\//g, '_') + '.webp';
  function carousel(host, c, stage) {
    host.innerHTML = `
      <div class="rail" data-cursor tabindex="0" aria-label="Slides de ${esc(c.name)}">
        ${c.slides.map((s, i) => `<button class="slide" type="button" data-i="${i}" aria-label="Ampliar slide ${i + 1} de ${c.slides.length}">
          ${media(s, `${esc(c.name)}, slide ${i + 1}`, true)}
          <span class="n">${i + 1}/${c.slides.length}</span></button>`).join('')}
      </div>
      <div class="ctrl">
        ${stage ? `
        <div class="minis">${c.slides.map((s, i) => `<button type="button" data-go="${i}" aria-label="Ir para o slide ${i + 1}"><img src="${miniOf(s)}" alt="" decoding="async" draggable="false"></button>`).join('')}</div>` : `
        <div class="dots">${c.slides.map(() => '<i></i>').join('')}</div>
        <span class="hint">arraste e confira</span>`}
        <div class="arrows">
          <button type="button" class="prev" aria-label="Slide anterior">${icon(ARROW_L)}</button>
          <button type="button" class="next" aria-label="Próximo slide">${icon(ARROW_R)}</button>
        </div>
      </div>`;
    const rail = host.querySelector('.rail');
    watch(host);
    const dots = [...host.querySelectorAll('.dots i')];
    const step = () => rail.querySelector('.slide').getBoundingClientRect().width + 16;
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const idx = max <= 0 ? 0 : Math.round(rail.scrollLeft / max * (dots.length - 1));
      dots.forEach((d, i) => d.classList.toggle('on', i === idx));
      if (stage) syncMinis();
    };
    const strip = host.querySelector('.minis'), minis = strip ? [...strip.children] : [];
    let seen = -1;
    const syncMinis = () => { // acende as miniaturas dos slides que estão à vista e mantém a faixa acompanhando
      const s = step(), first = Math.round(rail.scrollLeft / s), per = Math.max(1, Math.round((rail.clientWidth + 16) / s)), key = first * 100 + per;
      if (key === seen) return; seen = key;
      minis.forEach((m, i) => { const on = i >= first && i < first + per; m.classList.toggle('on', on); on ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'); });
      host.classList.toggle('all', c.slides.length <= per);
      const f = minis[first], l = minis[Math.min(minis.length, first + per) - 1];
      if (f) strip.scrollTo({ left: (f.offsetLeft + l.offsetLeft + l.offsetWidth - strip.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    if (strip) {
      strip.addEventListener('error', e => { const i = minis.indexOf(e.target.parentNode); if (i > -1 && !e.target.dataset.full) { e.target.dataset.full = 1; e.target.src = `img/${c.slides[i].replace(/\.mp4$/, '')}.webp`; } }, true);
      strip.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) rail.scrollTo({ left: +b.dataset.go * step(), behavior: reduce ? 'auto' : 'smooth' }); });
      new ResizeObserver(() => { seen = -1; syncMinis(); }).observe(rail);
    }
    rail.addEventListener('scroll', sync, { passive: true }); sync();
    host.querySelector('.prev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
    host.querySelector('.next').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });

    let down = false, startX = 0, startL = 0, moved = 0;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = 0; startX = e.clientX; startL = rail.scrollLeft;
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) rail.classList.add('dragging');
      rail.scrollLeft = startL - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (rail.classList.contains('dragging')) {
        const keep = rail.scrollLeft; rail.classList.remove('dragging');
        rail.scrollLeft = keep;
        const s = step(); rail.scrollTo({ left: Math.round(keep / s) * s, behavior: 'smooth' });
      }
    });
    rail.addEventListener('click', e => {
      const b = e.target.closest('.slide');
      if (b && moved < 5) openLb(c, +b.dataset.i);
    });
  }

  /* ---------- all projects grid (projetos) ---------- */
  const grid = document.getElementById('grid');
  if (grid) {
    const filters = document.getElementById('filters');
    const cats = ['Todos', ...S.categories];
    const countOf = c => c === 'Todos' ? S.projects.length : S.projects.filter(p => p.category === c).length;
    let active = 'Todos';
    try { const h = decodeURIComponent(location.hash.slice(1)); if (cats.includes(h)) active = h; } catch (e) {}
    filters.innerHTML = cats.map(c => `<button type="button" data-c="${esc(c)}">${esc(c)}<span>${countOf(c)}</span></button>`).join('');
    const render = () => {
      filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === active));
      const list = S.projects.filter(p => active === 'Todos' || p.category === active);
      grid.innerHTML = list.length ? list.map(p => `
        <${p.page ? `a href="${p.page}"` : 'button type="button"'} class="card" data-id="${p.id}" data-cursor aria-label="${p.page ? 'Abrir o case' : 'Ver'} ${esc(p.name)}">
          <span class="pic">
            ${p.photo ? `<img class="face${p.photoLogo ? ' logo' : ''}" src="img/${p.photo}.webp" alt="" loading="lazy">` : ''}
            <img src="img/${p.slides[0]}.webp" alt="" loading="lazy" width="1080" height="1350">
            <span class="n">${p.page ? 'case completo' : (n => n ? n + (n > 1 ? ' posts' : ' post') : p.slides.length + ' slides')(groupsOf(p).posts.length)}</span>
            ${p === newest ? '<span class="new-badge"><i></i>Novo projeto</span>' : ''}
            ${p.photo ? `<span class="peek">${p.page ? 'abrir case' : 'ver capa'}</span>` : ''}
          </span>
          <span class="meta"><h3>${esc(p.name)}</h3><span class="cat">${esc(p.category)}</span><span>${esc(p.role)}</span></span>
        </${p.page ? 'a' : 'button'}>`).join('') : `<p class="empty">Ainda não há projetos de ${esc(active)} por aqui. Em breve.</p>`;
      const n = document.getElementById('total');
      if (n) n.textContent = String(list.length).padStart(2, '0');
    };
    filters.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { active = b.dataset.c; render(); } });
    grid.addEventListener('click', e => { const b = e.target.closest('button.card'); if (b) openProject(S.projects.find(p => p.id === b.dataset.id)); });
    render();
  }

  /* ---------- contacts (sobre) ---------- */
  const contacts = document.getElementById('contacts');
  if (contacts) {
    const c = S.contact;
    const rows = [
      { k: 'WhatsApp', v: c.whatsapp && '+' + c.whatsapp.replace(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/, '$1 $2 $3-$4'), href: c.whatsapp && `https://wa.me/${c.whatsapp}?text=${encodeURIComponent('Olá, Bruno! Vi seu portfólio e quero conversar sobre um projeto.')}` },
      { k: 'Instagram', v: c.instagram && '@' + c.instagram, href: c.instagram && `https://www.instagram.com/${c.instagram}/` },
      { k: 'LinkedIn', v: c.linkedin && c.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: c.linkedin },
      { k: 'Behance', v: c.behance && c.behance.replace(/^https?:\/\/(www\.)?/, ''), href: c.behance },
      { k: 'E-mail', v: c.email, copy: true }
    ];
    contacts.innerHTML = rows.map(r => {
      if (!r.v) return `<li><div class="off"><span class="k">${r.k}</span><span class="v">em breve</span><span></span></div></li>`;
      if (r.copy) return `<li><div class="copyrow"><span class="k">${r.k}</span><span class="v">${esc(r.v)}</span>
        <button class="copy" type="button" aria-label="Copiar e-mail" data-v="${esc(r.v)}">${icon('M9 9h10v10H9zM5 15V5h10')}</button></div></li>`;
      return `<li><a href="${esc(r.href)}" target="_blank" rel="noopener"><span class="k">${r.k}</span><span class="v">${esc(r.v)}</span><span class="ic">${icon(OUT)}</span></a></li>`;
    }).join('');
    contacts.addEventListener('click', e => {
      const b = e.target.closest('.copy'); if (!b) return;
      const done = () => { b.innerHTML = icon('M5 12l5 5 9-10'); setTimeout(() => { b.innerHTML = icon('M9 9h10v10H9zM5 15V5h10'); }, 1600); };
      const sel = () => { const r = document.createRange(); r.selectNodeContents(b.previousElementSibling); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
      try { navigator.clipboard.writeText(b.dataset.v).then(done, sel); } catch (err) { sel(); }
    });
  }

  /* ---------- lightbox ---------- */
  const lb = document.getElementById('lb'), lbRail = document.getElementById('lbRail'), lbCount = document.getElementById('lbCount'), lbCap = document.getElementById('lbCap');
  let lbN = 0;
  function openLb(c, i) {
    const pj = S.projects.find(p => p.id === c.id); if (pj && !here) lastSeen.set(pj);
    lbN = c.slides.length;
    lbCap.innerHTML = `<b>${esc(c.name)}</b><span>${esc(c.role)}${c.role.includes(c.category) ? '' : ' · ' + esc(c.category)}</span>`;
    lbRail.innerHTML = c.slides.map((s, k) => `<figure>${media(s, `${esc(c.name)}, slide ${k + 1}`, Math.abs(k - i) > 1)}</figure>`).join('');
    lb.classList.toggle('prova', c.slides[0].startsWith('prova/'));
    lb.showModal();
    watch(lbRail);
    lbRail.scrollLeft = i * lbRail.clientWidth;
    lbSync();
  }
  const lbIdx = () => Math.round(lbRail.scrollLeft / Math.max(1, lbRail.clientWidth));
  const lbSync = () => { lbCount.textContent = String(lbIdx() + 1).padStart(2, '0') + ' / ' + String(lbN).padStart(2, '0'); };
  if (lb) {
    lbRail.addEventListener('scroll', lbSync, { passive: true });
    const lbGo = d => lbRail.scrollTo({ left: Math.min(lbN - 1, Math.max(0, lbIdx() + d)) * lbRail.clientWidth, behavior: 'smooth' });
    lb.querySelector('.x').onclick = () => lb.close();
    lb.querySelector('.pv').onclick = () => lbGo(-1);
    lb.querySelector('.nx').onclick = () => lbGo(1);
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lbGo(1); if (e.key === 'ArrowLeft') lbGo(-1); });
    lb.addEventListener('click', e => { if (e.target.tagName === 'FIGURE') lb.close(); });
  }

  // prints dos depoimentos e resultados
  const prints = [...document.querySelectorAll('.print')];
  prints.forEach(b => b.addEventListener('click', () => {
    const set = prints.filter(x => x.closest('section') === b.closest('section')), wpp = !!b.closest('.say');
    openLb({ name: wpp ? 'Depoimentos' : 'Resultados', role: wpp ? 'WhatsApp' : 'Instagram', category: 'Prints originais', slides: set.map(x => 'prova/' + x.dataset.print) }, set.indexOf(b));
  }));
  // no celular os prints dos Reels abrem por um botão, em versão sem o vão entre o nome e o número
  document.querySelector('.provas-btn')?.addEventListener('click', () => openLb({ name: 'Resultados', role: 'Instagram', category: 'Prints originais', slides: [...document.querySelectorAll('.provas .print')].map(x => 'prova/' + x.dataset.print + '-m') }, 0));

  /* ---------- case sheet: projetos só de posts ----------
     Em vez de jogar todas as artes no lightbox, o case abre uma ficha: resumo, o carrossel
     de apresentação (slides soltos) e os posts publicados como capas (slides "grNN-k" viram
     um post). Clicar numa capa abre só aquele post no lightbox. */
  let cs = null;
  // logos animadas da ficha: clique toca do começo, com som; ao terminar, volta ao estado inicial
  const armFilms = root => {
    const els = [...root.querySelectorAll('.cs-film')], fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const rest = el => {
      const v = el.querySelector('video'); el.classList.remove('playing'); v.controls = false; v.muted = true; v.loop = true;
      if (v.hasAttribute('data-auto')) { v.currentTime = 0; v.play().catch(() => {}); vio && vio.observe(v); } else v.load();
    };
    els.forEach(el => {
      const v = el.querySelector('video');
      el.querySelector('[data-film]').addEventListener('click', () => {
        els.forEach(o => { if (o !== el && o.classList.contains('playing')) rest(o); });
        vio && vio.unobserve(v);
        el.classList.add('playing'); v.controls = true; v.muted = false; v.loop = false; v.currentTime = 0;
        v.play().catch(() => {}); v.focus({ preventScroll: true });
      });
      v.addEventListener('ended', () => rest(el));
      if (fine && !reduce && !v.hasAttribute('data-auto')) {
        el.addEventListener('mouseenter', () => { if (!el.classList.contains('playing')) v.play().catch(() => {}); });
        el.addEventListener('mouseleave', () => { if (!el.classList.contains('playing')) v.load(); });
      }
    });
  };
  function openCase(c) {
    if (!lb) return;
    const { deck: loose, posts } = groupsOf(c), deck = c.deck || loose; // `deck` no data.js = apresentação completa em 16:9
    if (!cs) {
      cs = document.createElement('dialog');
      cs.className = 'cs'; cs.setAttribute('aria-label', 'Case do projeto');
      document.body.appendChild(cs);
      cs.addEventListener('click', e => {
        if (e.target.closest('.cs-x')) return cs.close();
        if (e.target.closest('[data-next]')) return openCase(nextOf(cs._c));
        const b = e.target.closest('[data-post]');
        if (b) { const p = cs._posts[+b.dataset.post]; openLb({ ...cs._c, name: `${cs._c.name} · ${p.title}`, slides: p.slides }, 0); }
      });
      cs.addEventListener('close', () => { if (wpp) document.body.append(wpp); cs.querySelectorAll('video').forEach(v => { vio && vio.unobserve(v); v.pause(); }); cs.innerHTML = ''; });
    }
    if (cs.open) cs.querySelectorAll('video').forEach(v => { vio && vio.unobserve(v); v.pause(); });
    cs._c = c; cs._posts = posts; lastSeen.set(c);
    const films = c.films || [], arts = c.slides.length, wa = S.contact && S.contact.whatsapp;
    const stats = [deck.length && [deck.length, deck.length > 1 ? 'slides de apresentação' : 'slide de apresentação'],
      posts.length && [posts.length, posts.length > 1 ? 'posts publicados' : 'post publicado'],
      posts.length && [arts, 'artes no total'],
      films.length && [films.length, films.length > 1 ? 'logos animadas' : 'logo animada']].filter(Boolean);
    cs.innerHTML = `
      <div class="cs-top"><span>BRUNO <b>TRAVASSOS</b></span><span class="cs-crumb">Case · ${esc(c.category)}</span>
        <button class="cs-x" type="button" aria-label="Fechar o case">${icon('M6 6l12 12M18 6 6 18')}</button></div>
      <div class="cs-in${c.deck ? ' cs-wide' : ''}">
        <header class="cs-head"><h2>${esc(c.name)}</h2><p class="cs-role">${esc(c.role)}</p></header>
        ${deck.length ? `<div class="carousel cs-deck"></div>` : ''}
        <section class="cs-about">
          <p>${esc(c.summary)}</p>
          <div><div class="tags">${c.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
            <dl class="cs-stats">${stats.map(([n, k]) => `<div><dt>${String(n).padStart(2, '0')}</dt><dd>${k}</dd></div>`).join('')}</dl>
            ${c.deckPdf ? `<a class="btn cs-pdf" href="${esc(c.deckPdf)}" target="_blank" rel="noopener">Abrir em PDF ${icon(OUT)}</a>` : ''}</div>
        </section>
        ${films.length ? `<section class="cs-sec"><h3 class="cs-h">Logo animada <span>clique para ver com som</span></h3>
          <ul class="cs-films">${films.map((f, i) => `
            <li class="cs-film"><div class="cs-film-m">
              <video src="img/${f.src}.mp4" poster="img/${f.src}.webp" muted loop playsinline preload="none"${i || reduce ? '' : ' data-auto'} width="1920" height="1080" aria-label="${esc(f.name)}"></video>
              <button type="button" class="vid-play" data-film aria-label="Assistir ${esc(f.name)} com som"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></button>
              <time>${f.time}</time></div>
              <h4>${esc(f.name)}</h4><p>${esc(f.note)}</p></li>`).join('')}</ul></section>` : ''}
        ${posts.length ? `<section class="cs-sec"><h3 class="cs-h">Posts publicados <span>clique em um post para ver o carrossel</span></h3>
          <div class="cs-posts">${posts.map((p, i) => `
            <button class="cs-post" type="button" data-post="${i}" aria-label="Ver o post ${esc(p.title)}, ${p.slides.length} slides">
              <span class="cs-cover">${media(p.slides[0], esc(p.title), true)}
                <span class="cs-multi">${icon('M8 8h12v12H8zM4 16V4h12')}${p.slides.length}</span>
                <span class="cs-open">ver post</span></span>
              <span class="cs-pt"><i>${String(i + 1).padStart(2, '0')}</i>${esc(p.title)}</span>
            </button>`).join('')}</div></section>` : ''}
        <section class="cs-end">
          <p>O próximo projeto pode ser o seu!</p>
          <div class="btns">
            ${wa ? `<a class="btn solid" href="https://wa.me/${wa}?text=${encodeURIComponent('Olá, Bruno! Vi o case ' + c.name + ' no seu portfólio e quero conversar sobre um projeto.')}" target="_blank" rel="noopener">Quero um projeto assim ${icon(OUT)}</a>` : ''}
            <button class="btn cs-x" type="button">Voltar aos projetos</button>
          </div>
        </section>
        <div class="nextp">${nextHtml(nextOf(c), true)}</div>
      </div>`;
    const deckHost = cs.querySelector('.cs-deck');
    if (wpp) cs.append(wpp);
    if (!cs.open) cs.showModal();
    if (deckHost) carousel(deckHost, { ...c, slides: deck }, true);
    watch(cs); armFilms(cs);
    cs.scrollTop = 0;
  }
  // projetos sem página própria abrem a ficha; o resto continua no lightbox
  const openProject = c => c.page ? (location.href = c.page) : openCase(c);

  /* Capa que vira página: a capa clicada cresce até a tela toda e pousa no topo do case (ícone do app, trevo, primeiro slide da ficha;
     sem alvo visível, sobe como cortina). Entre páginas, o <script> do <head> de projetos/app/blocko/deluccky recria a capa cheia (bt-fly). */
  const fly = (() => {
    const root = document.documentElement;
    const wait = (p, ms) => Promise.race([Promise.resolve(p).catch(() => {}), new Promise(r => setTimeout(r, ms))]);
    // Moldura (clip-path) e imagem (transform) mudam no mesmo quadro, em JS: em CSS cada uma roda numa thread e elas desencontram.
    const ease = t => { let a = 0, b = 1, u; for (let i = 0; i < 18; i++) { u = (a + b) / 2; 3 * u * (1 - u) * (1 - u) * .65 + 3 * u * u * (1 - u) * .2 + u * u * u < t ? a = u : b = u; } return 3 * u * u * (1 - u) + u * u * u; };
    let skip = false;
    const tween = (ms, draw) => new Promise(done => {
      let run = 0, last = 0, first = 0; skip = false; draw(0);
      const tick = now => { // passo de no máximo 50 ms: se a página engasgar, a animação espera em vez de pular (até o dobro do tempo)
        first = first || now; if (last) run += Math.min(50, now - last); last = now;
        if (now - first > ms * 2) skip = true;
        const t = skip ? 1 : Math.min(1, run / ms); draw(t);
        t < 1 ? requestAnimationFrame(tick) : done();
      };
      requestAnimationFrame(tick);
    });
    const mix = (a, b, t) => a + (b - a) * t;
    // k = 0: moldura no retângulo r; k = 1: tela cheia
    const frameAt = (ov, r, rad, k) => { ov.style.clipPath = `inset(${mix(r.top, 0, k)}px ${mix(ov.offsetWidth - r.right, 0, k)}px ${mix(ov.offsetHeight - r.bottom, 0, k)}px ${mix(r.left, 0, k)}px round ${mix(rad, 0, k)}px)`; };
    // imagem do tamanho cheio até cobrir r com a proporção ar
    const imgAt = (el, r, ar, y, k) => {
      const W = el.offsetWidth, L = el.offsetLeft, T = el.offsetTop, w = Math.max(r.width, r.height * ar);
      const s = mix(w / W, 1, k), x = mix(r.left + (r.width - w) / 2, L, k), t = mix(r.top + (r.height - w / ar) * y, T, k);
      el.style.transform = `translate(${x - L}px, ${t - T}px) scale(${s})`;
    };
    const radius = (el, r) => { const v = getComputedStyle(el).borderTopLeftRadius; return v.includes('%') ? parseFloat(v) / 100 * r.width : parseFloat(v) || 0; };
    const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
    const layer = (ov, src) => { const i = new Image(); i.alt = ''; i.decoding = 'sync'; i.src = src; ov.append(i); return i; };
    const shown = r => r.width > 0 && r.bottom > 90 && r.top < innerHeight - 40 && r.right > 20 && r.left < innerWidth - 20;
    let busy = false;
    const clean = () => { busy = false; document.querySelectorAll('.fly').forEach(o => o.remove()); root.classList.remove('fly-in', 'fly-hold', 'fly-out'); };

    // o que aparece na tela cheia: a primeira foto do card (logo em cores ou retrato em P&B); o preview só entra se não houver foto
    const front = p => ({ src: `img/${p.photo || p.slides[0]}.webp`, bw: !!p.photo && !p.photoLogo, id: p.id, at: (S.open || {})[p.id] });
    // arte + fundo continuado, posicionados pelo CSS (.fly-art). O <script> do <head> das páginas de case monta a mesma coisa
    const dress = (ov, f) => {
      const art = document.createElement('div'), at = f.at || [.5, .5, 1, 1, 1];
      ov.classList.toggle('bw', !!f.bw); art.className = 'fly-art ' + ['logo', 'foto', 'arte'][at[4] | 0];
      ['--cx', '--cy', '--w', '--h'].forEach((k, i) => art.style.setProperty(k, at[i]));
      ov.append(art);
      const ext = layer(art, `img/abre/${f.id}.webp`), big = layer(art, f.src);
      ext.className = 'ext'; ext.onerror = () => ext.remove(); big.className = 'art';
      return { art, big, ext };
    };

    const grow = async (from, face, f, host) => { // from: moldura clicada; face: a imagem que está à vista nela
      const ov = document.createElement('div'); ov.className = 'fly'; ov.setAttribute('aria-hidden', 'true'); ov.style.visibility = 'hidden';
      const { art, big, ext } = dress(ov, f), look = face && face.currentSrc ? layer(art, face.currentSrc) : null; // look: o que já estava à vista, some no caminho
      if (look) look.className = 'look';
      host.append(ov);
      await wait(Promise.all([big.decode(), ext.decode().catch(() => {})]), 400);
      const r = from.getBoundingClientRect(), rad = radius(from, r), y = face ? 0 : .5;
      if (look) Object.assign(look.style, { objectFit: 'cover', objectPosition: getComputedStyle(face).objectPosition, filter: getComputedStyle(face).filter });
      ov.style.visibility = ''; root.classList.add('fly-out'); // o 3D descansa enquanto a capa cresce
      await tween(520, t => {
        const k = ease(t);
        frameAt(ov, r, rad, k); imgAt(art, r, .8, y, k);
        if (look) look.style.opacity = 1 - ramp(t, 0, .35);
      });
      return ov;
    };

    const land = async (ov, target) => {
      const art = ov.querySelector('.fly-art'), big = art.querySelector('.art'), pic = target && (target.matches('img') ? target : target.querySelector('img'));
      ov.style.animation = 'none'; root.classList.remove('fly-out');
      if (pic) { pic.loading = 'eager'; await wait(Promise.all([document.fonts && document.fonts.ready, pic.decode()]), 700); }
      const r = target && target.getBoundingClientRect();
      setTimeout(() => root.classList.remove('fly-hold'), 330);
      const end = () => { skip = true; };
      addEventListener('wheel', end, { once: true, passive: true }); addEventListener('touchmove', end, { once: true, passive: true });
      if (r && shown(r) && innerHeight - r.top > Math.min(160, r.height * .4)) {
        const rad = radius(target, r), ar = r.width / r.height;
        const at = pic ? parseFloat(getComputedStyle(pic).objectPosition.split(' ')[1]) / 100 : .5;
        let ic = null;
        if (pic && pic.currentSrc !== big.src) {
          const W = Math.max(innerWidth, innerHeight * ar), ps = getComputedStyle(pic); ic = layer(ov, pic.currentSrc);
          Object.assign(ic.style, { width: W + 'px', height: W / ar + 'px', left: (innerWidth - W) / 2 + 'px', top: (innerHeight - W / ar) / 2 + 'px', objectFit: ps.objectFit, objectPosition: ps.objectPosition });
        }
        target.style.visibility = 'hidden';
        await tween(720, t => {
          const k = 1 - ease(t);
          frameAt(ov, r, rad, k); imgAt(art, r, .8, ic ? .5 : at, k);
          if (ic) { imgAt(ic, r, ar, .5, k); ic.style.opacity = ramp(t, .2, .38); }
        });
      } else {
        await tween(720, t => { const k = ease(t) * 100; ov.style.clipPath = `inset(0% 0% ${k}% 0%)`; art.style.transform = `translateY(${-k * .18}%)`; });
      }
      root.classList.add('fly-done'); if (target) target.style.visibility = '';
      clean();
    };

    const sheet = async (ov, p) => { // abre a ficha por baixo da capa cheia
      if (cs) cs.classList.add('fly-to');
      openCase(p); cs.classList.add('fly-to'); cs.append(ov);
      await land(ov, cs.querySelector('.cs-deck .slide'));
    };

    // de onde a capa sai: a moldura e a imagem à vista
    const origin = (el, p) => {
      if (el.matches('.card')) {
        const pic = el.querySelector('.pic'), face = pic.querySelector('.face'), open = el.matches(':hover') && matchMedia('(hover: hover)').matches || el.matches(':focus-visible');
        return [pic, face && !open ? face : pic.querySelector('img:not(.face)')];
      }
      if (el.matches('.nextp-in')) return [el.querySelector('.nextp-pic'), el.querySelector('.nextp-pic img')];
      const all = [...el.closest('.case').querySelectorAll('.slide')].filter(s => { const r = s.getBoundingClientRect(); return shown(r) && r.left > -r.width / 2 && s.querySelector('img'); });
      const s = all.find(s => s.querySelector('img').src.endsWith('/' + p.slides[0] + '.webp')) || all[0];
      return s ? [s, s.querySelector('img')] : [el, null];
    };
    const LINKS = '.card[data-id], .case-link, .nextp-in';
    const find = t => { const el = t.closest && t.closest(LINKS), id = el && (el.dataset.id || el.closest('[data-id]').dataset.id); return el && [el, S.projects.find(p => p.id === id)]; };

    if (!reduce && !BT_LITE) {
      document.addEventListener('click', async e => {
        const hit = find(e.target);
        if (!hit || !hit[1] || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || hit[0].target === '_blank') return;
        const [el, p] = hit, stay = !p.page && el.matches('button') && lb;
        e.preventDefault(); e.stopPropagation();
        if (busy) return;
        busy = true;
        const f = front(p), href = el.href || p.page, [from, face] = origin(el, p);
        let ov;
        try { ov = await grow(from, face, f, cs && cs.open ? cs : root); } catch (_) {}
        if (stay) return ov ? sheet(ov, p) : (clean(), openCase(p));
        try { if (ov) sessionStorage.setItem('bt-fly', JSON.stringify({ ...f, t: Date.now() })); } catch (_) {}
        location.href = href;
        setTimeout(clean, 6000); // a página não abriu: devolve a tela
      }, true);
      // adianta a página e a capa quando o mouse ou o dedo chega
      const ready = new Set();
      const warm = e => {
        const hit = find(e.target); if (!hit || !hit[1] || ready.has(hit[1].id)) return;
        ready.add(hit[1].id); new Image().src = front(hit[1]).src; new Image().src = `img/abre/${hit[1].id}.webp`;
        if (hit[0].href) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = hit[0].href; document.head.append(l); }
      };
      document.addEventListener('pointerover', warm, { passive: true }); document.addEventListener('pointerdown', warm, { passive: true });
    }
    addEventListener('pageshow', e => { if (e.persisted) clean(); });
    const arrive = p => {
      const ov = document.querySelector('.fly'); if (!ov) return false;
      if (p) sheet(ov, p); else land(ov, document.querySelector('.ap-icon, .dl-clover'));
      return true;
    };
    return { arrive };
  })();

  // ?p=<id> abre direto a ficha do projeto (link vindo da videoteca)
  { const qp = new URLSearchParams(location.search).get('p'); const qc = qp && S.projects.find(p => p.id === qp); if (!(qc && !qc.page && fly.arrive(qc)) && qc) openProject(qc); else if (!qc) fly.arrive(); }

  watch(document);
  lb && lb.addEventListener('close', () => { lbRail.querySelectorAll('video').forEach(v => { vio && vio.unobserve(v); v.pause(); }); lbRail.innerHTML = ''; });

  /* ---------- tone switching (light / graphite slides) ---------- */
  const toned = [...document.querySelectorAll('[data-tone]')];
  let scene = document.body.dataset.scene || 'hero';
  const pick = () => {
    const mid = innerHeight * 0.5;
    for (const el of toned) {
      const r = el.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) {
        document.body.classList.toggle('dark', el.dataset.tone === 'dark');
        if (el.dataset.scene) scene = el.dataset.scene;
        break;
      }
    }
  };
  addEventListener('scroll', pick, { passive: true }); pick();

  /* ---------- nav scrollspy (Sobre ↔ Contato on the same page) ---------- */
  const navLinks = [...document.querySelectorAll('.bar nav a')];
  const pageLink = navLinks.find(a => a.getAttribute('aria-current') === 'page');
  const spies = navLinks.map(a => {
    const [file, id] = a.getAttribute('href').split('#');
    const el = id && pageLink && file === pageLink.getAttribute('href') && document.getElementById(id);
    return el ? { a, el } : null;
  }).filter(Boolean);
  if (spies.length) {
    const spy = () => {
      const line = innerHeight * 0.4;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const hit = spies.filter(s => atEnd || s.el.getBoundingClientRect().top <= line).pop();
      const cur = hit ? hit.a : pageLink;
      navLinks.forEach(a => a === cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    };
    addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();
  }

  /* ---------- cursor + magnetic buttons ---------- */
  const cur = document.querySelector('.cursor');
  // the custom cursor only exists on devices with a real mouse (hidden by CSS elsewhere)
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, curRaf = 0;
  const curLoop = () => {
    cx += (tx - cx) * .2; cy += (ty - cy) * .2;
    // close enough: snap to the target and stop until the mouse moves again
    if (Math.abs(tx - cx) < .1 && Math.abs(ty - cy) < .1) { cx = tx; cy = ty; curRaf = 0; }
    else curRaf = requestAnimationFrame(curLoop);
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
  };
  cur.style.transform = `translate(${cx}px, ${cy}px)`;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !fine.matches) return;
    tx = e.clientX; ty = e.clientY;
    const t = e.target.closest('[data-cursor]');
    cur.classList.toggle('big', !!t);
    cur.firstElementChild.textContent = t && t.classList.contains('card') ? 'ver' : 'arraste';
    if (!curRaf) curRaf = requestAnimationFrame(curLoop);
  }, { passive: true });
  document.querySelectorAll('.magnet').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* ---------- chrome objects ---------- */
  if (!window.THREE) return;
  const canvas = document.getElementById('stage');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const sc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
  cam.position.z = 12;

  // studio environment: dark room with bright softbox stripes = the black/white chrome of the posts
  const ec = document.createElement('canvas'); ec.width = 1024; ec.height = 512;
  const g = ec.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, '#d9d9d9'); grd.addColorStop(.35, '#2a2a2a'); grd.addColorStop(.55, '#0d0d0d'); grd.addColorStop(1, '#4a4a4a');
  g.fillStyle = grd; g.fillRect(0, 0, 1024, 512);
  g.filter = 'blur(5px)'; g.fillStyle = '#ffffff';
  [[0, 150, 1024, 16], [0, 196, 1024, 6], [120, 60, 160, 260], [620, 40, 90, 300], [820, 120, 60, 200], [0, 300, 1024, 10]]
    .forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
  g.filter = 'blur(18px)'; g.fillStyle = '#9a9a9a'; g.fillRect(380, 330, 220, 120);
  const etex = new THREE.CanvasTexture(ec);
  etex.mapping = THREE.EquirectangularReflectionMapping; etex.encoding = THREE.sRGBEncoding;
  const pmrem = new THREE.PMREMGenerator(renderer);
  sc.environment = pmrem.fromEquirectangular(etex).texture;
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: .07 });

  /* Início: espelho de verdade. O cromado reflete as capas dos projetos (img/hero-obras.webp, 7 x 2 capas), que correm
     pelas voltas da mola; fora da abertura ele volta ao estúdio em preto e branco. Precisa de WebGL2; sem ele fica o cromado comum. */
  const mirror = document.querySelector('.hero') && renderer.capabilities.isWebGL2 ? new THREE.ShaderMaterial({
    uniforms: { studio: { value: etex }, works: { value: null }, amt: { value: 0 }, shift: { value: 0 }, lay: { value: 1 }, ring: { value: new THREE.Matrix3() } },
    vertexShader: `attribute float run; varying float along; varying vec3 n, p; // run = posição ao longo da mola (0 a 1)
      void main() { along = run; n = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D studio, works; uniform float amt, shift, lay; uniform mat3 ring; varying float along; varying vec3 n, p;
      const float SEEN = 5., QUEUE = -10.; // capas em volta da peça ao mesmo tempo; quanto a fila avança de uma ponta à outra
      void main() {
        vec3 v = normalize(p - cameraPosition), N = normalize(n), d = reflect(v, N);
        vec3 c = texture2D(studio, vec2(atan(d.x, d.z) / 6.2831853 + .5, asin(clamp(d.y, -1., 1.)) / 3.14159265 + .5), -20.).rgb;
        d = ring * d; // o anel de capas acompanha a inclinação da mola
        float a = atan(d.x, d.z) / 6.2831853, y = asin(clamp(d.y, -1., 1.)) / 3.14159265;
        // derivadas sem o salto da emenda atrás da peça
        float a2 = fract(a + 1.) - .5; vec2 g1 = vec2(dFdx(a), dFdy(a)), g2 = vec2(dFdx(a2), dFdy(a2));
        vec2 ga = abs(g1.x) + abs(g1.y) < abs(g2.x) + abs(g2.y) ? g1 : g2, gy = vec2(dFdx(y), dFdy(y));
        c = smoothstep(.02, .98, c);
        if (amt > 0.) {
          float s = a * SEEN + along * QUEUE + shift, k = mod(floor(s), 14.), H = (lay > .5 ? 1.12 : 1.25) / SEEN * 2. * .94, fy = length(gy), fs;
          vec2 gs = ga * SEEN + vec2(dFdx(along), dFdy(along)) * QUEUE; fs = length(gs);
          vec2 q = vec2((fract(s) - .5) / .94 + .5, y / H + .5);
          float rim = abs(y) - H * .5;
          vec3 w = c * mix(.12, 1.15, smoothstep(.02, .24, rim));                                // cromado em volta das capas
          w = mix(w, vec3(1.), (1. - smoothstep(.005, .005 + fy + .004, abs(rim - .03))) * (1. - smoothstep(.02, .06, fy))); // fio de luz
          vec2 e = min(q, 1. - q) / max(vec2(fs, fy / H), .0001); // bordas das capas sem serrilhado
          float inside = clamp(min(e.x, e.y) + .5, 0., 1.);
          if (inside > 0.) {
            vec2 cell = vec2(mod(k, 7.), 1. - floor(k / 7.)), sz = vec2(1. / 7., .5), gx = vec2(gs.x, gy.x / H), gz = vec2(gs.y, gy.y / H);
            if (lay > .5) { q = vec2(1. - q.y, q.x); gx = vec2(-gx.y, gx.x); gz = vec2(-gz.y, gz.x); } // mola deitada: capas em pé
            w = mix(w, textureGrad(works, (cell + clamp(q, .006, .994)) * sz, gx * sz, gz * sz).rgb, inside);
          }
          c = mix(c, w, amt);
        }
        float f = pow(1. - max(dot(-v, N), 0.), 4.);
        gl_FragColor = vec4(mix(c, vec3(1.), f * .3), 1.);
      }`
  }) : null;
  let worksOn = 0;
  if (mirror) {
    etex.wrapS = THREE.RepeatWrapping;
    const load = () => new THREE.TextureLoader().load('img/hero-obras.webp', t => {
      t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      mirror.uniforms.works.value = t; worksOn = 1; if (reduce) frame();
    });
    document.readyState === 'complete' ? load() : addEventListener('load', load, { once: true });
  }

  class Helix extends THREE.Curve {
    getPoint(t, out = new THREE.Vector3()) {
      const a = t * Math.PI * 2 * (mirror ? 3.6 : 5.5);
      return out.set(Math.cos(a) * 1.25, (t - .5) * 5.4, Math.sin(a) * 1.25);
    }
  }
  const spring = new THREE.Group();
  const skin = mirror || mat, fat = mirror ? .46 : .3; // no Início a mola é mais grossa, para as capas serem reconhecíveis
  const run = (g, v) => { g.setAttribute('run', new THREE.BufferAttribute(Float32Array.from({ length: g.attributes.position.count }, (_, i) => v === undefined ? g.attributes.uv.getX(i) : v), 1)); return g; };
  spring.add(new THREE.Mesh(run(new THREE.TubeGeometry(new Helix(), 280, fat, mirror ? 32 : 18, false)), skin));
  const cap = new THREE.SphereGeometry(fat, mirror ? 32 : 20, mirror ? 20 : 10), hx = new Helix();
  [0, 1].forEach(t => { const m = new THREE.Mesh(run(cap.clone(), t), skin); m.position.copy(hx.getPoint(t)); spring.add(m); });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, .44, 160, 26, 2, 3), skin); run(knot.geometry, 0);
  const arm = new THREE.Group(); // inclina a mola: em pé nas seções, deitada na abertura
  arm.add(spring); sc.add(arm, knot);

  // positions per section, in "desktop" units (half width ≈ 6.7): [x, y, scale]
  const P = {
    hero:     { s: [5.6, -.1, .72], k: [-6.6, -3.3, .62] },
    work:     { s: [8.8, 2.8, .7],  k: [-8.6, -3.3, .7] },
    services: { s: [6.6, -.8, .7],  k: [-8.9, 3.6, .6] },
    grid:     { s: [7.9, 3.0, .6],  k: [5.4, 2.2, .45] },
    about:    { s: [-7.4, -2.6, .6], k: [7.6, 3.4, .5] },
    contact:  { s: [8.6, -2.2, .7], k: [-8.6, 2.8, .55] },
    cta:      { s: [-5.8, .2, .75], k: [-2.6, -3.6, .45] },
    // Início: mola deitada, com as capas refletidas (tilt = inclinação)
    open:     { s: [3.35, -1.6, .85], k: [-10.5, -4, .6], tilt: 1.44 },
    openM:    { s: [.5, -2.9, 1.5],   k: [12, -4, .6], tilt: 1.44 },
    ctaM:     { s: [8.5, .6, .8],   k: [2.7, -1.9, .8] }
  };
  /* As peças desviam do texto: a posição de cada seção é só o ponto de partida. A cada instante mede o texto visível
     que fica direto sobre o fundo e procura o lugar livre mais próximo (fora da tela também vale). */
  const main = document.querySelector('main');
  let texts = null, stale = false, listedAt = 0;
  main && new MutationObserver(() => { stale = true; }).observe(main, { childList: true, subtree: true });
  const collect = () => {
    const out = new Set(), solid = new Map();
    // texto dentro de cartão, foto ou botão cheio já esconde o 3D que passa atrás
    const covered = el => {
      if (!el || el === main || el === document.body) return false;
      if (solid.has(el)) return solid.get(el);
      const c = getComputedStyle(el), m = /rgba?\(([^)]+)\)/.exec(c.backgroundColor), a = m ? m[1].split(',') : [];
      const v = (a.length === 3 || +a[3] > .85) || covered(el.parentElement);
      solid.set(el, v); return v;
    };
    [main, document.querySelector('footer')].forEach(r => {
      if (!r) return;
      const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
      let n; while ((n = w.nextNode())) {
        if (!n.nodeValue.trim()) continue;
        const el = n.parentElement.closest('[data-split]') || n.parentElement;
        if (!out.has(el) && !el.closest('.marquee, script, style') && !covered(el)) out.add(el);
      }
    });
    return [...out];
  };
  const range = document.createRange();
  const PAD = 16;
  const obstacles = () => {
    if (!texts || (stale && performance.now() - listedAt > 1200)) { texts = collect(); stale = false; listedAt = performance.now(); }
    const H = innerHeight, r = [];
    for (const el of texts) {
      const b = el.getBoundingClientRect();
      if (!b.width || b.bottom < -80 || b.top > H + 80) continue;
      range.selectNodeContents(el);
      const t = range.getBoundingClientRect();
      if (t.width) r.push([t.left - PAD, t.top - PAD, t.right + PAD, t.bottom + PAD]);
    }
    return r;
  };
  // meia largura e meia altura de cada peça (unidades da cena, escala 1)
  const HALF = { s: [2.3, 3.45], k: [2.1, 2.1] };
  const spots = []; // deslocamentos possíveis, do mais perto para o mais longe
  for (let i = -48; i <= 48; i++) for (let j = -24; j <= 24; j++) spots.push([i, j, Math.hypot(i, j)]);
  spots.sort((a, b) => a[2] - b[2]);
  const free = (cx, cy, hw, hh, obs) => {
    for (const o of obs) if (cx + hw > o[0] && cx - hw < o[2] && cy + hh > o[1] && cy - hh < o[3]) return false;
    return true;
  };
  // devolve o alvo [x, y] em unidades da cena
  const dodge = (key, bx, by, scl, obs, now, tilt) => {
    const u = innerHeight / 7.567, W = innerWidth, H = innerHeight;
    const px = W / 2 + bx * u, py = H / 2 - by * u, tl = key === 's' && mirror, sn = Math.abs(Math.sin(tilt)), cs = Math.abs(Math.cos(tilt));
    const hw = (tl ? 1.8 * cs + 3.25 * sn : HALF[key][0]) * scl * u, hh = (tl ? 3.25 * cs + 1.8 * sn : HALF[key][1]) * scl * u;
    const st = Math.max(20, W / 48), nx = now && W / 2 + now[0] * u, ny = now && H / 2 - now[1] * u;
    let best = null, cost = Infinity;
    for (const [i, j, d] of spots) {
      if (d * st >= cost) break;
      const x = px + i * st, y = py + j * st;
      const c = d * st + (now ? .35 * Math.hypot(x - nx, y - ny) : 0);
      if (c < cost && free(x, y, hw, hh, obs)) { cost = c; best = [x, y]; }
    }
    if (!best) best = [px < W / 2 ? -hw - 40 : W + hw + 40, py];
    obs.push([best[0] - hw, best[1] - hh, best[0] + hw, best[1] + hh]);
    return [(best[0] - W / 2) / u, (H / 2 - best[1]) / u];
  };
  if (mirror) { P.hero = P.open; P.heroM = P.openM; }
  const start = (innerWidth < innerHeight && P[scene + 'M']) || P[scene] || P.hero;
  const cur3 = { s: start.s[2], k: start.k[2], tilt: start.tilt || -.25 };
  const pos = { s: null, k: null }, goal = { s: null, k: null };
  let seen = '', seenAt = 0;
  let aspect = 1, mx = 0, my = 0, lastY = scrollY, vel = 0;
  const resize = () => {
    const w = innerWidth, hgt = innerHeight;
    renderer.setSize(w, hgt, false); cam.aspect = w / hgt; cam.updateProjectionMatrix(); aspect = w / hgt;
  };
  addEventListener('resize', resize); resize();
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  const clock = new THREE.Clock();
  function frame() {
    if (document.documentElement.classList.contains('fly-out')) return requestAnimationFrame(frame);
    const t = clock.getElapsedTime();
    const halfW = Math.tan(THREE.MathUtils.degToRad(17.5)) * 12 * aspect;
    const fx = halfW / 6.7, fs = THREE.MathUtils.clamp(aspect / 1.6, .42, 1);
    const tgt = (aspect < 1 && P[scene + 'M']) || P[scene] || P.hero;
    const wide = aspect < 1 ? 1.6 : 1, ease = reduce ? 1 : .045;
    const sig = scene + '|' + Math.round(scrollY) + '|' + innerWidth + 'x' + innerHeight, ms = performance.now();
    if (reduce || !goal.s || (sig !== seen && ms - seenAt > 110) || ms - seenAt > 900) {
      seen = sig; seenAt = ms;
      const obs = obstacles();
      ['s', 'k'].forEach(key => { goal[key] = dodge(key, tgt[key][0] * fx * wide, tgt[key][1], tgt[key][2] * fs, obs, goal[key], tgt.tilt || -.25); });
    }
    ['s', 'k'].forEach(key => {
      cur3[key] += (tgt[key][2] - cur3[key]) * ease;
      if (!pos[key]) pos[key] = [...goal[key]];
      const e = reduce ? 1 : .085;
      pos[key][0] += (goal[key][0] - pos[key][0]) * e; pos[key][1] += (goal[key][1] - pos[key][1]) * e;
    });
    vel += ((scrollY - lastY) - vel) * .1; lastY = scrollY;
    const squash = THREE.MathUtils.clamp(vel * .004, -.18, .18);

    arm.position.set(pos.s[0], pos.s[1], 0);
    spring.scale.set(cur3.s * fs, cur3.s * fs * (1 + squash), cur3.s * fs);
    if (mirror) {
      cur3.tilt += ((tgt.tilt || -.25) - cur3.tilt) * ease;
      arm.rotation.set(.3 + my * .25, mx * .3, cur3.tilt); spring.rotation.y = t * .35;
      const u = mirror.uniforms, want = worksOn && (scene === 'hero' || scene === 'cta') ? 1 : 0;
      u.amt.value += (want - u.amt.value) * (reduce ? 1 : .05); if (u.amt.value < .004) u.amt.value = 0;
      arm.updateMatrixWorld(); u.ring.value.setFromMatrix4(arm.matrixWorld).transpose(); u.lay.value = cur3.tilt > .6 ? 1 : 0;
      u.shift.value = t * .16 + mx * .5 + scrollY * .0016;
    } else spring.rotation.set(.35 + my * .3, t * .5 + mx * .6, -.25);

    knot.position.set(pos.k[0], pos.k[1], 0);
    knot.scale.setScalar(cur3.k * fs);
    knot.rotation.set(t * .18 + my * .4, t * .27 + mx * .5, scrollY * .0012);

    renderer.render(sc, cam);
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();
  if (reduce) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
})();
