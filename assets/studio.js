// 프로젝트 컴포넌트 편집: 설정값으로 assets/project.css를 만들고, 미리보기에 바로 입힌다
const $ = (s) => document.querySelector(s);
const PAGE = 'career-juice.html', CSS = 'assets/project.css', KEY = 'project-studio';
const BASE = {
  w: 1040, gapProj: 80, gapSkill: 34, rule: 'off', order: ['result', 'chart', 'skill'],
  title: 20, titleW: 'bold', date: 'right',
  tag: 'box', role: 'on',
  result: 16, resultW: 'normal', resultStyle: 'plain',
  chart: 'on', cols: '2', barH: 13, before: 'light',
  skill: 16.5, mark: 'none',
  label: 'on', body: 15, lh: 1.75, gapRow: 6,
  idPos: 'left', tocPos: 'left', first: 'id', sideW: 148, sideGap: 28, sideTop: 84, stick: 'on', sideLine: 'off',
  name: 23, job: 'on', contact: 'on', ct: 12,
  tocHead: 'on', toc: 13.5, tocGap: 12, tocMark: 'bold', tocSub: 'off',
  // 정렬: Dir 배치 방향(col 세로로, row 가로로), H 가로 정렬(l c r), V 세로 정렬(t m b)
  personDir: 'col', personH: 'l', personV: 't', tocDir: 'col', tocH: 'l', tocV: 't',
  docH: 'c', headH: 'l', ganttH: 'l',
  titleH: 'l', titleV: 'm', metaDir: 'row', metaH: 'l', metaV: 'm',
  resDir: 'col', resH: 'l', resV: 't', chartH: 'l', chartV: 't',
  itemDir: 'col', itemH: 'l', itemV: 't', headW: 230,
  bodyDir: 'row', bodyH: 'l', bodyV: 't', listDir: 'col', listH: 'l', listV: 't',
};
// 지금 쓰는 모양. '처음 모양으로'를 누르면 여기로 돌아온다 (BASE는 스타일 파일의 원래 값이라 바꾸지 않는다)
const START = { ...BASE, name: 16, metaDir: 'half', metaH: 'r', metaV: 't' };
const PRESET = {
  '기본': {},
  '촘촘하게': { gapProj: 52, gapSkill: 22, gapRow: 3, lh: 1.6, body: 14.5, title: 19, result: 15, skill: 15.5, barH: 11 },
  '여유 있게': { gapProj: 120, gapSkill: 46, gapRow: 12, lh: 1.85, body: 15.5, title: 22, result: 17, skill: 17 },
};
const range = (k, t, min, max, step, u = 'px') => ({ k, t, min, max, step, u });
const pick = (k, t, o) => ({ k, t, o });
const ON = { on: '보이기', off: '숨기기' };
const SIDE = { left: '왼쪽', right: '오른쪽', off: '숨기기' };
const DIR = { col: '세로로', row: '가로로' }, HA = { l: '왼쪽', c: '가운데', r: '오른쪽' }, VA = { t: '위', m: '가운데', b: '아래' };
// 한 항목의 정렬 설정 세 개. 세로 정렬은 나란히 놓였을 때만 뜻이 있어, 그때만 켠다
const align = (k, need = (s) => s[k + 'Dir'] === 'row', dir = true) => [
  ...(dir ? [pick(k + 'Dir', '배치', DIR)] : []), pick(k + 'H', '가로 정렬', HA), { ...pick(k + 'V', '세로 정렬', VA), need },
];
const ALLH = ['titleH', 'metaH', 'resH', 'chartH', 'itemH', 'bodyH', 'listH'];
const GROUPS = [
  { id: 'side', t: '왼쪽·오른쪽 사이드바', f: [pick('idPos', '인적사항', SIDE), pick('tocPos', '목차', SIDE), pick('first', '같은 쪽일 때', { id: '인적사항 먼저', toc: '목차 먼저' }), range('sideW', '사이드바 폭', 120, 260, 4), range('sideGap', '본문과 간격', 12, 80, 2), range('sideTop', '시작 높이', 0, 420, 4), pick('stick', '스크롤하면', { on: '위에 붙기', off: '같이 올라가기' }), pick('sideLine', '본문 쪽 선', { off: '없음', on: '가는 선' })] },
  { id: 'person', t: '인적사항', f: [range('name', '이름 크기', 15, 36, .5), pick('job', '직무', ON), pick('contact', '연락처', ON), range('ct', '연락처 크기', 10, 16, .5), ...align('person')] },
  { id: 'toc', t: '목차', f: [pick('tocHead', "'목차' 글자", ON), range('toc', '글자 크기', 11, 18, .5), range('tocGap', '항목 사이', 2, 30, 1), pick('tocMark', '지금 위치', { bold: '굵게', under: '밑줄', bar: '왼쪽 선', none: '진하게만' }), pick('tocSub', '프로젝트 이름', ON), ...align('toc')] },
  { id: 'doc', t: '문서 제목·대항목·간트차트', f: [pick('docH', '문서 제목', HA), pick('headH', '대항목', HA), pick('ganttH', '간트 프로젝트명', HA)] },
  { id: 'all', t: '전체 배치', f: [range('w', '전체 폭', 760, 1280, 20), range('gapProj', '프로젝트 사이', 24, 160, 4), pick('rule', '사이 구분선', { off: '없음', on: '가는 선' })], order: true },
  { id: 'title', t: '프로젝트명과 기간', f: [range('title', '글자 크기', 15, 30, .5), pick('titleW', '굵기', { bold: '굵게', normal: '보통' }), pick('date', '기간 배치', { below: '세로로', right: '가로로' }), ...align('title', (s) => s.date === 'right', false)] },
  { id: 'meta', t: '과제·기술·역할', f: [pick('tag', '과제·기술', { box: '상자', line: '한 줄', off: '숨기기' }), pick('role', '역할', ON), pick('metaDir', '배치', { half: '반반', row: '가로로', col: '세로로' }), ...align('meta', (s) => s.metaDir !== 'col', false)] },
  { id: 'result', t: '성과 문구', f: [range('result', '글자 크기', 14, 28, .5), pick('resultW', '굵기', { normal: '보통', bold: '굵게' }), pick('resultStyle', '모양', { bar: '왼쪽 선', plain: '글자만', under: '밑줄', fill: '바탕색' }), ...align('res')] },
  { id: 'chart', t: '그래프와 수치', f: [pick('chart', '표시', ON), pick('cols', '배치', { 1: '세로로', 2: '가로로' }), range('barH', '막대 두께', 6, 26, 1), pick('before', '이전 막대', { light: '연한 색', hatch: '빗금', line: '테두리만' }), ...align('chart', (s) => s.cols === '2', false)] },
  { id: 'skill', t: '항목 제목', f: [range('skill', '글자 크기', 13, 24, .5), pick('mark', '앞 기호', { none: '없음', '#': '#', '*': '*', '›': '›', '■': '■' }), range('gapSkill', '항목 사이', 10, 80, 2), ...align('item'), { ...range('headW', '제목 칸 폭', 120, 380, 10), need: (s) => s.itemDir === 'row' || s.resDir === 'row' }] },
  { id: 'body', t: '상황·행동·결과', f: [pick('label', '라벨', ON), range('body', '글자 크기', 13, 20, .5), range('lh', '줄 간격', 1.3, 2.2, .05, ''), range('gapRow', '줄 사이', 0, 24, 1), ...align('body', (s) => s.bodyDir === 'row' && s.label === 'on')] },
  { id: 'list', t: '구현 범위·협업 목록', f: align('list') },
];

// 기본값과 다른 정렬만 CSS로 만든다
function alignCss(s, p, t, add) {
  const J = { l: 'flex-start', c: 'center', r: 'flex-end' }, T = { l: 'left', c: 'center', r: 'right' }, V = { t: 'flex-start', m: 'center', b: 'flex-end' };
  const out = [], wide = [], pc = [], q = (sel, body) => pc.push(`${sel.split(',').map((x) => p + x).join(',')}{${body}}`);
  const on = (...ks) => ks.some((k) => s[k] !== BASE[k]);
  // 사이드바
  if (on('personDir', 'personH', 'personV')) {
    wide.push(s.personDir === 'row' ? `${t} .id{display:flex;flex-wrap:wrap;gap:8px 18px;justify-content:${J[s.personH]};align-items:${V[s.personV]}}` : `${t} .id{display:block}`);
    if (s.personDir === 'row') wide.push(`${t} .ct{margin-top:0}`);
    wide.push(`${t} .id,${t} .id div{text-align:${T[s.personH]}}`);
  }
  if (on('tocDir', 'tocH', 'tocV')) {
    wide.push(`${t} nav{text-align:${T[s.tocH]}}`);
    wide.push(s.tocDir === 'row' ? `${t} nav>ol{display:flex;flex-flow:row wrap;justify-content:${J[s.tocH]};align-items:${V[s.tocV]}}` : `${t} nav ol{justify-items:${T[s.tocH] === 'left' ? 'start' : T[s.tocH] === 'right' ? 'end' : 'center'}}`);
  }
  // 문서
  if (on('docH')) out.push(`body.j main .doc-t{text-align:${T[s.docH]}!important${s.docH === 'l' ? ';margin-right:0' : ''}}`);
  if (on('headH')) out.push(`body.j main section h2{text-align:${T[s.headH]}}`);
  if (on('ganttH')) out.push(`@media (min-width:761px){body.j main .tl .t{text-align:${T[s.ganttH]}}body.j main .tl .axis>span:first-child{text-align:${T[s.ganttH]}}}`);
  // 프로젝트명과 기간
  if (on('titleH')) {
    add('>header h3', `text-align:${T[s.titleH]}`);
    if (s.date === 'right' && s.titleH === 'c') q('>header h3', 'padding:0 170px');
    if (s.date === 'below') add('>header .meta dd:nth-of-type(2)', `text-align:${T[s.titleH]}`);
  }
  if (s.date === 'right') { const free = s.title * 1.55 - 21; q('>header .meta dd:nth-of-type(2)', `top:${Math.round(s.titleV === 't' ? 0 : s.titleV === 'b' ? free : free / 2)}px`); }
  // 과제·기술·역할
  if (s.metaDir === 'half') {
    // 왼쪽 절반은 역할, 오른쪽 절반은 과제·기술
    if (s.metaH === 'r') {
      // 상자가 절반을 넘쳐 다음 줄로 내려가도 오른쪽에 붙는다
      q('>header .meta', `justify-content:flex-end;align-items:${V[s.metaV]}`);
      q('>header .meta dd:nth-of-type(3)', 'order:1;width:auto;flex:0 0 calc(50% - 16px)');
      q('>header .meta dd:nth-of-type(1)', 'order:2;margin-left:auto');
      q('>header .meta dd:nth-of-type(4)', 'order:3');
    } else {
      const side = s.metaH === 'c' ? 'center' : 'start';
      q('>header .meta', `display:grid;grid-template-columns:1fr 1fr;gap:6px 32px;align-items:${V[s.metaV]}`);
      q('>header .meta dd:nth-of-type(3)', 'grid-area:2/1/span 2;width:auto');
      q('>header .meta dd:nth-of-type(1)', `grid-area:2/2;justify-self:${side}`);
      q('>header .meta dd:nth-of-type(4)', `grid-area:3/2;justify-self:${side}`);
      if (s.date === 'below') q('>header .meta dd:nth-of-type(2)', 'grid-area:1/1/auto/span 2');
    }
  } else if (on('metaDir', 'metaH', 'metaV')) {
    add('>header .meta', s.metaDir === 'row' ? `justify-content:${J[s.metaH]};align-items:${V[s.metaV]}` : `flex-direction:column;flex-wrap:nowrap;align-items:${J[s.metaH]}`);
    add('>header .meta dd:nth-of-type(3)', `text-align:${T[s.metaH]}`);
    if (s.metaDir === 'col' && s.tag === 'line') add('>header .meta dd:nth-of-type(4)::before', 'content:none');
  }
  // 성과
  if (on('resH')) { add(' .res', `text-align:${T[s.resH]}`); if (s.resultStyle === 'under') add(' .result', `margin-left:${s.resH === 'l' ? 0 : 'auto'};margin-right:${s.resH === 'r' ? 0 : 'auto'}`); }
  if (s.resDir === 'row') { q(' .res', `display:grid;grid-template-columns:${s.headW}px 1fr;gap:20px;align-items:${V[s.resV]}`); q(' .result', 'margin-top:0'); q(' .res h4', 'text-align:left'); }
  // 그래프와 수치
  if (on('chartH')) {
    q(' .cmp', `grid-template-columns:${s.cols === '2' ? 'repeat(2,minmax(0,380px))' : 'minmax(0,560px)'};justify-content:${J[s.chartH]}`);
    add(' .nums', `justify-content:${J[s.chartH]}`); add(' .nums>div', `text-align:${T[s.chartH]}`); add('>div>.ref', `text-align:${T[s.chartH]}`);
  }
  if (s.cols === '1') q(' .nums', `flex-direction:column;align-items:${J[s.chartH]}`);
  if (s.cols === '2' && on('chartV')) q(' .cmp,>div>.nums', `align-items:${V[s.chartV]}`);
  // 항목 제목과 내용
  if (on('itemH')) add(' .solve h4', `text-align:${T[s.itemH]}`);
  if (s.itemDir === 'row') { q(' .solve>div', `display:grid;grid-template-columns:${s.headW}px 1fr;gap:20px;align-items:${V[s.itemV]}`); q(' .solve .three,>div>.solve .dot', 'margin-top:0'); q(' .solve .dot li:first-child', 'margin-top:0'); }
  // 상황·행동·결과
  if (on('bodyH')) add(' .three dd', `text-align:${T[s.bodyH]}`);
  if (s.bodyDir === 'col') { add(' .three>div', 'grid-template-columns:1fr;gap:0'); if (on('bodyH')) add(' .three dt', `text-align:${T[s.bodyH]}`); }
  else if (on('bodyV')) add(' .three>div', `align-items:${V[s.bodyV]}`);
  // 목록
  if (on('listDir', 'listH', 'listV')) add(' .dot', s.listDir === 'row' ? `display:flex;flex-wrap:wrap;gap:2px 30px;justify-content:${J[s.listH]};align-items:${V[s.listV]}` : `display:flex;flex-direction:column;align-items:${J[s.listH]}`);
  if (pc.length) out.push(`@media (min-width:761px){\n${pc.join('\n')}\n}`);
  if (wide.length) out.push(`@media screen and (min-width:1240px){\n${wide.join('\n')}\n}`);
  return out;
}

const FIELD = Object.fromEntries(GROUPS.flatMap((g) => g.f).map((f) => [f.k, f]));
function toCss(s) {
  const p = 'body.j main .pj.one', out = [];
  const add = (sel, body) => out.push(`${sel.split(',').map((x) => p + x).join(',')}{${body}}`);
  // 사이드바는 본문 바깥 여백에 있으므로, 폭과 간격만큼 본문 최대 폭을 줄여 잘리지 않게 한다
  out.push(`body.j .nav,body.j .desk{max-width:${s.w}px}`, `@media screen and (min-width:1240px){body.j .nav,body.j .desk{max-width:min(${s.w}px,calc(100vw - ${2 * (s.sideW + s.sideGap + 24)}px))}}`);
  const t = 'body.j main .toc', side = [];
  side.push(`${t}{width:${s.sideW}px}`, `${t}.left{right:calc(100% + ${s.sideGap}px)}`, `${t}.right{left:calc(100% + ${s.sideGap}px)}`);
  side.push(`${t} .in{margin-top:${s.sideTop}px${s.stick === 'off' ? ';position:static' : ''}}`);
  if (s.sideLine === 'on') side.push(`${t}.left .in{border-right:1px solid var(--line);padding-right:14px;margin-right:-${Math.round(s.sideGap / 2)}px}`, `${t}.right .in{border-left:1px solid var(--line);padding-left:14px;margin-left:-${Math.round(s.sideGap / 2)}px}`);
  side.push(`${t} .ct{font-size:${s.ct}px}`, `${t} .ct a{white-space:normal;overflow-wrap:anywhere}`, `${t} ol{gap:${s.tocGap}px}`, `${t} ol ol{gap:${Math.round(s.tocGap * .75)}px;margin-top:${Math.round(s.tocGap * .75)}px}`);
  out.push(`@media screen and (min-width:1240px){\n${side.join('\n')}\n}`);
  out.push(`${t} .name{font-size:${s.name}px}`, `${t} nav{font-size:${s.toc}px}`);
  if (s.job === 'off') out.push(`${t} .role{display:none}`);
  if (s.contact === 'off') out.push(`${t} .ct{display:none}`);
  if (s.tocHead === 'off') out.push(`${t} nav>p{display:none}`);
  if (s.tocMark !== 'bold') out.push(`${t} ol a[aria-current]{font-weight:400}`);
  if (s.tocMark === 'under') out.push(`${t} ol a[aria-current]{text-decoration:underline;text-underline-offset:5px}`);
  if (s.tocMark === 'bar') out.push(`${t} ol a[aria-current]{border-left:2px solid var(--ink);padding-left:8px}`);
  out.push(`@media screen{${p}{padding:${Math.round(s.gapProj * .55)}px 0 ${Math.round(s.gapProj * .45)}px}}`);
  if (s.rule === 'on') out.push(`${p}+.pj.one{border-top:1px solid var(--line)}`);
  add('>div', 'display:flex;flex-direction:column');
  const n = (k) => s.order.indexOf(k) + 1;
  add('>div>.res', `order:${n('result')}`);
  add(' .result', 'margin-top:4px');
  add('>div>.cmp,>div>.nums,>div>.ref', `order:${n('chart')}`);
  add('>div>.solve', `order:${n('skill')}`);
  if (n('result') > 1) add('>div>.res', 'margin-top:28px');
  add('>header h3', `font-size:${s.title}px;font-weight:${s.titleW}`);
  if (s.date === 'below') {
    add('>header h3', 'padding-right:0');
    add('>header .meta dd:nth-of-type(2)', 'position:static;order:0;width:100%');
  }
  const a = '>header .meta dd:nth-of-type(1)', b = '>header .meta dd:nth-of-type(4)';
  if (s.tag === 'line') {
    add(`${a},${b}`, 'border:0;padding:0;font-size:14px');
    add(`${b}::before`, 'content:"| "');
  }
  if (s.tag === 'off') add(`${a},${b}`, 'display:none');
  if (s.role === 'off') add('>header .meta dd:nth-of-type(3)', 'display:none');
  add(' .result', `font-size:${s.result}px;font-weight:${s.resultW}`);
  if (s.resultStyle !== 'bar') add(' .result', 'border-left:0;padding-left:0');
  if (s.resultStyle === 'under') add(' .result', 'width:fit-content;border-bottom:2px solid var(--ink);padding-bottom:3px');
  if (s.resultStyle === 'fill') add(' .result', 'background:#ebe8df;padding:9px 14px');
  if (s.chart === 'off') add('>div>.cmp,>div>.nums,>div>.ref', 'display:none');
  out.push(`@media (min-width:761px){${p} .cmp{grid-template-columns:${s.cols === '2' ? '1fr 1fr' : '1fr'}}}`);
  add(' .cmp i::before', `height:${s.barH}px`);
  if (s.before === 'hatch') add(' .cmp i:not(.now)::before', 'background:repeating-linear-gradient(135deg,#8a877e 0 1px,transparent 1px 5px);border-color:#2b2b2b');
  if (s.before === 'line') add(' .cmp i:not(.now)::before', 'background:none;border-color:#2b2b2b');
  add('>div>.solve', `gap:${s.gapSkill}px;margin-top:${s.gapSkill}px`);
  add(' h4', `font-size:${s.skill}px;font-weight:700`);
  if (s.mark !== 'none') add(' h4::before', `content:"${s.mark} ";color:#8a877e${s.mark === '■' ? ';font-size:.6em;vertical-align:.2em' : ''}`);
  add(' .three', `gap:${s.gapRow}px`);
  add(' .three dd, .dot li', `font-size:${s.body}px;line-height:${s.lh}`);
  add(' .three dt', `font-size:${s.body - 1}px;line-height:${(s.lh * s.body / (s.body - 1)).toFixed(3)}`);
  if (s.label === 'off') { add(' .three dt', 'display:none'); add(' .three>div', 'grid-template-columns:1fr'); }
  out.push(...alignCss(s, p, t, add));
  return `/* 프로젝트 컴포넌트 디자인. studio에서 저장하면 이 파일이 통째로 바뀐다 */\n/*studio:${JSON.stringify(s)}*/\n${out.join('\n')}\n`;
}

let state = { ...BASE }, saved = '', past = [], textDirty = false, htmlDirty = false, frame = null, dir = null;
const frameEl = $('#page');
const say = (t, warn) => { $('#msg').textContent = t; $('#msg').classList.toggle('warn', !!warn); };
const dirty = () => textDirty || htmlDirty || JSON.stringify(state) !== saved;

// 인적사항과 목차를 고른 쪽 사이드바로 옮긴다. 글 구조가 바뀌므로 저장할 때 HTML도 함께 쓴다
let person = null, tocNav = null;
function place() {
  person ??= frame.querySelector('.toc .id'); tocNav ??= frame.querySelector('.toc nav');
  if (!person || !tocNav) return;
  const bin = { left: frame.querySelector('.toc.left .in'), right: frame.querySelector('.toc.right .in') };
  const before = bin.left.innerHTML + '|' + bin.right.innerHTML;
  const items = [[person, state.idPos], [tocNav, state.tocPos]]; if (state.first === 'toc') items.reverse();
  for (const [el, pos] of items) { el.hidden = pos === 'off'; }
  const want = { left: [], right: [] };
  for (const [el, pos] of items) want[pos === 'off' ? 'left' : pos].push(el);
  for (const k of ['left', 'right']) if ([...bin[k].children].some((c, i) => c !== want[k][i]) || bin[k].children.length !== want[k].length) bin[k].replaceChildren(...want[k]);
  const top = tocNav.querySelector('a[href="#projects"]')?.parentElement; let sub = top?.querySelector('ol');
  if (top && state.tocSub === 'on') {
    if (!sub) { sub = frame.createElement('ol'); top.append(sub); }
    const list = [...frame.querySelectorAll('.pj')].map((p) => [p.id, p.querySelector('h3').textContent]);
    if (sub.children.length !== list.length || list.some(([, t], i) => sub.children[i].textContent !== t)) sub.replaceChildren(...list.map(([id, t]) => { const li = frame.createElement('li'), a = frame.createElement('a'); a.href = '#' + id; a.textContent = t; li.append(a); return li; }));
  } else sub?.remove();
  if (bin.left.innerHTML + '|' + bin.right.innerHTML !== before) htmlDirty = true;
}
function paint() {
  if (frame) {
    place();
    let el = frame.getElementById('studio-live');
    if (!el) { el = frame.createElement('style'); el.id = 'studio-live'; frame.head.append(el); frame.querySelector(`link[href$="${CSS}"]`)?.setAttribute('media', 'not all'); }
    el.textContent = toCss(state);
  }
  for (const el of document.querySelectorAll('[data-k]')) {
    const v = state[el.dataset.k];
    if (el.type === 'range') { el.value = v; el.parentElement.querySelector('output').textContent = v + el.dataset.u; }
    else el.setAttribute('aria-pressed', String(el.dataset.v === String(v)));
    const f = FIELD[el.dataset.k];
    if (f?.need) { el.disabled = !f.need(state); el.closest('.f').title = el.disabled ? '가로로 배치했을 때 쓸 수 있습니다' : ''; }
  }
  drawOrder();
  $('#undo').disabled = !past.length;
  try { localStorage.setItem(KEY, JSON.stringify({ base: saved, state })); } catch {}
}
// 슬라이더를 끄는 동안의 변화는 되돌리기 한 번으로 묶는다
let lastKey = '', lastAt = 0;
function set(patch, key = '') {
  const now = Date.now();
  if (!key || key !== lastKey || now - lastAt > 900) past.push(state);
  lastKey = key; lastAt = now;
  state = { ...state, ...patch };
  paint();
}

const NAMES = { result: '성과 문구', chart: '그래프와 수치', skill: '역량 상세' };
function drawOrder() {
  $('#order').replaceChildren(...state.order.map((k, i) => {
    const li = document.createElement('li'), s = document.createElement('span');
    s.textContent = `${i + 1}. ${NAMES[k]}`; li.append(s);
    for (const [d, t] of [[-1, '위로'], [1, '아래로']]) {
      const b = document.createElement('button');
      b.textContent = t; b.setAttribute('aria-label', `${NAMES[k]} ${t}`); b.disabled = !state.order[i + d];
      b.onclick = () => { const o = [...state.order]; [o[i], o[i + d]] = [o[i + d], o[i]]; set({ order: o }); };
      li.append(b);
    }
    return li;
  }));
}
function buildPanel() {
  const panel = $('#panel');
  const pre = document.createElement('details'); pre.open = true;
  pre.innerHTML = '<summary>빠른 선택</summary><div class="f wide"><span>밀도</span><div class="seg"></div></div>';
  for (const [t, p] of Object.entries(PRESET)) {
    const b = document.createElement('button'); b.textContent = t;
    b.onclick = () => { const q = {}; for (const k of Object.keys(PRESET['촘촘하게'])) q[k] = BASE[k]; set({ ...q, ...p }); };
    pre.querySelector('.seg').append(b);
  }
  const all = document.createElement('div'); all.className = 'f wide'; all.innerHTML = '<span>전체 정렬</span><div class="seg"></div>';
  for (const [v, t] of Object.entries(HA)) { const b = document.createElement('button'); b.textContent = t; b.onclick = () => set(Object.fromEntries(ALLH.map((k) => [k, v]))); all.lastChild.append(b); }
  pre.append(all); panel.append(pre);
  for (const g of GROUPS) {
    const d = document.createElement('details'); d.id = 'g-' + g.id; d.open = g.id === 'side';
    const s = document.createElement('summary'); s.textContent = g.t; d.append(s);
    for (const f of g.f) {
      const row = document.createElement('div'); row.className = f.o ? 'f wide' : 'f';
      const name = document.createElement(f.o ? 'span' : 'label'); name.textContent = f.t; row.append(name);
      if (f.o) {
        const seg = document.createElement('div'); seg.className = 'seg'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', f.t);
        for (const [v, t] of Object.entries(f.o)) {
          const b = document.createElement('button'); b.textContent = t; b.dataset.k = f.k; b.dataset.v = v;
          b.onclick = () => set({ [f.k]: v }); seg.append(b);
        }
        row.append(seg);
      } else {
        const r = document.createElement('input');
        Object.assign(r, { type: 'range', min: f.min, max: f.max, step: f.step, id: 'r-' + f.k }); name.htmlFor = r.id;
        r.dataset.k = f.k; r.dataset.u = f.u; r.oninput = () => set({ [f.k]: +r.value }, f.k);
        row.append(r, document.createElement('output'));
      }
      d.append(row);
    }
    if (g.order) { const p = document.createElement('span'); p.textContent = '보여주는 순서'; const o = document.createElement('ol'); o.id = 'order'; o.className = 'ord'; d.append(p, o); }
    panel.append(d);
  }
}
function openGroup(id) {
  for (const d of document.querySelectorAll('#panel details')) d.classList.toggle('on', d.id === 'g-' + id);
  const d = $('#g-' + id); d.open = true; d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* 미리보기 */
let width = 1440;
function fit() {
  const box = $('#stage'), w = box.clientWidth - 32, h = box.clientHeight - 32, z = Math.min(1, w / width);
  Object.assign(frameEl.style, { width: width + 'px', height: h / z + 'px', transform: `scale(${z})` });
  Object.assign($('#fit').style, { width: width * z + 'px', height: h + 'px' });
}
const AREA = [['header .meta dd:nth-of-type(2)', 'title'], ['header .meta', 'meta'], ['header', 'title'], ['.res', 'result'], ['.cmp,.nums,.ref', 'chart'], ['h4', 'skill'], ['.dot', 'list'], ['.solve', 'body']];
const TEXT = 'h3,h4,.meta dd,.result,.cmp dt,.nums dt,.nums dd,.ref,.three dt,.three dd,.dot li';
function setEdit(on) {
  for (const t of frame.querySelectorAll(`.pj :is(${TEXT}),.toc .name,.toc .role,.toc .ct a,.toc nav>p,.toc nav>ol>li>a`)) on ? t.setAttribute('contenteditable', 'plaintext-only') : t.removeAttribute('contenteditable');
  say(on ? '글을 눌러 바로 고치세요. 막대그래프의 숫자는 막대 길이와 묶여 있어 여기서는 고칠 수 없습니다.' : '화면에서 고칠 부분을 누르면 오른쪽에 해당 설정이 열립니다.');
}
frameEl.addEventListener('load', () => {
  frame = frameEl.contentDocument;
  if (!frame.querySelector('.pj')) { say('경력기술서를 불러오지 못했습니다. resume 폴더에서 npx serve . 로 열었는지 확인해 주세요.', true); return; }
  const st = frame.createElement('style');
  st.textContent = '[data-st]{outline:1px dashed #8a877e;outline-offset:4px;cursor:pointer}[contenteditable]{cursor:text}[contenteditable]:hover{background:rgba(0,0,0,.05)}[contenteditable]:focus{outline:2px solid #1b1a18;outline-offset:3px}';
  frame.head.append(st);
  const find = (t) => { const q = t.closest?.('.toc .id,.toc nav'); if (q) return [q, q.matches('.id') ? 'person' : 'toc']; if (t.closest?.('.toc')) return [t.closest('.toc .in') || t, 'side']; const d = t.closest?.('.doc-t,h2,.tl .t,.tl .axis'); if (d) return [d, 'doc']; const p = t.closest?.('.pj'); if (!p) return null; for (const [s, g] of AREA) { const e = t.closest(s); if (e && p.contains(e)) return [e, g]; } return [p, 'all']; };
  let hot = null;
  frame.addEventListener('pointerover', (e) => { hot?.removeAttribute('data-st'); hot = null; if ($('#edit').checked) return; const f = find(e.target); if (f && f[1] !== 'all') { hot = f[0]; hot.setAttribute('data-st', ''); } });
  frame.addEventListener('click', (e) => {
    const link = e.target.closest?.('a'); if (link && $('#edit').checked) e.preventDefault(); else if (link && !(link.getAttribute('href') || '').startsWith('#')) e.preventDefault();
    const f = find(e.target); if (f) openGroup(f[1]);
  });
  // 글을 고치는 동안에는 형광펜의 자동 해제가 선택을 풀지 않게 한다
  frame.defaultView.addEventListener('pointerup', (e) => { if ($('#edit').checked && e.target.closest?.('[contenteditable]')) e.stopImmediatePropagation(); }, true);
  frame.addEventListener('input', (e) => {
    textDirty = true;
    const c = e.target.closest('.ct a');
    if (c) c.href = (c.href.startsWith('mailto:') ? 'mailto:' : 'https://') + c.textContent.trim();
    const h = e.target.closest('.pj header h3');
    if (h) { const t = frame.querySelector(`.tl a[href="#${h.closest('.pj').id}"] .t>span`); if (t) t.textContent = h.textContent; const l = frame.querySelector(`.toc ol ol a[href="#${h.closest('.pj').id}"]`); if (l) l.textContent = h.textContent; }
  });
  $('#jump').replaceChildren(new Option('맨 위 (사이드바)', ''), ...[...frame.querySelectorAll('.pj')].map((p) => new Option(p.querySelector('h3').textContent, p.id)));
  $('#edit').checked = false; textDirty = htmlDirty = false; person = tocNav = null;
  paint(); fit();
});

/* 저장 */
async function pageHtml() {
  const src = await (await fetch(PAGE, { cache: 'no-store' })).text();
  const main = frame.querySelector('main').cloneNode(true);
  for (const el of main.querySelectorAll('[contenteditable],[data-st],[aria-current]')) for (const a of ['contenteditable', 'data-st', 'aria-current']) el.removeAttribute(a);
  for (const el of main.querySelectorAll('[style=""]')) el.removeAttribute('style');
  return src.replace(/<main[\s\S]*<\/main>/, () => main.outerHTML);
}
function download(name, text) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text])); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function write(root, path, text) {
  const parts = path.split('/'); let d = root;
  for (const p of parts.slice(0, -1)) d = await d.getDirectoryHandle(p);
  const w = await (await d.getFileHandle(parts.at(-1), { create: true })).createWritable();
  await w.write(text); await w.close();
}
$('#save').onclick = async () => {
  const css = toCss(state);
  try {
    if (!window.showDirectoryPicker) {
      download('project.css', css); if (textDirty || htmlDirty) download(PAGE, await pageHtml());
      say('이 브라우저는 폴더에 바로 저장할 수 없어 파일로 내려받았습니다. project.css는 resume/assets 폴더에, career-juice.html은 resume 폴더에 넣어 주세요.', true); return;
    }
    if (!dir) {
      say('resume 폴더를 골라 주세요. 한 번만 고르면 됩니다.');
      const d = await showDirectoryPicker({ mode: 'readwrite' });
      try { await d.getFileHandle(PAGE); await d.getDirectoryHandle('assets'); } catch { say('이 폴더에는 career-juice.html이 없습니다. IdeaProjects 안의 resume 폴더를 골라 주세요.', true); return; }
      dir = d;
    }
    const html = textDirty || htmlDirty ? await pageHtml() : null;
    await write(dir, CSS, css);
    if (html) await write(dir, PAGE, html);
    const wrote = textDirty; saved = JSON.stringify(state); textDirty = htmlDirty = false;
    say(`저장했습니다. career-juice를 새로고침하면 보입니다.${wrote ? ' 고친 글도 함께 저장했습니다.' : ''}`);
  } catch (e) {
    say(e.name === 'AbortError' ? '저장을 취소했습니다.' : `저장하지 못했습니다: ${e.message}`, e.name !== 'AbortError');
  }
};
$('#undo').onclick = () => { state = past.pop(); lastKey = ''; paint(); };
$('#reset').onclick = () => set({ ...START });
$('#jump').onchange = (e) => (frame.getElementById(e.target.value) || frame.body).scrollIntoView({ behavior: 'smooth' });
$('#edit').onchange = (e) => setEdit(e.target.checked);
for (const b of document.querySelectorAll('#view button')) b.onclick = () => { width = +b.dataset.w; for (const x of document.querySelectorAll('#view button')) x.setAttribute('aria-pressed', String(x === b)); fit(); };
addEventListener('resize', fit);
addEventListener('beforeunload', (e) => { if (dirty()) e.preventDefault(); });

let draft = null;
try { draft = JSON.parse(localStorage.getItem(KEY)); } catch {}
buildPanel(); paint(); fit();
(async () => {
  const read = (t) => { try { return { ...BASE, ...JSON.parse(t) }; } catch { return null; } };
  let file = null;
  try { const m = (await (await fetch(CSS, { cache: 'no-store' })).text()).match(/\/\*studio:(.*?)\*\//); file = m && read(m[1]); } catch {}
  state = file || { ...START }; saved = JSON.stringify(state);
  // 저장하지 않은 설정이 있으면 불러오되, 그사이 파일에서 바뀐 값은 파일을 따른다
  const old = draft?.state ? { base: draft.base ? { ...BASE, ...JSON.parse(draft.base) } : BASE, state: { ...BASE, ...draft.state } } : { base: BASE, state: { ...BASE, ...draft } };
  const mine = { ...state };
  for (const k of Object.keys(BASE)) if (JSON.stringify(old.state[k]) !== JSON.stringify(old.base[k])) mine[k] = old.state[k];
  if (JSON.stringify(mine) !== saved) { past.push(state); state = mine; say('저장하지 않은 지난 설정을 불러왔습니다. 되돌리기를 누르면 저장된 모양으로 돌아갑니다.'); }
  paint();
})();
