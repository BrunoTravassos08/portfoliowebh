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
  if (here) lastSeen.set(here); else setTalk(lastSeen.get());
  addEventListener('pageshow', e => { if (e.persisted) here ? lastSeen.set(here) : setTalk(lastSeen.get()); });
  // videoteca: "Quero um Reel assim" também abre a conversa, já dizendo o que a pessoa quer
  if (S.contact.whatsapp) document.querySelectorAll('.vt-lib a[href^="sobre.html"][href$="#contato"]').forEach(a => {
    const t = a.textContent.replace(/[→\s]+$/, '').trim();
    a.href = waLink(EN ? `Hi Bruno! I saw your videos on your portfolio. ${t}.` : `Oi, Bruno! Vi seus vídeos no portfólio. ${t}.`);
    a.target = '_blank'; a.rel = 'noopener';
  });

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
    return `<${stay ? 'button type="button" data-next' : `a href="${n.page || 'projetos.html?p=' + n.id}"`} class="nextp-in">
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

  function carousel(host, c) {
    host.innerHTML = `
      <div class="rail" data-cursor tabindex="0" aria-label="Slides de ${esc(c.name)}">
        ${c.slides.map((s, i) => `<button class="slide" type="button" data-i="${i}" aria-label="Ampliar slide ${i + 1} de ${c.slides.length}">
          ${media(s, `${esc(c.name)}, slide ${i + 1}`, true)}
          <span class="n">${i + 1}/${c.slides.length}</span></button>`).join('')}
      </div>
      <div class="ctrl">
        <div class="dots">${c.slides.map(() => '<i></i>').join('')}</div>
        <span class="hint">arraste e confira</span>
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
    };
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
    lbCap.innerHTML = `<b>${esc(c.name)}</b><span>${esc(c.role)} · ${esc(c.category)}</span>`;
    lbRail.innerHTML = c.slides.map((s, k) => `<figure>${media(s, `${esc(c.name)}, slide ${k + 1}`, Math.abs(k - i) > 1)}</figure>`).join('');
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

  /* ---------- case sheet: projetos só de posts ----------
     Em vez de jogar todas as artes no lightbox, o case abre uma ficha: resumo, o carrossel
     de apresentação (slides soltos) e os posts publicados como capas (slides "grNN-k" viram
     um post). Clicar numa capa abre só aquele post no lightbox. */
  let cs = null;
  function openCase(c) {
    if (!lb) return;
    const { deck, posts } = groupsOf(c);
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
      cs.addEventListener('close', () => { cs.querySelectorAll('video').forEach(v => { vio && vio.unobserve(v); v.pause(); }); cs.innerHTML = ''; });
    }
    if (cs.open) cs.querySelectorAll('video').forEach(v => { vio && vio.unobserve(v); v.pause(); });
    cs._c = c; cs._posts = posts; lastSeen.set(c);
    const arts = c.slides.length, wa = S.contact && S.contact.whatsapp;
    const stats = [deck.length && [deck.length, deck.length > 1 ? 'slides de apresentação' : 'slide de apresentação'],
      posts.length && [posts.length, posts.length > 1 ? 'posts publicados' : 'post publicado'],
      posts.length && [arts, 'artes no total']].filter(Boolean);
    cs.innerHTML = `
      <div class="cs-top"><span>BRUNO <b>TRAVASSOS</b></span><span class="cs-crumb">Case · ${esc(c.category)}</span>
        <button class="cs-x" type="button" aria-label="Fechar o case">${icon('M6 6l12 12M18 6 6 18')}</button></div>
      <div class="cs-in">
        <header class="cs-head">
          <div><span class="cs-chip">${esc(c.category)}</span><h2>${esc(c.name)}</h2><p class="cs-role">${esc(c.role)}</p></div>
          <div><p>${esc(c.summary)}</p><div class="tags">${c.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
            <dl class="cs-stats">${stats.map(([n, k]) => `<div><dt>${String(n).padStart(2, '0')}</dt><dd>${k}</dd></div>`).join('')}</dl></div>
        </header>
        ${deck.length ? `<section class="cs-sec"><h3 class="cs-h">Apresentação <span>${posts.length ? 'o projeto em poucos slides' : 'arraste e confira'}</span></h3><div class="carousel cs-deck"></div></section>` : ''}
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
    if (deckHost) carousel(deckHost, { ...c, slides: deck });
    watch(cs);
    if (!cs.open) cs.showModal();
    cs.scrollTop = 0;
  }
  // projetos sem página própria abrem a ficha; o resto continua no lightbox
  const openProject = c => c.page ? (location.href = c.page) : openCase(c);
  // ?p=<id> abre direto a ficha do projeto (link vindo da videoteca)
  { const qp = new URLSearchParams(location.search).get('p'); const qc = qp && S.projects.find(p => p.id === qp); if (qc) openProject(qc); }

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

  class Helix extends THREE.Curve {
    getPoint(t, out = new THREE.Vector3()) {
      const a = t * Math.PI * 2 * 5.5;
      return out.set(Math.cos(a) * 1.25, (t - .5) * 5.4, Math.sin(a) * 1.25);
    }
  }
  const spring = new THREE.Group();
  spring.add(new THREE.Mesh(new THREE.TubeGeometry(new Helix(), 280, .3, 18, false), mat));
  const cap = new THREE.SphereGeometry(.3, 20, 10), hx = new Helix();
  [0, 1].forEach(t => { const m = new THREE.Mesh(cap, mat); m.position.copy(hx.getPoint(t)); spring.add(m); });
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, .44, 160, 26, 2, 3), mat);
  sc.add(spring, knot);

  // positions per section, in "desktop" units (half width ≈ 6.7): [x, y, scale]
  const P = {
    hero:     { s: [5.6, -.1, .72], k: [-6.6, -3.3, .62] },
    work:     { s: [8.8, 2.8, .7],  k: [-8.6, -3.3, .7] },
    services: { s: [6.6, -.8, .7],  k: [-8.9, 3.6, .6] },
    grid:     { s: [7.9, 3.0, .6],  k: [5.4, 2.2, .45] },
    about:    { s: [-7.4, -2.6, .6], k: [7.6, 3.4, .5] },
    contact:  { s: [8.6, -2.2, .7], k: [-8.6, 2.8, .55] },
    cta:      { s: [-5.8, .2, .75], k: [-2.6, -3.6, .45] },
    // celular em pé: a argola fica no espaço livre perto da base
    heroM:    { s: [9.5, 2, .7],    k: [2.7, -2.6, .95] },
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
  const dodge = (key, bx, by, scl, obs, now) => {
    const u = innerHeight / 7.567, W = innerWidth, H = innerHeight;
    const px = W / 2 + bx * u, py = H / 2 - by * u, hw = HALF[key][0] * scl * u, hh = HALF[key][1] * scl * u;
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
  const start = P[scene] || P.hero;
  const cur3 = { s: start.s[2], k: start.k[2] };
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
    const t = clock.getElapsedTime();
    const halfW = Math.tan(THREE.MathUtils.degToRad(17.5)) * 12 * aspect;
    const fx = halfW / 6.7, fs = THREE.MathUtils.clamp(aspect / 1.6, .42, 1);
    const tgt = (aspect < 1 && P[scene + 'M']) || P[scene] || P.hero;
    const wide = aspect < 1 ? 1.6 : 1, ease = reduce ? 1 : .045;
    const sig = scene + '|' + Math.round(scrollY) + '|' + innerWidth + 'x' + innerHeight, ms = performance.now();
    if (reduce || !goal.s || (sig !== seen && ms - seenAt > 110) || ms - seenAt > 900) {
      seen = sig; seenAt = ms;
      const obs = obstacles();
      ['s', 'k'].forEach(key => { goal[key] = dodge(key, tgt[key][0] * fx * wide, tgt[key][1], tgt[key][2] * fs, obs, goal[key]); });
    }
    ['s', 'k'].forEach(key => {
      cur3[key] += (tgt[key][2] - cur3[key]) * ease;
      if (!pos[key]) pos[key] = [...goal[key]];
      const e = reduce ? 1 : .085;
      pos[key][0] += (goal[key][0] - pos[key][0]) * e; pos[key][1] += (goal[key][1] - pos[key][1]) * e;
    });
    vel += ((scrollY - lastY) - vel) * .1; lastY = scrollY;
    const squash = THREE.MathUtils.clamp(vel * .004, -.18, .18);

    spring.position.set(pos.s[0], pos.s[1], 0);
    spring.scale.set(cur3.s * fs, cur3.s * fs * (1 + squash), cur3.s * fs);
    spring.rotation.set(.35 + my * .3, t * .5 + mx * .6, -.25);

    knot.position.set(pos.k[0], pos.k[1], 0);
    knot.scale.setScalar(cur3.k * fs);
    knot.rotation.set(t * .18 + my * .4, t * .27 + mx * .5, scrollY * .0012);

    renderer.render(sc, cam);
    if (!reduce) requestAnimationFrame(frame);
  }
  frame();
  if (reduce) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
})();
