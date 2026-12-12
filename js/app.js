/* 말랑마을 심리테스트 — 화면 로직 */
{
  const C = window.MALLANG_CONFIG;
  const { CHARS, ORDER, BY_MBTI, svg, TESTS, AXES, score } = window.Mallang;
  const $app = document.getElementById('app');
  const $modal = document.getElementById('modal');
  const $toast = document.getElementById('toast');
  const byId = (id) => TESTS.find((t) => t.id === id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const go = (h) => { location.hash = h; };
  const thumbChar = { friend: 'whale', love: 'duck', chat: 'penguin' };
  const NOTE = '재미로 보는 테스트이며 공식 MBTI® 검사가 아니에요. 말랑마을 친구들은 이 사이트의 오리지널 캐릭터예요.';

  let play = null; // { id, step, answers }

  /* ── 공통 조각 ───────────────────────── */
  const top = (back) => `
    <header class="top">
      ${back ? `<button class="icon-btn" data-act="back" aria-label="뒤로">←</button>` : `<span class="logo">${svg('hamster')}말랑마을</span>`}
      ${back ? `<a class="logo" href="#/">말랑마을</a>` : ''}
    </header>`;

  const testCard = (t) => `
    <button class="tcard" data-go="#/t/${t.id}">
      <span class="thumb" style="background:${CHARS[thumbChar[t.id] || 'sheep'].color}">${svg(thumbChar[t.id] || 'sheep')}</span>
      <span><b>${esc(t.short)}</b><small>${t.questions.length}문항 · ${t.time} · 16유형</small></span>
    </button>`;

  /* ── 방문자 분석 (GA4) ─────────────── */
  function track(name, params = {}) {
    try { if (window.gtag) gtag('event', name, params); } catch (e) {}
  }
  (function initGA() {
    if (!C.GA4_ID) return;
    const s = document.createElement('script');
    s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(C.GA4_ID)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', C.GA4_ID, { send_page_view: false });
  })();
  function pageView() {
    track('page_view', { page_location: location.href, page_path: location.pathname + location.hash, page_title: document.title });
  }

  /* ── 광고: 카카오 애드핏 ─────────────── */
  function adfit(slot) {
    const u = C.ADFIT.enabled && C.ADFIT.units[slot];
    if (!u || !u.id) return '';
    return `<div class="ad"><small class="ad-label">광고</small><ins class="kakao_ad_area" style="display:none" data-ad-unit="${esc(u.id)}" data-ad-width="${+u.w}" data-ad-height="${+u.h}"></ins></div>`;
  }
  function loadAdfit() {
    // 화면이 바뀔 때마다 새로 그려진 광고 자리를 채우도록 스크립트를 다시 붙여요.
    if (!C.ADFIT.enabled || !$app.querySelector('.kakao_ad_area')) return;
    const old = document.getElementById('adfit-js');
    if (old) old.remove();
    const s = document.createElement('script');
    s.id = 'adfit-js'; s.async = true; s.src = 'https://t1.daumcdn.net/kas/static/ba.min.js';
    document.body.appendChild(s);
  }

  /* ── 제휴: 쿠팡 파트너스 ─────────────── */
  function coupang(charId) {
    if (!C.COUPANG.enabled) return '';
    const item = C.COUPANG.links[charId];
    const b = C.COUPANG.banner;
    if (!item && !(b && b.src)) return '';
    return `<div class="ad">
      ${item ? `<a class="reco" href="${esc(item.url)}" target="_blank" rel="sponsored noopener" data-track="coupang_click" data-char="${charId}">
        <small>${esc(CHARS[charId].mbti)} ${esc(CHARS[charId].name)} 유형에게 추천하는 아이템</small><b>${esc(item.name)} →</b>
      </a>` : ''}
      ${b && b.src ? `<iframe src="${esc(b.src)}" width="${+b.w}" height="${+b.h}" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" loading="lazy" style="margin-top:10px;max-width:100%"></iframe>` : ''}
      <div class="disc">${esc(C.COUPANG.disclosure)}</div></div>`;
  }

  /* ── 화면 ───────────────────────────── */
  function home() {
    const main = TESTS[0];
    $app.innerHTML = `
      ${top(false)}
      <section class="hero">
        <span class="badge">MBTI 캐릭터 테스트</span>
        <h1>${esc(main.title)}</h1>
        <p>${esc(main.desc)}</p>
        <div class="parade">
          ${ORDER.map((id, i) => `<button data-go="#/r/friend/${id}"><span class="bob" style="display:block;animation-delay:${(i % 4) * 0.2 + Math.floor(i / 4) * 0.1}s">${svg(id)}</span><b>${CHARS[id].mbti}</b>${CHARS[id].name}</button>`).join('')}
        </div>
        <div class="meta"><span class="chip">${main.questions.length}문항</span><span class="chip">${main.time}</span><span class="chip">16가지 유형</span></div>
        <button class="btn" data-go="#/t/${main.id}">MBTI 테스트 시작하기</button>
      </section>
      ${adfit('home')}
      <h2 class="section-title">MBTI 4가지 지표로 분석해요</h2>
      <div class="axes">${AXES.map((x) => `
        <div class="axis"><small>${x.q}</small>
          <div><b>${x.a}</b> ${x.an}<i>vs</i>${x.bn} <b>${x.b}</b></div>
        </div>`).join('')}
      </div>
      <h2 class="section-title">다른 MBTI 테스트도 해볼까?</h2>
      <div class="cards">${TESTS.map(testCard).join('')}</div>
      <p class="foot">${NOTE}<br><a href="privacy.html">개인정보처리방침</a></p>`;
    loadAdfit();
  }

  function intro(t) {
    const c = thumbChar[t.id] || 'sheep';
    $app.innerHTML = `
      ${top(true)}
      <section class="intro slide">
        <div class="big bob">${svg(c, { bg: true })}</div>
        <h1>${esc(t.title)}</h1>
        <p>${esc(t.desc)}</p>
        <div class="meta"><span class="chip">${t.questions.length}문항</span><span class="chip">${t.time}</span><span class="chip">16가지 유형</span></div>
        <button class="btn" data-act="start" data-id="${t.id}">테스트 시작하기</button>
      </section>`;
  }

  function question() {
    const t = byId(play.id);
    const q = t.questions[play.step];
    const peek = ORDER[(play.step * 3 + t.id.length) % ORDER.length];
    $app.innerHTML = `
      ${top(true)}
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${t.questions.length}" aria-valuenow="${play.step}"><i style="width:${(play.step / t.questions.length) * 100}%"></i></div>
      <section class="qbox slide">
        <div class="qnum">Q${play.step + 1}. <span style="color:var(--sub)">/ ${t.questions.length}</span></div>
        <span class="peek">${svg(peek)}</span>
        <h2>${esc(q.q)}</h2>
        <div class="answers${q.a.length === 2 ? ' two' : ''}">
          ${q.a.map((a, i) => `<button class="answer" data-act="pick" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${esc(a.t)}</span></button>`).join('')}
        </div>
      </section>`;
    requestAnimationFrame(() => { const i = $app.querySelector('.progress i'); if (i) i.style.width = `${((play.step + 0.5) / t.questions.length) * 100}%`; });
  }

  function loading(t, res) {
    const rid = BY_MBTI[res.mbti];
    const picks = [rid, ...ORDER.filter((x) => x !== rid)].slice(0, 3).sort(() => Math.random() - 0.5);
    $app.innerHTML = `
      <section class="loading">
        <div class="row">${picks.map((id) => svg(id)).join('')}</div>
        <h2>MBTI 분석 중…</h2>
        <p>16마리 말랑 친구 중 나와 닮은 친구를 찾고 있어요</p>
      </section>`;
    setTimeout(() => { try { sessionStorage.setItem('mine', `${t.id}/${rid}`); sessionStorage.setItem('pct', JSON.stringify(res.pct)); } catch (e) {} go(`#/r/${t.id}/${rid}`); }, 1600);
  }

  function bars(pct) {
    return `<div class="box"><h3>나의 MBTI 지표</h3><div class="bars">${AXES.map((x, i) => {
      const L = pct[i] >= 50;
      return `<div class="bar">
        <span class="${L ? 'on' : ''}">${x.a} ${x.an}</span>
        <div class="track${L ? '' : ' r'}"><i style="width:${L ? pct[i] : 100 - pct[i]}%"></i></div>
        <span class="${L ? '' : 'on'}">${x.bn} ${x.b}</span>
        <em>${L ? x.a : x.b} ${L ? pct[i] : 100 - pct[i]}%</em>
      </div>`; }).join('')}</div></div>`;
  }

  function result(t, rid) {
    const r = t.results[rid], c = CHARS[rid];
    let mine = false, pct = null;
    try {
      mine = sessionStorage.getItem('mine') === `${t.id}/${rid}`;
      if (mine) pct = JSON.parse(sessionStorage.getItem('pct'));
    } catch (e) {}
    const others = TESTS.filter((x) => x.id !== t.id);
    const mate = (k, label) => {
      const m = c[k];
      return `<button data-go="#/r/${t.id}/${m}">
        <small>${label}</small>${svg(m)}<b>${CHARS[m].mbti} ${CHARS[m].name}</b><em>${esc(t.results[m].title)}</em>
      </button>`;
    };
    const tags = r.tags || TESTS[0].results[rid].tags;
    $app.innerHTML = `
      ${top(true)}
      <section class="result slide">
        ${mine ? '' : `<div class="friend-banner">나는 어떤 유형일까? 테스트로 확인해 봐요 👀</div>`}
        <div class="rhead" style="background:${c.color}">
          <p class="pre">${esc(t.short)}</p>
          <div class="mbti" style="color:${c.accent}">${c.mbti}</div>
          <h2 class="rtitle">${esc(r.title)}</h2>
          <span class="rart bob">${svg(rid)}</span>
          <h1 class="rname">${c.name}</h1>
          <div class="tags">${tags.map((x) => `<span>#${esc(x)}</span>`).join('')}</div>
        </div>
        ${pct && pct.length === 4 ? bars(pct) : ''}
        <div class="box"><p>${esc(r.summary)}</p></div>
        ${adfit('result')}
        <div class="box" style="--dot:${c.accent}">
          <h3>${c.mbti} ${c.name} 유형의 특징</h3>
          <ul>${r.traits.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        </div>
        <div class="box tip" style="background:${c.color}">"${esc(r.tip)}"</div>
        <div class="match">${mate('best', 'MBTI 찰떡궁합 💗')}${mate('worst', '조금 안 맞아요 💦')}</div>
        ${coupang(rid)}
        <div class="share">
          <h3>${mine ? '친구에게 결과 공유하기' : '나도 테스트 해보기'}</h3>
          ${mine ? '' : `<button class="btn" data-go="#/t/${t.id}">나도 테스트 하기</button>`}
          <button class="btn kakao" data-act="kakao" data-t="${t.id}" data-r="${rid}">카카오톡으로 공유하기</button>
          <div class="two">
            <button class="btn ghost small" data-act="copy" data-t="${t.id}" data-r="${rid}">링크 복사</button>
            <button class="btn ghost small" data-act="image" data-t="${t.id}" data-r="${rid}">이미지 저장</button>
          </div>
          ${mine ? `<button class="btn ghost small" data-act="start" data-id="${t.id}">다시 하기</button>` : ''}
        </div>
        <div class="more">
          <h2 class="section-title" style="margin-left:0">16유형 말랑 도감</h2>
          <div class="dex">${ORDER.map((id) => `<button data-go="#/r/${t.id}/${id}" class="${id === rid ? 'me' : ''}">${svg(id)}<b>${CHARS[id].mbti}</b></button>`).join('')}</div>
          <h2 class="section-title" style="margin-left:0">다른 MBTI 테스트도 해볼까?</h2>
          <div class="cards">${others.map(testCard).join('')}</div>
        </div>
        ${adfit('result_bottom')}
        <p class="foot">${NOTE}<br><a href="privacy.html">개인정보처리방침</a></p>
      </section>`;
    loadAdfit();
  }

  /* ── 라우터 ─────────────────────────── */
  function route() {
    const [, view, a, b] = (location.hash || '#/').split('/');
    const t = a && byId(a);
    window.scrollTo(0, 0);
    setTimeout(pageView, 0);
    if (view === 't' && t) return intro(t);
    if (view === 'q' && t) {
      if (!play || play.id !== t.id) play = { id: t.id, step: 0, answers: [] };
      return question();
    }
    if (view === 'r' && t && t.results[b]) return result(t, b);
    home();
  }

  /* ── 공유 ───────────────────────────── */
  const shareUrl = (tid, rid) => `${C.SITE_URL}r/${tid}/${rid}/`;
  function toast(msg) {
    $toast.textContent = msg; $toast.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => $toast.classList.remove('on'), 2000);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove(); return ok;
    }
  }
  let kakaoErr = '';
  window.initKakao = () => {
    try {
      if (window.Kakao && !Kakao.isInitialized()) Kakao.init(C.KAKAO_JS_KEY);
    } catch (e) { kakaoErr = '초기화 실패: ' + (e.message || e); console.error('[Kakao]', e); }
  };
  async function kakaoShare(tid, rid) {
    const t = byId(tid), r = t.results[rid], c = CHARS[rid];
    const url = shareUrl(tid, rid);
    let reason = '';
    if (!window.Kakao) reason = '카카오 스크립트를 불러오지 못했어요 (광고 차단 앱 또는 네트워크 확인)';
    else {
      window.initKakao();
      if (!Kakao.isInitialized()) reason = kakaoErr || 'JavaScript 키 초기화에 실패했어요';
      else if (!Kakao.Share) reason = '카카오 SDK 버전에 공유 기능이 없어요';
      else {
        try {
          Kakao.Share.sendDefault({
            objectType: 'feed',
            content: {
              title: `나는 ${c.mbti} ${c.name}! "${r.title}"`,
              description: `${t.short} 너는 어떤 유형이야?`,
              imageUrl: `${C.SITE_URL}assets/og/${tid}-${rid}.png`,
              imageWidth: 1200, imageHeight: 630,
              link: { mobileWebUrl: url, webUrl: url },
            },
            buttons: [
              { title: '결과 보기', link: { mobileWebUrl: url, webUrl: url } },
              { title: '나도 해보기', link: { mobileWebUrl: C.SITE_URL, webUrl: C.SITE_URL } },
            ],
          });
          return;
        } catch (e) { reason = '공유 실패: ' + (e.message || e); console.error('[Kakao]', e); }
      }
    }
    console.warn('[Kakao] ' + reason);
    if (navigator.share) {
      try { await navigator.share({ title: C.SITE_NAME, text: `나는 ${c.mbti} ${c.name}! ${t.short}`, url }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    const copied = await copy(url);
    showMsg(`카카오톡 공유를 열지 못했어요.<br><small>${esc(reason)}</small><br><br>${copied ? '대신 링크를 복사했어요. 카톡에 붙여넣기 해 주세요!' : ''}`);
  }
  function showMsg(html) {
    $modal.innerHTML = `<div class="sheet"><p>${html}</p><button class="btn ghost small" data-act="close">닫기</button></div>`;
    $modal.hidden = false;
  }

  /* ── 결과 이미지 만들기 ─────────────── */
  function svgImage(id) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => res(img); img.onerror = rej;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(id));
    });
  }
  function wrap(ctx, text, maxW) {
    const out = []; let cur = '';
    for (const ch of text) { if (ctx.measureText(cur + ch).width > maxW && cur) { out.push(cur); cur = ch; } else cur += ch; }
    if (cur) out.push(cur); return out;
  }
  async function makeImage(tid, rid) {
    const t = byId(tid), r = t.results[rid], c = CHARS[rid];
    try { await document.fonts.ready; } catch (e) {}
    const W = 1080, H = 1350, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    x.fillStyle = c.color; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.arc(W / 2, 560, 330, 0, Math.PI * 2); x.fill();
    x.textAlign = 'center'; x.fillStyle = '#3A2E28';
    x.font = '44px Jua, sans-serif'; x.globalAlpha = .65; x.fillText(t.short, W / 2, 120); x.globalAlpha = 1;
    x.fillStyle = c.accent; x.font = '120px Jua, sans-serif'; x.fillText(c.mbti, W / 2, 245);
    x.fillStyle = '#3A2E28'; x.font = '60px Jua, sans-serif'; x.fillText(`${r.title} ${c.name}`, W / 2, 330);
    const img = await svgImage(rid); x.drawImage(img, W / 2 - 290, 340, 580, 580);
    x.font = '40px Jua, sans-serif';
    const tags = (r.tags || TESTS[0].results[rid].tags).map((s) => '#' + s).join('  ');
    x.fillText(tags, W / 2, 990);
    x.font = '38px "Gowun Dodum", sans-serif'; x.fillStyle = '#5A4A40';
    wrap(x, r.tip, 900).slice(0, 3).forEach((l, i) => x.fillText(l, W / 2, 1080 + i * 56));
    x.font = '34px Jua, sans-serif'; x.fillStyle = '#3A2E28'; x.globalAlpha = .6;
    x.fillText(C.SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), W / 2, 1290);
    return cv.toDataURL('image/png');
  }
  async function showImage(tid, rid) {
    $modal.innerHTML = `<div class="sheet"><p>이미지를 만드는 중…</p></div>`; $modal.hidden = false;
    try {
      const url = await makeImage(tid, rid);
      $modal.innerHTML = `<div class="sheet">
        <img src="${url}" alt="결과 이미지">
        <p>이미지를 길게 눌러서 저장해 주세요</p>
        <div class="share two" style="margin:0">
          <a class="btn small" href="${url}" download="mallang-${tid}-${rid}.png" style="text-decoration:none">다운로드</a>
          <button class="btn ghost small" data-act="close">닫기</button>
        </div></div>`;
    } catch (e) {
      $modal.innerHTML = `<div class="sheet"><p>이미지를 만들지 못했어요. 화면을 캡처해 주세요!</p><button class="btn ghost small" data-act="close">닫기</button></div>`;
    }
  }

  /* ── 이벤트 ─────────────────────────── */
  document.addEventListener('click', async (e) => {
    const tr = e.target.closest('[data-track]');
    if (tr) track(tr.dataset.track, { char: tr.dataset.char || '' });
    const el = e.target.closest('[data-go],[data-act]');
    if (!el) { if (e.target === $modal) $modal.hidden = true; return; }
    if (el.dataset.go) return go(el.dataset.go);
    const { act } = el.dataset;
    if (act === 'back') {
      if (play && location.hash.startsWith('#/q/') && play.step > 0) { play.step--; play.answers.pop(); return question(); }
      return history.length > 1 ? history.back() : go('#/');
    }
    if (act === 'start') { track('test_start', { test: el.dataset.id }); play = { id: el.dataset.id, step: 0, answers: [] }; return location.hash === `#/q/${play.id}` ? question() : go(`#/q/${play.id}`); }
    if (act === 'pick') {
      if (el.disabled) return;
      $app.querySelectorAll('.answer').forEach((b) => (b.disabled = true));
      el.classList.add('on');
      const t = byId(play.id);
      play.answers.push(+el.dataset.i);
      setTimeout(() => {
        if (play.answers.length >= t.questions.length) { const res = score(t, play.answers); track('test_complete', { test: t.id, mbti: res.mbti }); return loading(t, res); }
        play.step++; question();
      }, 220);
      return;
    }
    if (act === 'kakao') { track('share', { method: 'kakao', test: el.dataset.t }); return kakaoShare(el.dataset.t, el.dataset.r); }
    if (act === 'copy') track('share', { method: 'link', test: el.dataset.t });
    if (act === 'copy') return toast((await copy(shareUrl(el.dataset.t, el.dataset.r))) ? '링크를 복사했어요! 친구에게 붙여넣기 해보세요' : '복사에 실패했어요');
    if (act === 'image') track('share', { method: 'image', test: el.dataset.t });
    if (act === 'image') return showImage(el.dataset.t, el.dataset.r);
    if (act === 'close') { $modal.hidden = true; }
  });

  window.addEventListener('hashchange', route);
  route();
}
