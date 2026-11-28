/* Emmanuel Jimenez — v3 app. Renders everything from js/content.js. No dependencies. */
(function () {
  'use strict';
  var S = window.SITE;
  if (!S) { document.documentElement.classList.add('reveal-all'); return; }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var LOCAL = location.protocol === 'file:';
  var byId = {}; S.projects.forEach(function (p) { byId[p.id] = p; });
  S.stills = (S.photos || []).map(function (ph) { return [ph.src, ph.alt, ph.project]; });
  function parseUrl(u) {
    var m;
    if ((m = u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/))) { var t = u.match(/[?&]t=(\d+)/); return { type: 'yt', id: m[1], start: t ? +t[1] : 0 }; }
    if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return { type: 'vimeo', id: m[1] };
    if ((m = u.match(/instagram\.com\/(reel|p|tv)\/([\w-]+)/))) return { type: 'ig', kind: m[1] === 'p' ? 'p' : 'reel', id: m[2] };
    if (/\.mp4(\?|$)/i.test(u)) return { type: 'mp4', src: u };
    return { type: 'link', src: u };
  }
  S.videos = (S.gallery || []).map(function (g) {
    var v = parseUrl(g.url || '');
    v.url = g.url; v.title = g.title; v.project = g.project; v.org = g.org; v.cat = g.category;
    v.caseOnly = !!g.caseOnly; v.ratio = g.format === '9:16' ? 'v' : 'h'; v.poster = g.poster || ''; v.roles = g.credits || ''; v.preview = g.preview || null; v.rank = g.caseRank || 99;
    return v;
  });
  var catName = {}; S.filters.forEach(function (f) { catName[f[0]] = f[1]; });

  /* ---------- helpers ---------- */
  function ytImg(id) {
    var hq = 'https://i.ytimg.com/vi/' + esc(id) + '/hqdefault.jpg';
    // maxres is missing for some videos (YouTube serves a 120px grey stub instead of an error) — fall back to hq
    return '<img src="https://i.ytimg.com/vi/' + esc(id) + '/maxresdefault.jpg" onload="if(this.naturalWidth<200&&this.src!==\'' + hq + '\')this.src=\'' + hq + '\'" onerror="this.onerror=null;this.src=\'' + hq + '\'" alt="" loading="lazy" width="1280" height="720">';
  }
  function splitWords(el) {
    var i = 0;
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="w"><span style="--i:' + (i++) + '">' + esc(w) + '</span></span>';
    }).join(' ');
  }
  function extUrl(v) {
    if (v.type === 'yt') return 'https://www.youtube.com/watch?v=' + v.id + (v.start ? '&t=' + v.start + 's' : '');
    if (v.type === 'vimeo') return 'https://vimeo.com/' + v.id;
    if (v.type === 'ig') return 'https://www.instagram.com/' + (v.kind || 'reel') + '/' + v.id + '/';
    return v.url || v.src;
  }
  function embedUrl(v) {
    if (v.type === 'yt') return 'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&playsinline=1' + (v.start ? '&start=' + v.start : '');
    if (v.type === 'vimeo') return 'https://player.vimeo.com/video/' + v.id + '?autoplay=1';
    if (v.type === 'ig') return 'https://www.instagram.com/' + (v.kind || 'reel') + '/' + v.id + '/embed';
    return v.src;
  }
  var platform = { yt: 'YouTube', vimeo: 'Vimeo', ig: 'Instagram', mp4: 'Video', link: 'site' };

  /* ---------- components ---------- */
  function projectThumb(p) {
    var h = '';
    if (p.coverEmbed && !LOCAL) {
      var cv = parseUrl(p.coverEmbed);
      return '<span class="igcover"><iframe src="' + esc(embedUrl(cv)) + '" title="' + esc(p.name) + ' on Instagram" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no"></iframe></span>';
    }
    if (p.showcase && p.showcase.desktop) {
      var sc = p.showcase;
      return '<span class="showcase"><span class="sc-desk"><img src="' + esc(sc.desktop) + '" alt="" loading="lazy"></span>' +
        (sc.mobile ? '<span class="sc-mob"><img src="' + esc(sc.mobile) + '" alt="" loading="lazy"></span>' : '') +
        (sc.social ? '<span class="sc-soc"><img src="' + esc(sc.social) + '" alt="" loading="lazy"></span>' : '') + '</span>';
    }
    if (p.thumb && p.thumb.indexOf('yt:') === 0) h = ytImg(p.thumb.slice(3));
    else if (p.thumb) h = '<img src="' + esc(p.thumb) + '" alt="" loading="lazy" width="1200" height="900"' + (p.thumbPos ? ' style="object-position:' + esc(p.thumbPos) + '"' : '') + '>';
    else h = '<span class="ph light-ph"><span class="mono">' + esc(p.category) + '</span><b>' + esc(p.thumbText || p.name) + '</b>' +
      (p.metrics && p.metrics.length ? '<span class="phstats">' + p.metrics.map(function (m) { return '<span><em>' + esc(m[0]) + '</em> ' + esc(m[1]) + '</span>'; }).join('') + '</span>' : '<span class="mono">' + esc(p.sub) + '</span>') + '</span>';
    if (p.preview) h += '<video src="' + esc(p.preview) + '" muted loop playsinline preload="none" aria-hidden="true"></video>';
    return h;
  }
  function projectCard(p, i) {
    var stat = p.metrics && p.metrics.length
      ? '<p class="pstat">' + p.metrics.map(function (m) { return '<span><b>' + esc(m[0]) + '</b>' + esc(m[1]) + '</span>'; }).join('') + '</p>'
      : (p.deliverables ? '<p class="pstat"><span><span class="mono" style="margin-right:8px">Delivered</span>' + esc(p.deliverables) + '</span></p>' : '');
    return '<article class="pcard" data-r style="--d:' + ((i % 2) * 0.08) + 's">' +
      (p.coverEmbed && !LOCAL
        ? '<div class="pthumb hasembed">' + projectThumb(p) + '</div>'
        : '<a class="pthumb' + (p.thumbFit === 'contain' ? ' contain' : '') + '" href="#/work/' + p.id + '" tabindex="-1" aria-hidden="true">' + projectThumb(p) + '<span class="pview">View case study →</span></a>') +
      '<p class="pmeta mono"><span>' + String(i + 1).padStart(2, '0') + ' · ' + esc(p.category) + '</span><span>' + esc(p.years) + '</span></p>' +
      '<h3 class="ptitle"><a href="#/work/' + p.id + '">' + esc(p.name) + '</a></h3>' +
      '<p class="prole">' + esc(p.role) + '</p>' +
      '<p class="pdesc">' + esc(p.summary) + '</p>' + stat +
      '<a class="plink" href="#/work/' + p.id + '" aria-label="View case study: ' + esc(p.name) + '">View case study <span aria-hidden="true">→</span></a>' +
      '</article>';
  }
  function posterHTML(v) {
    var alt = esc(v.title + ' — ' + (v.org || '') + ' video thumbnail');
    if (v.poster) return '<img src="' + esc(v.poster) + '" alt="' + alt + '" loading="lazy" decoding="async" onload="this.closest(\'.vthumb\').classList.remove(\'nothumb\')" onerror="this.remove()">' + missingPH(v);
    if (v.type === 'yt') return ytImg(v.id).replace('alt=""', 'alt="' + alt + '"');
    return missingPH(v);
  }
  function missingPH(v) {
    var path = v.poster || 'images/posters/<name>.webp';
    return '<span class="vmiss" aria-hidden="true"><span class="mono">Thumbnail needed</span><b>' + esc(v.title) + '</b><span class="mono vpath">' + esc(path) + '</span></span>';
  }
  /* ---------- reusable media card: poster → hover preview → modal player ---------- */
  function videoCard(v, idx) {
    var p = v.project && byId[v.project];
    var ext = extUrl(v);
    var modal = v.type === 'mp4' || ((v.type === 'yt' || v.type === 'vimeo' || v.type === 'ig') && !LOCAL);
    var layers = '', cls = 'vthumb ' + v.ratio;
    if (v.type === 'ig') {
      cls += ' igcard-live';
      if (v.poster) layers += '<img src="' + esc(v.poster) + '" alt="' + esc(v.title + ' — video cover') + '" loading="lazy" decoding="async" onload="this.parentNode.classList.add(\'hasposter\')" onerror="mediaMissing(this)">';
      layers += LOCAL ? backdrop(v, p)
        : '<span class="igcover" aria-hidden="true"><iframe src="' + esc(embedUrl(v)) + '" title="' + esc(v.title) + ' — Instagram preview" tabindex="-1" loading="lazy" scrolling="no"></iframe></span>';
    } else if (v.poster || v.type === 'yt') {
      if (v.poster && v.type !== 'yt') cls += ' nothumb';
      layers += posterHTML(v);
    } else layers += backdrop(v, p);
    if (v.preview) layers += '<video class="vprev" src="' + esc(v.preview) + '" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>';
    var hov = (v.type === 'yt' || v.type === 'vimeo') && !v.preview ? ' data-hover="' + idx + '"' : '';
    var hit = modal
      ? '<button class="vhit" type="button" data-video="' + idx + '" aria-label="Play ' + esc(v.title) + ' (' + platform[v.type] + ')"></button>'
      : '<a class="vhit" href="' + esc(ext) + '" target="_blank" rel="noopener" aria-label="Watch ' + esc(v.title) + ' on ' + platform[v.type] + ' (opens in a new tab)"></a>';
    return '<div class="vcard" data-cat="' + esc(v.cat) + '" data-r><div class="' + cls + '"' + hov + '>' + layers +
      '<span class="vplat mono" aria-hidden="true">' + platform[v.type] + '</span>' +
      '<span class="vplay" aria-hidden="true">' + (modal ? '▶' : '↗') + '</span>' + hit + '</div>' + vmeta(v, p) + '</div>';
  }
  function backdrop(v, p) {
    var src = p && p.thumb && p.thumb.indexOf('yt:') !== 0 ? p.thumb : '';
    return '<span class="vback">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : '') +
      '<b>' + esc(v.title) + '</b></span>';
  }
  window.mediaMissing = function (img) { if (/^(localhost|127\.)/.test(location.hostname) || LOCAL) console.warn('[media] missing file:', img.getAttribute('src')); img.remove(); };
  function vmeta(v, p) {
    return '<div class="vmeta"><p class="mono">' + esc(v.org || (p ? p.name : '')) + ' · ' + esc(catName[v.cat] || '') + ' · ' + (v.ratio === 'v' ? '9:16' : '16:9') + '</p>' +
      '<h3>' + esc(v.title) + '</h3>' + (v.roles ? '<p class="mono roles">' + esc(v.roles) + '</p>' : '') +
      '<a href="' + esc(extUrl(v)) + '" target="_blank" rel="noopener">Open on ' + platform[v.type] + ' ↗</a></div>';
  }
  function linkCard(v) {
    var p = v.project && byId[v.project];
    return '<li class="igcard" data-cat="' + esc(v.cat) + '" data-r><a href="' + esc(extUrl(v)) + '" target="_blank" rel="noopener">' +
      '<span class="mono">' + esc(p ? p.name : 'Instagram') + ' · ' + (v.kind === 'p' ? 'Post' : 'Reel') + '</span>' +
      '<b>' + esc(v.title) + '</b>' + (v.roles ? '<span class="mono roles">' + esc(v.roles) + '</span>' : '') +
      '<span class="iggo">Watch on Instagram ↗</span></a></li>';
  }

  /* ---------- render home ---------- */
  function renderHome() {
    $('#orgs').innerHTML = S.orgs.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');
    $('#pgrid').innerHTML = S.projects.map(projectCard).join('');
    $('#labnote').textContent = S.labNote;
    $('#lab-list').innerHTML = S.lab.map(function (l, i) {
      return '<li class="labrow" data-r><span class="mono num">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<h3>' + esc(l.title) + '</h3>' +
        '<div><p class="t">' + esc(l.text) + '</p><p class="mono tools">' + esc(l.tools) + '</p>' +
        '<div class="seen">' + l.projects.map(function (id) { return byId[id] ? '<a class="chip" href="#/work/' + id + '">' + esc(byId[id].name) + '</a>' : ''; }).join('') + '</div></div>' +
        (l.image ? '<div class="labimg"><img src="' + esc(l.image) + '" alt="" loading="lazy"></div>' : '<div class="labimg none mono">' + esc(l.tools.split(' · ')[0]) + '</div>') + '</li>';
    }).join('');
    $('#stills').innerHTML = S.stills.map(function (s, i) {
      return '<button type="button" data-still="' + i + '" data-r style="--d:' + (i % 3) * 0.06 + 's" aria-label="Enlarge photograph: ' + esc(s[1]) + '"><img src="' + esc(s[0]) + '" alt="' + esc(s[1]) + '" loading="lazy"></button>';
    }).join('');
    $('#metrics').innerHTML = S.metrics.map(function (g) {
      return g.items.map(function (m) {
        return '<div class="mcell' + (m.value == null ? ' mph' : '') + '" data-r><p class="mono mgroup">' + esc(g.group) + '</p>' +
          '<div class="mval">' + (m.value == null ? '—' : esc(m.value)) + '</div><p class="mlab">' + esc(m.label) + '</p>' +
          '<p class="mono msrc">' + (m.value == null ? 'Placeholder · ' : '') + esc(m.source) + '</p></div>';
      }).join('');
    }).join('');
    // videos
    var gallery = S.videos.map(function (v, i) { return [v, i]; }).filter(function (x) { return !x[0].caseOnly; });
    $('#vrail').innerHTML = gallery.filter(function (x) { return x[0].ratio === 'v'; }).map(function (x) { return videoCard(x[0], x[1]); }).join('');
    $('#iglist').innerHTML = gallery.filter(function (x) { return false; }).map(function (x) { return linkCard(x[0]); }).join('');
    $('#hgrid').innerHTML = gallery.filter(function (x) { return x[0].ratio === 'h'; }).map(function (x) { return videoCard(x[0], x[1]); }).join('');
    var counts = {}; S.videos.filter(function (v) { return !v.caseOnly; }).forEach(function (v) { counts[v.cat] = (counts[v.cat] || 0) + 1; });
    $('#filters').innerHTML = S.filters.filter(function (f) { return f[0] === 'all' || counts[f[0]]; }).map(function (f, i) {
      return '<button type="button" data-filter="' + f[0] + '" aria-pressed="' + (i === 0) + '">' + esc(f[1]) + '<sup>' + (f[0] === 'all' ? gallery.length : counts[f[0]]) + '</sup></button>';
    }).join('');
    $('#archcount').textContent = S.archive.length + ' links';
    $('#archive').innerHTML = S.archive.map(function (a) {
      return '<li><a href="' + esc(a[2]) + '" target="_blank" rel="noopener"><span>' + esc(a[0]) + ' ↗</span><span class="mono">' + esc(a[1]) + '</span></a></li>';
    }).join('');
    // about
    $('#about-body').innerHTML = S.about.paragraphs.map(function (t) { return '<p data-r>' + esc(t) + '</p>'; }).join('');
    $('#langs').innerHTML = S.about.languages.map(function (l) { return '<div><dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1]) + '</dd></div>'; }).join('');
    $('#exp').innerHTML = S.about.experience.map(function (e) { return '<li><span class="mono">' + esc(e[0]) + '</span><p>' + esc(e[1]) + ' <span>— ' + esc(e[2]) + '</span></p></li>'; }).join('');
    $('#socials').innerHTML = S.person.socials.map(function (s) { return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + ' ↗</a></li>'; }).join('');
    $('#year').textContent = new Date().getFullYear();
    var ls = S.labSlides || [], lbox = document.getElementById('labshow');
    if (lbox && ls.length) {
      lbox.innerHTML = ls.map(function (s, k) { return '<img class="lslide' + (k ? '' : ' on') + '" src="' + esc(s.src) + '" alt="" loading="lazy" width="800" height="1000">'; }).join('');
      if (!RM && ls.length > 1) { var lk = 0, li = lbox.querySelectorAll('.lslide'); setInterval(function () { if (document.hidden) return; li[lk].classList.remove('on'); lk = (lk + 1) % li.length; li[lk].classList.add('on'); }, 2200); }
    }
    var sl = S.hero.slides || [];
    if (sl.length) {
      var hb = document.getElementById('herobg');
      hb.innerHTML = sl.map(function (s, k) {
        return '<img class="hslide' + (k === 0 ? ' on' : '') + '" src="' + esc(s.src) + '" alt="" width="1600" height="1000"' + (k === 0 ? ' fetchpriority="high"' : ' loading="eager" decoding="async"') + ' style="object-position:' + esc(s.pos || '50% 50%') + '">';
      }).join('');
      if (!RM && sl.length > 1) {
        var k = 0, imgs = hb.querySelectorAll('.hslide');
        setInterval(function () {
          if (document.hidden) return;
          imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on');
        }, S.hero.slideMs || 3800);
      }
    }
    if (S.hero.bgVideo && !RM) {
      var bg = $('#herobg');
      bg.insertAdjacentHTML('beforeend', '<video src="' + esc(S.hero.bgVideo) + '" muted loop playsinline autoplay preload="metadata" poster="' + esc(S.hero.poster) + '"></video>');
      var vid = bg.querySelector('video');
      vid.addEventListener('playing', function () { var im = bg.querySelector('img'); if (im) im.remove(); });
      vid.addEventListener('error', function () { vid.remove(); });
    }
  }

  /* ---------- filters ---------- */
  function initFilters() {
    $('#filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]'); if (!b) return;
      var f = b.dataset.filter;
      $$('#filters [data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $$('#motion .vcard, #motion .igcard').forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.cat === f); c.classList.add('in'); });
      var any = function (sel) { return $$(sel).some(function (c) { return !c.hidden; }); };
      var vAny = any('#vrail .vcard'), hAny = any('#hgrid .vcard'), iAny = any('#iglist .igcard');
      $('#vgroup-v').hidden = !vAny; $('#vgroup-h').hidden = !hAny; $('#vgroup-ig').hidden = !iAny; $('#vempty').hidden = vAny || hAny || iAny;
      $('#vrail').scrollLeft = 0; $('#vgroup-ig').hidden = true; railState();
    });
    $('#vgroup-ig').hidden = true;
    var r = $('#vrail');
    r.addEventListener('scroll', railState, { passive: true }); window.addEventListener('resize', railState); railState();
    $$('[data-rail]').forEach(function (b) {
      b.addEventListener('click', function () {
        var r = $('#vrail'); r.scrollBy({ left: Number(b.dataset.rail) * r.clientWidth * 0.8, behavior: RM ? 'auto' : 'smooth' });
      });
    });
  }

  function railState() {
    var r = $('#vrail'); if (!r) return;
    var max = r.scrollWidth - r.clientWidth - 2;
    var prev = $('[data-rail="-1"]'), next = $('[data-rail="1"]');
    $('.railbtns').hidden = max <= 0;
    prev.disabled = r.scrollLeft <= 2; next.disabled = r.scrollLeft >= max;
  }

  /* ---------- modal player ---------- */
  var lastFocus = null;
  function openModal(html, cls, cap) {
    var m = $('#modal'), box = $('#mbox');
    lastFocus = document.activeElement;
    box.className = 'mbox ' + (cls || ''); box.innerHTML = html; $('#mcap').textContent = cap || '';
    m.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { m.classList.add('on'); });
    $('.mclose', m).focus();
  }
  function closeModal() {
    var m = $('#modal'); if (m.hidden) return;
    m.classList.remove('on'); $('#mbox').innerHTML = ''; m.hidden = true;
    if ($('#case').hidden) document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function playVideo(v) {
    if (LOCAL && v.type !== 'mp4') { window.open(extUrl(v), '_blank', 'noopener'); return; } // embeds refuse file:// pages
    var cls = v.type === 'ig' ? 'ig' : (v.ratio === 'v' ? 'v' : '');
    var html = v.type === 'mp4'
      ? '<video src="' + esc(v.src) + '" controls autoplay playsinline></video>'
      : '<iframe src="' + esc(embedUrl(v)) + '" title="' + esc(v.title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    openModal(html, cls, v.title + ' · ' + v.roles);
  }
  function initModal() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-video]');
      if (b) { e.preventDefault(); playVideo(S.videos[Number(b.dataset.video)]); return; }
      var s = e.target.closest('[data-still]');
      if (s) { var st = S.stills[Number(s.dataset.still)]; openModal('<img src="' + esc(st[0]) + '" alt="' + esc(st[1]) + '">', 'img', st[1]); return; }
    });
    $('#playreel').addEventListener('click', function () { var r = S.hero.reel; playVideo({ type: r.type, id: r.id, ratio: 'h', title: r.title + ' · ' + r.length, roles: r.roles }); });
    $('.mclose').addEventListener('click', closeModal);
    $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') closeModal(); });
  }

  /* ---------- previews: one plays at a time ---------- */
  var active = null;
  function stopActive() { if (active) { active(); active = null; } }
  function startMp4(v, host) {
    stopActive(); var p = v.play(); if (p && p.catch) p.catch(function () {});
    host.classList.add('playing'); active = function () { v.pause(); host.classList.remove('playing'); };
  }
  function startEmbed(host, vid) {
    stopActive();
    var src = vid.type === 'yt'
      ? 'https://www.youtube-nocookie.com/embed/' + vid.id + '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + vid.id + '&modestbranding=1&playsinline=1&rel=0' + (vid.start ? '&start=' + vid.start : '')
      : 'https://player.vimeo.com/video/' + vid.id + '?background=1&muted=1&autoplay=1&loop=1';
    var f = document.createElement('iframe');
    f.className = 'vlive'; f.src = src; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.allow = 'autoplay; encrypted-media';
    f.onload = function () { setTimeout(function () { host.classList.add('playing'); }, 450); };
    host.appendChild(f);
    active = function () { host.classList.remove('playing'); setTimeout(function () { f.remove(); }, 400); };
  }
  function initPreviews(root) {
    if (RM) return;
    var vids = $$('.pthumb video, .vthumb video', root);
    vids.forEach(function (v) { v.addEventListener('error', function () { v.remove(); }); });
    if (FINE) {
      vids.forEach(function (v) {
        var host = v.parentNode, card = host.closest('.pcard, .vcard') || host;
        card.addEventListener('mouseenter', function () { startMp4(v, host); });
        card.addEventListener('mouseleave', function () { if (host.classList.contains('playing')) stopActive(); });
      });
      if (!LOCAL) $$('[data-hover]', root).forEach(function (host) {
        var t = null, vid = S.videos[Number(host.dataset.hover)];
        host.addEventListener('mouseenter', function () { t = setTimeout(function () { startEmbed(host, vid); }, 350); });
        host.addEventListener('mouseleave', function () { clearTimeout(t); if (host.querySelector('.vlive')) stopActive(); });
      });
    } else if ('IntersectionObserver' in window && vids.length) {
      // touch: muted preview plays while the card is mostly on screen, pauses when it leaves
      var ob = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          var v = x.target, host = v.parentNode;
          if (x.intersectionRatio >= 0.6) startMp4(v, host);
          else if (host.classList.contains('playing')) stopActive();
        });
      }, { threshold: [0, 0.6] });
      vids.forEach(function (v) { ob.observe(v); });
    }
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-video]')) stopActive(); }, true);

  /* ---------- reveals ---------- */
  var io = null;
  function arm(root) {
    $$('[data-split]', root).forEach(function (el) { if (!el.dataset.done) { splitWords(el); el.dataset.done = 1; } });
    var els = $$('[data-r]:not(.in), [data-split]:not(.in)', root);
    if (RM || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- case study ---------- */
  function igEmbed(v, lead) {
    var p = v.project && byId[v.project];
    return '<div class="vcard igembed' + (lead ? ' lead' : '') + '" data-cat="' + esc(v.cat) + '">' +
      '<div class="igframe">' +
      '<a class="igfallback" href="' + esc(extUrl(v)) + '" target="_blank" rel="noopener"><span class="mono">Instagram</span><b>' + esc(v.title) + '</b><span class="iggo">Watch on Instagram ↗</span></a>' +
      (LOCAL ? '' : '<iframe src="' + esc(embedUrl(v)) + '" title="' + esc(v.title) + ' — Instagram" loading="' + (lead ? 'eager' : 'lazy') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen scrolling="no"></iframe>') + '</div>' +
      vmeta(v, p) + '</div>';
  }
  function caseMedia(x, lead) { var v = x[0]; return v.type === 'ig' && lead ? igEmbed(v, lead) : videoCard(v, x[1]); } // case studies show Instagram live
  function caseHTML(p) {
    var vids = S.videos.map(function (v, i) { return [v, i]; }).filter(function (x) { return x[0].project === p.id; }).sort(function (a, b) { return a[0].rank - b[0].rank || a[1] - b[1]; });
    var lead = vids[0];
    var media = lead ? caseMedia(lead, true) : '<div class="vthumb h">' + projectThumb(p).replace('<video', '<video hidden') + '</div>';
    var stats = p.metrics && p.metrics.length
      ? '<div class="cstats">' + p.metrics.map(function (m) { return '<div><b>' + esc(m[0]) + '</b><span>' + esc(m[1]) + '</span></div>'; }).join('') + '</div>'
      : (p.deliverables ? '<p class="cdeliv"><span class="mono">Delivered</span><br><b>' + esc(p.deliverables) + '</b></p>' : '');
    var links = p.links.map(function (l) { return '<a class="chip" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>'; }).join('');
    var rows = [
      ['01', 'The Story', p.story], ['02', 'The Challenge', p.challenge], ['03', 'My Role', p.myRole], ['04', 'The Creative Process', p.process]
    ].filter(function (r) { return r[2]; });
    var n = 0;
    var rowHTML = rows.map(function (r) { n++; return '<section class="crow" data-r><h2><span class="mono">' + String(n).padStart(2, '0') + '</span>' + r[1] + '</h2><div><p>' + esc(r[2]) + '</p></div></section>'; }).join('');
    var photos = S.stills.filter(function (s) { return s[2] === p.id; });
    if (p.thumb && p.thumb.indexOf('yt:') !== 0 && p.thumbFit !== 'contain') photos.unshift([p.thumb, p.name + ' — project photograph', p.id]);
    if (photos.length) { n++; rowHTML += '<section class="crow" data-r><h2><span class="mono">' + String(n).padStart(2, '0') + '</span>Photography</h2><div class="cphotos">' + photos.map(function (s) {
      var i = S.stills.indexOf(s);
      return i >= 0 ? '<button type="button" data-still="' + i + '" aria-label="Enlarge photograph: ' + esc(s[1]) + '"><img src="' + esc(s[0]) + '" alt="' + esc(s[1]) + '" loading="lazy"></button>'
                    : '<figure><img src="' + esc(s[0]) + '" alt="' + esc(s[1]) + '" loading="lazy"></figure>';
    }).join('') + '</div></section>'; }
    if (lead && lead[0].type === 'ig' && vids.length > 1) vids = vids.slice(1); else if (lead && lead[0].type === 'ig') vids = [];
    if (vids.length) { n++; rowHTML += '<section class="crow" data-r><h2><span class="mono">' + String(n).padStart(2, '0') + '</span>The Final Product</h2><div class="cfinal">' + vids.map(function (x) { return caseMedia(x, false).replace('class="vcard', 'class="vcard ' + x[0].ratio); }).join('') + '</div></section>'; }
    if (p.impact) { n++; rowHTML += '<section class="crow" data-r><h2><span class="mono">' + String(n).padStart(2, '0') + '</span>The Impact</h2><div><p>' + esc(p.impact) + '</p>' + (p.lesson ? '<p class="lesson">“' + esc(p.lesson) + '”</p>' : '') + '</div></section>'; }
    var idx = S.projects.indexOf(p), next = S.projects[(idx + 1) % S.projects.length];
    return '<header class="chero"><div class="wrap cherogrid"><div>' +
      '<p class="mono kicker">' + esc(p.category) + (p.years ? ' · ' + esc(p.years) : '') + '</p>' +
      '<h1 id="case-title" tabindex="-1">' + esc(p.name) + '</h1><p class="sub">' + esc(p.sub) + '</p>' +
      '<p class="role">' + esc(p.role) + '</p><p class="sum">' + esc(p.summary) + '</p>' + stats +
      (links ? '<div class="clinks">' + links + '</div>' : '') +
      '</div><div class="cmedia">' + media + '</div></div></header>' +
      '<div class="wrap">' + rowHTML + '</div>' +
      '<a class="cnext" href="#/work/' + next.id + '"><div class="wrap"><span class="mono">Next case study</span><b>' + esc(next.name) + ' →</b></div></a>';
  }
  var caseOpenFrom = null;
  function route() {
    var m = location.hash.match(/^#\/work\/([\w-]+)/);
    var c = $('#case');
    if (m && byId[m[1]]) {
      var p = byId[m[1]];
      if (c.hidden) caseOpenFrom = document.activeElement;
      $('#casebody').innerHTML = caseHTML(p);
      $('#casename').textContent = p.name;
      var nx = S.projects[(S.projects.indexOf(p) + 1) % S.projects.length];
      $('#casenext').href = '#/work/' + nx.id;
      document.title = p.name + ' — Emmanuel Jimenez';
      c.hidden = false; c.scrollTop = 0; document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { c.classList.add('on'); arm(c); fitIG(); var h = $('#case-title'); if (h) h.focus({ preventScroll: true }); });
    } else if (!c.hidden) {
      c.classList.remove('on');
      document.title = 'Emmanuel Jimenez — Digital Storyteller · Video Producer · Creative Strategist';
      setTimeout(function () { c.hidden = true; $('#casebody').innerHTML = ''; }, RM ? 0 : 450);
      document.body.style.overflow = '';
      if (caseOpenFrom && document.contains(caseOpenFrom)) caseOpenFrom.focus({ preventScroll: true });
    }
  }
  function closeCase() {
    var id = (location.hash.match(/^#\/work\/([\w-]+)/) || [])[1];
    history.pushState(null, '', '#work'); route();
    var card = id && $('#pgrid a[href="#/work/' + id + '"]');
    if (card) { var y = card.closest('.pcard').getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: y, behavior: 'auto' }); }
  }

  /* ---------- nav ---------- */
  function initNav() {
    var nav = $('#nav'), burger = $('#burger');
    var onScroll = function () { nav.classList.toggle('solid', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    var setOpen = function (o) { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); document.body.style.overflow = o ? 'hidden' : ''; };
    burger.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    $$('#navlinks a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!$('#modal').hidden) closeModal();
      else if (!$('#case').hidden) closeCase();
      else if (nav.classList.contains('open')) { setOpen(false); burger.focus(); }
    });
    $('[data-close-case]').addEventListener('click', closeCase);
    document.addEventListener('click', function (e) {
      var l = e.target.closest('a[href^="#"]'); if (!l) return;
      var h = l.getAttribute('href'); if (h.length < 2 || h.indexOf('#/') === 0) return;
      var t = document.getElementById(h.slice(1)); if (!t) return;
      e.preventDefault();
      if (!$('#case').hidden) { history.pushState(null, '', h); route(); }
      else history.pushState(null, '', h);
      var y = h === '#top' ? 0 : t.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
      window.scrollTo({ top: Math.max(0, y), behavior: RM ? 'auto' : 'smooth' });
    });
  }

  function reportMissing() {
    var miss = S.videos.filter(function (v) { return !v.poster && v.type !== 'yt'; }).map(function (v) { return v.title; });
    setTimeout(function () {
      $$('.vthumb.nothumb').forEach(function (t) { var b = t.querySelector('.vmiss b'); if (b && miss.indexOf(b.textContent) < 0) miss.push(b.textContent); });
      if (miss.length && window.console) console.info('[portfolio] Missing video thumbnails (' + miss.length + '):\n- ' + miss.join('\n- '));
    }, 4000);
  }
  function initMediaErrors() {
    document.addEventListener('error', function (e) {
      var t = e.target;
      if (!t || t.tagName !== 'IMG') return;
      var src = t.getAttribute('src') || '';
      if (/ytimg\.com/.test(src)) return; // YouTube thumbnails have their own fallback chain
      if (window.console) console.warn('[media] could not load: ' + src);
      if (t.closest('.vthumb')) return; // video cards show their own "Thumbnail needed" panel
      var host = t.parentNode; if (!host || host.classList.contains('media-missing')) return;
      host.classList.add('media-missing');
      host.setAttribute('data-missing', 'Image missing · ' + src);
      t.style.visibility = 'hidden';
    }, true);
  }
  function fitIG() {
    $$('.igscale').forEach(function (box) {
      var w = box.clientWidth, h = box.clientHeight, f = box.querySelector('iframe'); if (!w || !f) return;
      var base = 340, s = Math.min(1, w / base);
      f.style.width = base + 'px'; f.style.height = (h / s + 56 + 200) + 'px';
      f.style.transformOrigin = '0 0'; f.style.transform = 'scale(' + s + ')';
      f.style.top = (-56 * s) + 'px';
      f.style.left = Math.max(0, (w - base * s) / 2) + 'px';
    });
  }
  /* ---------- boot ---------- */
  initMediaErrors();
  window.addEventListener('resize', fitIG);
  renderHome(); reportMissing(); fitIG(); setTimeout(fitIG, 600);
  initFilters(); initModal(); initNav();
  initPreviews(document);
  arm(document);
  window.addEventListener('hashchange', route);
  route();
  clearTimeout(window.__safety);
  setTimeout(function () { $$('.hero [data-split]').forEach(function (e) { e.classList.add('in'); }); }, 120);
})();
