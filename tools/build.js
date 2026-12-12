/* 공유용 이미지와 결과별 공유 페이지를 만들어요.
 * 실행: node tools/build.js   (playwright 필요)
 * 만드는 것:
 *   assets/og/main.png, assets/og/{test}.png, assets/og/{test}-{char}.png  (1200x630)
 *   assets/chars/{char}.png (600x600), assets/favicon.svg
 *   r/{test}/{char}/index.html  (카톡/SNS 미리보기 태그 + 본 페이지로 이동)
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const M = require('../js/characters.js');
global.Mallang = { ORDER: M.ORDER };
const { TESTS } = require('../js/tests.js');

const ROOT = path.join(__dirname, '..');
const cfgSrc = fs.readFileSync(path.join(ROOT, 'js/config.js'), 'utf8');
const SITE_URL = cfgSrc.match(/SITE_URL:\s*'([^']+)'/)[1];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mk = (p) => fs.mkdirSync(path.join(ROOT, p), { recursive: true });

const FONT = `<link href="https://fonts.googleapis.com/css2?family=Jua&family=Gowun+Dodum&display=swap" rel="stylesheet">`;
const page = (body, css = '') => `<!DOCTYPE html><html><head><meta charset="utf-8">${FONT}<style>
  *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:Jua,sans-serif;color:#3A2E28}${css}</style></head><body>${body}</body></html>`;

function ogMain() {
  return page(`
    <div class="w">
      <div class="t"><span class="badge">MBTI 캐릭터 테스트</span><h1>나의 MBTI<br>말랑 캐릭터는?</h1><p>16유형 말랑마을 친구 중<br>나와 꼭 닮은 친구는 누구?</p></div>
      <div class="g">${M.ORDER.map((id) => `<div>${M.svg(id)}<b>${M.CHARS[id].mbti}</b></div>`).join('')}</div>
    </div>`, `
    .w{height:100%;background:#FFF1E4;display:grid;grid-template-columns:500px 1fr;align-items:center;padding:0 40px 0 60px;gap:20px}
    .badge{display:inline-block;background:#3A2E28;color:#fff;font-size:28px;padding:6px 20px;border-radius:99px}
    h1{font-size:78px;line-height:1.12;margin:18px 0 16px;font-weight:400}p{font-family:'Gowun Dodum';font-size:28px;margin:0;color:#8A7A70;line-height:1.4}
    .g{display:grid;grid-template-columns:repeat(4,1fr);gap:0 6px;background:#fff;border-radius:36px;padding:12px 16px}
    .g div{text-align:center}.g svg{width:112px;display:block;margin:0 auto}.g b{font-weight:400;font-size:20px;display:block;margin-top:-6px}`);
}
function ogTest(t, cid) {
  const c = M.CHARS[cid];
  return page(`
    <div class="w" style="background:${c.color}">
      <div class="t"><small>말랑마을 심리테스트</small><h1>${esc(t.title).replace(/\n/g, '<br>')}</h1><p>${t.questions.length}문항 · MBTI 16유형</p></div>
      <div class="a">${M.svg(cid, { bg: false })}</div>
    </div>`, `
    .w{height:100%;display:grid;grid-template-columns:1fr 470px;align-items:center;padding:0 40px 0 72px}
    small{font-size:30px;color:${c.accent}}h1{font-size:80px;line-height:1.12;margin:10px 0 16px;font-weight:400}p{font-family:'Gowun Dodum';font-size:30px;margin:0;color:#6F6158}
    .a{background:rgba(255,255,255,.6);border-radius:50%;width:470px;height:470px;display:grid;place-items:center}.a svg{width:430px}`);
}
function ogResult(t, cid) {
  const c = M.CHARS[cid], r = t.results[cid];
  return page(`
    <div class="w" style="background:${c.color}">
      <div class="t"><small>${esc(t.short)}</small><div class="m" style="color:${c.accent}">${c.mbti}</div><h2>${esc(r.title)}</h2><h1>나는 ${c.name}!</h1>
      <div class="tags">${(r.tags || TESTS[0].results[cid].tags).map((x) => `<span>#${esc(x)}</span>`).join('')}</div></div>
      <div class="a">${M.svg(cid)}</div>
    </div>`, `
    .w{height:100%;display:grid;grid-template-columns:1fr 470px;align-items:center;padding:0 40px 0 72px}
    small{font-size:28px;opacity:.7}.m{font-size:110px;line-height:1;margin-top:10px;letter-spacing:3px}h2{font-size:44px;margin:6px 0 0;font-weight:400;line-height:1.2}h1{font-size:64px;margin:2px 0 18px;font-weight:400;line-height:1.1}
    .tags{display:flex;gap:10px;flex-wrap:wrap}.tags span{background:rgba(255,255,255,.75);border-radius:99px;padding:6px 18px;font-size:28px}
    .a{background:rgba(255,255,255,.6);border-radius:50%;width:470px;height:470px;display:grid;place-items:center}.a svg{width:430px}`);
}
const thumbChar = { friend: 'whale', love: 'duck', chat: 'penguin' };

function sharePage(t, cid) {
  const c = M.CHARS[cid], r = t.results[cid];
  const title = `나는 ${c.mbti} ${c.name}! "${r.title}" | ${t.short}`;
  const desc = `${r.summary.split('.')[0]}. 너는 어떤 친구야? 지금 테스트해 봐!`;
  const img = `${SITE_URL}assets/og/${t.id}-${cid}.png`;
  const url = `${SITE_URL}r/${t.id}/${cid}/`;
  return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
<script>location.replace('../../../#/r/${t.id}/${cid}');</script>
</head><body><a href="../../../#/r/${t.id}/${cid}">결과 보러 가기</a></body></html>`;
}

(async () => {
  ['assets/og', 'assets/chars'].forEach(mk);
  for (const d of ['assets/og', 'assets/chars', 'r']) fs.rmSync(path.join(ROOT, d), { recursive: true, force: true });
  ['assets/og', 'assets/chars'].forEach(mk);
  fs.writeFileSync(path.join(ROOT, 'assets/favicon.svg'), M.svg('hamster', { bg: true }));

  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const shot = async (html, file) => {
    await p.setContent(html, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(ROOT, file) });
  };
  await shot(ogMain(), 'assets/og/main.png');
  for (const t of TESTS) {
    await shot(ogTest(t, thumbChar[t.id] || 'sheep'), `assets/og/${t.id}.png`);
    for (const cid of M.ORDER) {
      await shot(ogResult(t, cid), `assets/og/${t.id}-${cid}.png`);
      mk(`r/${t.id}/${cid}`);
      fs.writeFileSync(path.join(ROOT, `r/${t.id}/${cid}/index.html`), sharePage(t, cid));
    }
  }
  const sq = await b.newPage({ viewport: { width: 600, height: 600 } });
  for (const cid of M.ORDER) {
    await sq.setContent(`<body style="margin:0">${M.svg(cid, { bg: true }).replace('<svg', '<svg width="600" height="600"')}</body>`);
    await sq.screenshot({ path: path.join(ROOT, `assets/chars/${cid}.png`), omitBackground: true });
  }
  await b.close();
  console.log('done:', TESTS.length * M.ORDER.length, 'result pages');
})();
