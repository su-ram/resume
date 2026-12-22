// 프로젝트 컴포넌트 편집: 설정값으로 assets/project.css를 만들고, 미리보기에 바로 입힌다
const $ = (s) => document.querySelector(s);
const PAGE = 'career.html', CSS = 'assets/project.css', KEY = 'project-studio';
const BASE = {
  w: 1040, gapProj: 80, gapSkill: 34, rule: 'off', order: ['skill', 'dia'],
  title: 20, titleW: 'bold', date: 'right',
  tag: 'box', role: 'on',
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
  endW: 'normal', chartH: 'l', chartV: 't',
  itemDir: 'col', itemH: 'l', itemV: 't', headW: 230,
  bodyDir: 'row', bodyH: 'l', bodyV: 't', listDir: 'col', listH: 'l', listV: 't',
  font: 'type', ls: 0, padL: 0, headGap: 18, jobS: 13.5, sideF: 13,
  panel: 'off', code: {}, dia: {}, diaW: 100, diaH: 'c', diaText: 14, diaLook: 'line',
};
// 글꼴 10가지. 파일은 fonts/pick에 있고, 고른 글꼴만 저장된 페이지가 불러온다. bold가 없으면 브라우저가 굵기를 만든다
const FONTS = {
  type: ['타자기', []],
  elite: ['낡은 타자기', [['elite']]],
  plexmono: ['플렉스 모노', [['plexmono', 1], ['plexkr', 1]]],
  d2: ['D2코딩', [['d2', 1]]],
  suit: ['수트', [['suit', 1]]],
  pretendard: ['프리텐다드', [['pretendard', 1]]],
  gowundodum: ['고운돋움', [['gowundodum']]],
  myeongjo: ['나눔명조', [['myeongjo', 1]]],
  gowunbatang: ['고운바탕', [['gowunbatang', 1]]],
  notoserif: ['본명조', [['notoserif', 1]]],
};
const family = (k) => [...FONTS[k][1].map(([f]) => `"pick-${f}"`), ...(k === 'type' ? ['"Courier Prime"'] : []), '"Nanum Gothic Coding"', 'monospace'].join(',');
const faces = (k, base) => FONTS[k][1].flatMap(([f, bold]) => (bold ? [400, 700] : [400]).map((w) => `@font-face{font-family:"pick-${f}";src:url(${base}fonts/pick/${f}-${w}.woff2) format("woff2");font-weight:${w};font-display:swap}`)).join('\n');
// 지금 쓰는 모양. '처음 모양으로'를 누르면 여기로 돌아온다 (BASE는 스타일 파일의 원래 값이라 바꾸지 않는다)
const START = { ...BASE, panel: 'on', chartH: 'c', sideF: 13, name: 13, jobS: 13, ct: 13, toc: 13, metaDir: 'half', metaH: 'r', metaV: 't', padL: 28, headGap: 22 };
const PRESET = {
  '기본': {},
  '촘촘하게': { gapProj: 52, gapSkill: 22, gapRow: 3, lh: 1.6, body: 14.5, title: 19, skill: 15.5, barH: 11 },
  '여유 있게': { gapProj: 120, gapSkill: 46, gapRow: 12, lh: 1.85, body: 15.5, title: 22, skill: 17 },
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
const ALLH = ['titleH', 'metaH', 'chartH', 'itemH', 'bodyH'];
const GROUPS = [
  { id: 'font', t: '글꼴', f: [{ ...pick('font', '글꼴', Object.fromEntries(Object.entries(FONTS).map(([k, v]) => [k, v[0]]))), font: true }, range('ls', '글자 사이', -1, 2, .1)] },
  { id: 'side', t: '왼쪽·오른쪽 사이드바', f: [pick('idPos', '인적사항', SIDE), pick('tocPos', '목차', SIDE), pick('first', '같은 쪽일 때', { id: '인적사항 먼저', toc: '목차 먼저' }), { ...range('sideF', '글자 크기 통일', 10, 20, .5), also: ['name', 'jobS', 'ct', 'toc'] }, range('sideW', '사이드바 폭', 120, 260, 4), range('sideGap', '본문과 간격', 12, 80, 2), range('sideTop', '시작 높이', 0, 420, 4), pick('stick', '스크롤하면', { on: '위에 붙기', off: '같이 올라가기' }), pick('sideLine', '본문 쪽 선', { off: '없음', on: '가는 선' })] },
  { id: 'person', t: '인적사항', f: [range('name', '이름 크기', 10, 36, .5), pick('job', '직무', ON), range('jobS', '직무 크기', 10, 20, .5), pick('contact', '연락처', ON), range('ct', '연락처 크기', 10, 20, .5), ...align('person')] },
  { id: 'toc', t: '목차', f: [pick('tocHead', "'목차' 글자", ON), range('toc', '글자 크기', 10, 20, .5), range('tocGap', '항목 사이', 2, 30, 1), pick('tocMark', '지금 위치', { bold: '굵게', under: '밑줄', bar: '왼쪽 선', none: '진하게만' }), pick('tocSub', '프로젝트 이름', ON), ...align('toc')] },
  { id: 'doc', t: '문서 제목·대항목·간트차트', f: [pick('docH', '문서 제목', HA), pick('headH', '대항목', HA), pick('ganttH', '간트 프로젝트명', HA)] },
  { id: 'all', t: '전체 배치', f: [range('w', '전체 폭', 760, 1280, 20), range('gapProj', '프로젝트 사이', 24, 160, 4), pick('rule', '사이 구분선', { off: '없음', on: '가는 선' }), range('padL', '본문 들여쓰기', 0, 80, 2), range('headGap', '제목과 본문', 6, 60, 2), pick('panel', '도식·표 바탕', { on: '코드처럼 구분', off: '없음' })], order: true },
  { id: 'title', t: '프로젝트명과 기간', f: [range('title', '글자 크기', 15, 30, .5), pick('titleW', '굵기', { bold: '굵게', normal: '보통' }), pick('date', '기간 배치', { below: '세로로', right: '가로로' }), ...align('title', (s) => s.date === 'right', false)] },
  { id: 'meta', t: '과제·기술·역할', f: [pick('tag', '과제·기술', { box: '상자', line: '한 줄', off: '숨기기' }), pick('role', '역할', ON), pick('metaDir', '배치', { half: '반반', row: '가로로', col: '세로로' }), ...align('meta', (s) => s.metaDir !== 'col', false)] },
  { id: 'chart', t: '그래프와 수치', f: [pick('chart', '표시', ON), pick('cols', '배치', { 1: '세로로', 2: '가로로' }), range('barH', '막대 두께', 6, 26, 1), pick('before', '이전 막대', { light: '연한 색', hatch: '빗금', line: '테두리만' }), ...align('chart', (s) => s.cols === '2', false)] },
  { id: 'dia', t: '도식', f: [range('diaW', '폭', 40, 100, 5, '%'), pick('diaH', '가로 정렬', HA), range('diaText', '글자 크기', 11, 20, 1), pick('diaLook', '상자', { line: '테두리', fill: '연한 바탕' })], dia: true },
  { id: 'code', t: '수도 코드', f: [], code: true },
  { id: 'skill', t: '하위 항목 제목', f: [range('skill', '글자 크기', 13, 24, .5), pick('mark', '앞 기호', { none: '없음', '#': '#', '*': '*', '›': '›', '■': '■' }), range('gapSkill', '항목 사이', 10, 80, 2), ...align('item'), { ...range('headW', '제목 칸 폭', 120, 380, 10), need: (s) => s.itemDir === 'row' }] },
  { id: 'body', t: '상황·행동·구현·결과', f: [pick('label', '라벨', ON), range('body', '글자 크기', 13, 20, .5), pick('endW', '결과 줄', { normal: '보통', bold: '굵게' }), range('lh', '줄 간격', 1.3, 2.2, .05, ''), range('gapRow', '줄 사이', 0, 24, 1), ...align('body', (s) => s.bodyDir === 'row' && s.label === 'on')] },
];

const diaCss = (s) => `body.j main .solve>div{min-width:0}
body.j main .dia{margin:20px 0 4px;overflow-x:auto;text-align:${{ l: 'left', c: 'center', r: 'right' }[s.diaH]}}
body.j main .dia svg{display:inline-block;width:${s.diaW}%;height:auto;vertical-align:top}
body.j main .dia svg,body.j main .dia svg *{font-family:var(--type)!important}
body.j main .dia figcaption{margin-top:8px;font-size:13.5px;color:var(--mute)}
@media (max-width:760px){body.j main .dia svg{width:auto;min-width:560px;max-width:none!important}}
@media print{body.j main .dia{overflow:visible;break-inside:avoid}}`;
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
  // 그래프와 수치
  if (on('chartH')) {
    // 막대 길이를 고정 단위로 두어, 빈 칸이 아니라 실제 보이는 폭을 기준으로 정렬한다
    q(' .cmp', `grid-template-columns:${s.cols === '2' ? 'max-content max-content' : 'max-content'};justify-content:${J[s.chartH]};column-gap:64px`);
    q(' .cmp i::before', 'flex:none;width:calc(var(--v)*min(2.6px,.22vw))');
    add(' .nums', `justify-content:${J[s.chartH]}`); add(' .nums>div', `text-align:${T[s.chartH]}`); add(' .ref', `text-align:${T[s.chartH]}`);
  }
  if (s.cols === '1') q(' .nums', `flex-direction:column;align-items:${J[s.chartH]}`);
  if (s.cols === '2' && on('chartV')) q(' .cmp, .nums', `align-items:${V[s.chartV]}`);
  // 항목 제목과 내용
  if (on('itemH')) add(' .solve h4', `text-align:${T[s.itemH]}`);
  if (s.itemDir === 'row') { q(' .solve>div', `display:grid;grid-template-columns:${s.headW}px 1fr;gap:20px;align-items:${V[s.itemV]}`); q(' .solve .three,>div>.solve .dot', 'margin-top:0'); q(' .solve .cmp, .solve .nums, .solve .ref, .solve .ex, .solve .vs, .solve .again, .solve .ex~.three, .solve .dia', 'grid-column:2;margin-top:0;min-width:0'); q(' .solve .dot li:first-child', 'margin-top:0'); }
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
function toCss(s, base = '../') {
  const p = 'body.j main .pj.one', out = [];
  const add = (sel, body) => out.push(`${sel.split(',').map((x) => p + x).join(',')}{${body}}`);
  if (s.font !== 'type') out.push(faces(s.font, base), `:root{--type:${family(s.font)}}`);
  if (s.ls) out.push(`body.j main{letter-spacing:${s.ls}px}`);
  // 사이드바는 본문 바깥 여백에 있으므로, 폭과 간격만큼 본문 최대 폭을 줄여 잘리지 않게 한다
  out.push(`body.j .nav,body.j .desk{max-width:${s.w}px}`, `@media screen and (min-width:1240px){body.j .nav,body.j .desk{max-width:min(${s.w}px,calc(100vw - ${2 * (s.sideW + s.sideGap + 24)}px))}}`);
  const t = 'body.j main .toc', side = [];
  side.push(`${t}{width:${s.sideW}px}`, `${t}.left{right:calc(100% + ${s.sideGap}px)}`, `${t}.right{left:calc(100% + ${s.sideGap}px)}`);
  side.push(`${t} .in{margin-top:${s.sideTop}px${s.stick === 'off' ? ';position:static' : ''}}`);
  if (s.sideLine === 'on') side.push(`${t}.left .in{border-right:1px solid var(--line);padding-right:14px;margin-right:-${Math.round(s.sideGap / 2)}px}`, `${t}.right .in{border-left:1px solid var(--line);padding-left:14px;margin-left:-${Math.round(s.sideGap / 2)}px}`);
  side.push(`${t} .ct{font-size:${s.ct}px}`, `${t} .ct a{white-space:normal;overflow-wrap:anywhere}`, `${t} ol{gap:${s.tocGap}px}`, `${t} ol ol{gap:${Math.round(s.tocGap * .75)}px;margin-top:${Math.round(s.tocGap * .75)}px}`);
  out.push(`@media screen and (min-width:1240px){\n${side.join('\n')}\n}`);
  out.push(`${t} .name{font-size:${s.name}px}`, `${t} nav{font-size:${s.toc}px}`, `${t} .role{font-size:${s.jobS}px}`);
  if (s.job === 'off') out.push(`${t} .role{display:none}`);
  if (s.contact === 'off') out.push(`${t} .ct{display:none}`);
  if (s.tocHead === 'off') out.push(`${t} nav>p{display:none}`);
  if (s.tocMark !== 'bold') out.push(`${t} ol a[aria-current]{font-weight:400}`);
  if (s.tocMark === 'under') out.push(`${t} ol a[aria-current]{text-decoration:underline;text-underline-offset:5px}`);
  if (s.tocMark === 'bar') out.push(`${t} ol a[aria-current]{border-left:2px solid var(--ink);padding-left:8px}`);
  out.push(`@media screen{${p}{padding:${Math.round(s.gapProj * .55)}px 0 ${Math.round(s.gapProj * .45)}px}}`);
  if (s.rule === 'on') out.push(`${p}+.pj.one{border-top:1px solid var(--line)}`);
  add('>div', 'display:flex;flex-direction:column');
  // 제목 영역(프로젝트명·기간·역할·기술)과 본문 영역을 나눈다. 좁은 화면에서는 들여쓰기를 줄인다
  add('>header', `margin-bottom:${s.headGap}px`);
  if (s.padL) { add('>div', `padding-left:${Math.min(12, s.padL)}px`); out.push(`@media (min-width:761px){${p}>div{padding-left:${s.padL}px}}`); }
  const n = (k) => s.order.indexOf(k) + 1;
  add('>div>.solve', `order:${n('skill')}`);
  add('>div>.dia', `order:${n('dia')}`);
  if (Object.keys(s.dia).length) out.push(diaCss(s));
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
  if (s.chart === 'off') add(' .cmp, .nums, .ref', 'display:none');
  out.push(`@media (min-width:761px){${p} .cmp{grid-template-columns:${s.cols === '2' ? '1fr 1fr' : '1fr'}}}`);
  add(' .cmp i::before', `height:${s.barH}px`);
  if (s.before === 'hatch') add(' .cmp i:not(.now)::before', 'background:repeating-linear-gradient(135deg,#8a877e 0 1px,transparent 1px 5px);border-color:#2b2b2b');
  if (s.before === 'line') add(' .cmp i:not(.now)::before', 'background:none;border-color:#2b2b2b');
  add('>div>.solve', `gap:${s.gapSkill}px;margin-top:0`);
  if (n('skill') > 1) add('>div>.dia~.solve', `margin-top:${s.gapSkill}px`);
  add(' h4', `font-size:${s.skill}px;font-weight:700`);
  if (s.mark !== 'none') add(' h4::before', `content:"${s.mark} ";color:#8a877e${s.mark === '■' ? ';font-size:.6em;vertical-align:.2em' : ''}`);
  add(' .three', `gap:${s.gapRow}px`);
  add(' .three dd, .dot li, .vs th, .vs td', `font-size:${s.body}px;line-height:${s.lh}`);
  add(' .three dt', `font-size:${s.body - 1}px;line-height:${(s.lh * s.body / (s.body - 1)).toFixed(3)}`);
  if (s.endW === 'bold') add(' .skill .three>.fin dd', 'font-weight:700');
  if (s.label === 'off') { add(' .three dt', 'display:none'); add(' .three>div', 'grid-template-columns:1fr'); }
  if (s.panel === 'on') {
    // 도식, 비교 표, 그래프, 수치를 코드 상자와 같은 바탕의 영역으로 묶는다
    add(' .dia, .cmp, .nums, .vs', 'background:#efede6');
    add(' .dia', 'margin:16px 0 0;padding:24px 20px 18px');
    add(' .cmp, .nums', 'margin-top:14px;padding:18px 22px 20px');
    add(' .vs', 'margin-top:12px'); add(' .vs tr>*', 'border:0'); add(' .vs tr+tr>*', 'border-top:1px solid #dcd9d0');
    add(' .vs tbody th', 'padding:11px 20px'); add(' .vs td', 'padding:11px 20px 11px 0');
    add(' .ref', 'margin-top:8px');
  }
  out.push(...alignCss(s, p, t, add));
  return `/* 프로젝트 컴포넌트 디자인. studio에서 저장하면 이 파일이 통째로 바뀐다 */\n/*studio:${JSON.stringify(s).replace(/\*\//g, '*\\/')}*/\n${out.join('\n')}\n`;
}

let state = { ...BASE }, saved = '', past = [], textDirty = false, htmlDirty = false, frame = null, dir = null;
const frameEl = $('#page');
const say = (t, warn) => { $('#msg').textContent = t; $('#msg').classList.toggle('warn', !!warn); };
const dirty = () => textDirty || htmlDirty || JSON.stringify(state) !== saved;

// 인적사항과 목차를 고른 쪽 사이드바로 옮긴다. 글 구조가 바뀌므로 저장할 때 HTML도 함께 쓴다
let person = null, tocNav = null, ready = false;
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
    const list = [...frame.querySelectorAll('#projects .pj')].map((p) => [p.id, p.querySelector('h3').textContent]);
    if (sub.children.length !== list.length || list.some(([, t], i) => sub.children[i].textContent !== t)) sub.replaceChildren(...list.map(([id, t]) => { const li = frame.createElement('li'), a = frame.createElement('a'); a.href = '#' + id; a.textContent = t; li.append(a); return li; }));
  } else sub?.remove();
  if (bin.left.innerHTML + '|' + bin.right.innerHTML !== before) htmlDirty = true;
}
function paint() {
  if (frame && ready) {
    place();
    let el = frame.getElementById('studio-live');
    if (!el) { el = frame.createElement('style'); el.id = 'studio-live'; frame.head.append(el); frame.querySelector(`link[href$="${CSS}"]`)?.setAttribute('media', 'not all'); }
    el.textContent = toCss(state, '');
    syncDia(); syncCode();
  }
  for (const el of document.querySelectorAll('[data-k]')) {
    const v = state[el.dataset.k];
    if (el.type === 'range') { el.value = v; el.parentElement.querySelector('output').textContent = v + el.dataset.u; }
    else el.setAttribute('aria-pressed', String(el.dataset.v === String(v)));
    const f = FIELD[el.dataset.k];
    if (f?.need) { el.disabled = !f.need(state); el.closest('.f').title = el.disabled ? '가로로 배치했을 때 쓸 수 있습니다' : ''; }
  }
  drawOrder(); fillDia(); fillCode();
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

// 예전 설정에 있던 '성과'와 '그래프' 순서는 이제 하위 항목 안에 들어갔으므로 걷어낸다
const okOrder = (o) => ['skill', 'dia'].filter((k) => !o.includes(k)).concat(o.filter((k) => k === 'skill' || k === 'dia')).slice(0, 2);
const NAMES = { skill: '하위 항목', dia: '도식' };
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
/* 도식: Mermaid 글을 여기서 그림(SVG)으로 바꿔 넣는다. 저장된 페이지는 Mermaid 없이도 보인다 */
const TPL = {
  '시스템 구성도': `flowchart LR
  subgraph EXT[외부 시스템]
    A[시스템 A]
    B[시스템 B]
  end
  subgraph APP[우리 서비스]
    API[연동 API]
    JOB[배치]
    DB[(DB)]
  end
  A -->|REST| API
  B -->|파일| JOB
  API --> DB
  JOB --> DB`,
  '처리 흐름': `flowchart TD
  S[요청] --> C{조건}
  C -->|예| P[처리]
  C -->|아니오| R[되돌림]`,
  '시퀀스': `sequenceDiagram
  participant U as 사용자
  participant S as 서비스
  participant X as 외부 시스템
  U->>S: 요청
  S->>X: 호출
  X-->>S: 응답
  S-->>U: 결과`,
  '테이블 관계': `erDiagram
  PARENT ||--o{ CHILD : has
  PARENT { int id PK }
  CHILD { int id PK
    int parent_id FK }`,
};
// 기술 사례는 읽는 순서가 같도록 자리를 정해 둔다: 도식은 '원인 분석', 수도 코드는 '결정'
const host = (k) => k.startsWith('case') ? frame.querySelector(`#${k} .skill:nth-child(2)`) : frame.querySelector(`#${k}>div`);
let drawing = Promise.resolve(), seq = 0;
const drawn = new Map(), look = () => `2|${state.font}|${state.diaText}|${state.diaLook}`;
function syncDia() {
  for (const f of frame.querySelectorAll('.dia')) if (!state.dia[f.dataset.dia]) { f.remove(); drawn.delete(f.dataset.dia); htmlDirty = true; }
  for (const [k, d] of Object.entries(state.dia)) {
    let f = frame.querySelector(`.dia[data-dia="${k}"]`);
    if (f) caption(f, d.cap);
    const key = d.src + '|' + look();
    if (f && !drawn.has(k) && f.dataset.look === look() && f.dataset.src === d.src) drawn.set(k, key);
    if (drawn.get(k) === key) continue;
    drawn.set(k, key);
    drawing = drawing.then(() => drawOne(k, d, key));
  }
}
function caption(f, t) {
  let c = f.querySelector('figcaption');
  if (!t) { c?.remove(); return; }
  if (!c) { c = frame.createElement('figcaption'); f.append(c); }
  if (c.textContent !== t) { c.textContent = t; htmlDirty = true; }
}
async function drawOne(k, d, key) {
  if (drawn.get(k) !== key) return;
  const fill = state.diaLook === 'fill', id = `dia-${k}-${++seq}`;
  try {
    await Promise.all([document.fonts.load(`14px ${family(state.font).split(',')[0]}`, '가A'), document.fonts.load(`14px "Nanum Gothic Coding"`, '가')]);
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', fontFamily: family(state.font), fontSize: state.diaText, htmlLabels: false, flowchart: { htmlLabels: false, wrappingWidth: 320 }, sequence: { mirrorActors: false }, themeVariables: { fontFamily: family(state.font), fontSize: state.diaText + 'px', background: '#f8f7f3', mainBkg: fill ? '#ebe8df' : '#f8f7f3', primaryColor: fill ? '#ebe8df' : '#f8f7f3', primaryTextColor: '#1b1a18', primaryBorderColor: '#1b1a18', secondaryColor: '#ebe8df', tertiaryColor: '#f8f7f3', lineColor: '#1b1a18', textColor: '#1b1a18', titleColor: '#1b1a18', clusterBkg: fill ? '#f3f1ea' : 'transparent', clusterBorder: '#a9a59a', edgeLabelBackground: '#f8f7f3', actorBkg: fill ? '#ebe8df' : '#f8f7f3', actorBorder: '#1b1a18', noteBkgColor: '#ebe8df', noteBorderColor: '#a9a59a' } });
    const { svg } = await mermaid.render(id, d.src);
    let f = frame.querySelector(`.dia[data-dia="${k}"]`);
    if (!f) {
      f = frame.createElement('figure'); f.className = 'dia'; f.dataset.dia = k;
      const h = host(k); if (!h) return;
      h.insertBefore(f, h.querySelector(':scope>.solve'));
    }
    f.innerHTML = svg; f.dataset.src = d.src; f.dataset.look = look(); caption(f, d.cap); htmlDirty = true;
    if (k === $('#dia-at')?.value) diaMsg('');
  } catch (e) {
    document.getElementById('d' + id)?.remove(); document.getElementById(id)?.remove();
    if (k === $('#dia-at')?.value) diaMsg('그릴 수 없는 줄이 있습니다. 마지막으로 그려진 도식을 그대로 두었습니다.\n' + String(e.message || e).split('\n').slice(0, 4).join('\n'));
  }
}
const diaMsg = (t) => { $('#dia-err').textContent = t; };
// '## 제목'으로 시작하는 줄마다 코드 상자를 하나씩 만든다
const blocks = (src) => { const o = []; for (const l of src.replace(/\r/g, '').split('\n')) { if (/^##\s+/.test(l)) o.push({ cap: l.replace(/^##\s+/, '').trim(), t: [] }); else { if (!o.length) o.push({ cap: '', t: [] }); o.at(-1).t.push(l); } } return o.map((b) => ({ cap: b.cap, t: b.t.join('\n').replace(/^\n+|\s+$/g, '') })).filter((b) => b.t || b.cap); };
function syncCode() {
  for (const e of frame.querySelectorAll('.ex[data-code]')) if (!state.code[e.dataset.code]) { e.remove(); htmlDirty = true; }
  for (const [k, src] of Object.entries(state.code)) {
    const h = frame.querySelector(`#${k} .skill:last-child`); if (!h) continue;
    let e = h.querySelector('.ex[data-code]');
    if (e?.dataset.src === src) continue;
    if (!e) { e = frame.createElement('div'); e.className = 'ex'; e.dataset.code = k; (h.querySelector('.ex') || h.querySelector('.three')).after(e); }
    e.dataset.src = src;
    const c = frame.createElement('div'); c.className = 'code';
    for (const b of blocks(src)) {
      const w = frame.createElement('div');
      if (b.cap) { const p = frame.createElement('p'); p.className = 'cap'; p.textContent = b.cap; w.append(p); }
      const pre = frame.createElement('pre'); pre.tabIndex = 0; pre.textContent = b.t; w.append(pre); c.append(w);
    }
    e.replaceChildren(c); htmlDirty = true;
  }
}
function buildCode(d) {
  const box = document.createElement('div'); box.className = 'dia-ed';
  box.innerHTML = `<label for="code-at">넣을 곳</label><select id="code-at"></select>
<label for="code-src">수도 코드</label><textarea id="code-src" rows="12" spellcheck="false" placeholder="여기에 수도 코드를 붙여 넣으세요&#10;&#10;## 이전&#10;...&#10;## 이후&#10;..."></textarea>
<p class="tip">'## 제목'으로 시작하는 줄을 쓰면 상자가 나뉩니다. 실제 테이블·컬럼명은 넣지 마세요.</p>
<button id="code-del">이 코드 지우기</button>`;
  d.append(box);
  let wait = 0;
  const put = () => { const k = $('#code-at').value, src = $('#code-src').value.replace(/\s+$/, ''), code = { ...state.code }; if (src.trim()) code[k] = src; else delete code[k]; set({ code }, 'code-' + k); };
  $('#code-src').oninput = () => { clearTimeout(wait); wait = setTimeout(put, 400); };
  $('#code-at').onchange = () => { fillCode(); frame.querySelector(`#${$('#code-at').value} .skill:last-child`)?.scrollIntoView({ behavior: 'smooth' }); };
  $('#code-del').onclick = () => { $('#code-src').value = ''; put(); };
}
function fillCode() {
  const at = $('#code-at'); if (!at?.value) return;
  if (document.activeElement !== $('#code-src')) $('#code-src').value = state.code[at.value] || '';
  $('#code-del').disabled = !state.code[at.value];
  for (const o of at.options) o.textContent = o.dataset.t + (state.code[o.value] ? ' ●' : '');
}
function buildDia(d) {
  const box = document.createElement('div'); box.className = 'dia-ed';
  box.innerHTML = `<label for="dia-at">넣을 곳</label><select id="dia-at"></select>
<label for="dia-src">Mermaid 글</label><textarea id="dia-src" rows="12" spellcheck="false" placeholder="여기에 Mermaid 글을 붙여 넣거나 아래 틀을 고르세요"></textarea>
<pre id="dia-err" role="status"></pre>
<div class="seg" role="group" aria-label="틀 고르기"></div>
<label for="dia-cap">도식 설명 (선택)</label><input id="dia-cap" type="text">
<button id="dia-del">이 도식 지우기</button>`;
  d.append(box);
  let wait = 0;
  const put = () => {
    const k = $('#dia-at').value, src = $('#dia-src').value.trim(), cap = $('#dia-cap').value.trim(), dia = { ...state.dia };
    if (src) dia[k] = { src, cap }; else delete dia[k];
    diaMsg(''); set({ dia }, 'dia-' + k);
  };
  $('#dia-src').oninput = $('#dia-cap').oninput = () => { clearTimeout(wait); wait = setTimeout(put, 500); };
  $('#dia-at').onchange = () => { diaMsg(''); fillDia(); (host($('#dia-at').value)?.closest('.pj'))?.scrollIntoView({ behavior: 'smooth' }); };
  for (const [t, src] of Object.entries(TPL)) {
    const b = document.createElement('button'); b.textContent = t;
    b.onclick = () => { if ($('#dia-src').value.trim() && !confirm('지금 글을 이 틀로 바꿀까요?')) return; $('#dia-src').value = src; put(); };
    box.querySelector('.seg').append(b);
  }
  $('#dia-del').onclick = () => { $('#dia-src').value = $('#dia-cap').value = ''; put(); };
}
function fillDia() {
  const at = $('#dia-at'); if (!at?.value) return;
  const d = state.dia[at.value] || { src: '', cap: '' };
  if (document.activeElement !== $('#dia-src')) $('#dia-src').value = d.src;
  if (document.activeElement !== $('#dia-cap')) $('#dia-cap').value = d.cap || '';
  $('#dia-del').disabled = !d.src;
  for (const o of at.options) o.textContent = o.dataset.t + (state.dia[o.value] ? ' ●' : '');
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
          const b = document.createElement('button'); b.textContent = t; b.dataset.k = f.k; b.dataset.v = v; if (f.font) b.style.fontFamily = family(v);
          b.onclick = () => set({ [f.k]: v }); seg.append(b);
        }
        row.append(seg);
      } else {
        const r = document.createElement('input');
        Object.assign(r, { type: 'range', min: f.min, max: f.max, step: f.step, id: 'r-' + f.k }); name.htmlFor = r.id;
        r.dataset.k = f.k; r.dataset.u = f.u; r.oninput = () => set(Object.fromEntries([f.k, ...(f.also || [])].map((k) => [k, +r.value])), f.k);
        row.append(r, document.createElement('output'));
      }
      d.append(row);
    }
    if (g.order) { const p = document.createElement('span'); p.textContent = '보여주는 순서'; const o = document.createElement('ol'); o.id = 'order'; o.className = 'ord'; d.append(p, o); }
    panel.append(d);
    if (g.dia) buildDia(d);
    if (g.code) buildCode(d);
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
const AREA = [['.dia', 'dia'], ['.ex', 'code'], ['header .meta dd:nth-of-type(2)', 'title'], ['header .meta', 'meta'], ['header', 'title'], ['.cmp,.nums,.ref', 'chart'], ['h4', 'skill'], ['.solve', 'body']];
const TEXT = 'h3,h4,.meta dd,.cmp dt,.nums dt,.nums dd,.ref,.three dt,.three dd,.dot li,.vs tbody th,.vs td,.again,.ex:not([data-code]) .cap,.ex:not([data-code]) pre';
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
  const find = (t) => { const q = t.closest?.('.toc .id,.toc nav'); if (q) return [q, q.matches('.id') ? 'person' : 'toc']; if (t.closest?.('.toc')) return [t.closest('.toc .in') || t, 'side']; const d = t.closest?.('.doc-t,h2,.tl .t,.tl .axis'); if (d) return [d, 'doc']; const m = t.closest?.('.dia'); if (m) return [m, 'dia']; const p = t.closest?.('.pj'); if (!p) return null; for (const [s, g] of AREA) { const e = t.closest(s); if (e && p.contains(e)) return [e, g]; } return [p, 'all']; };
  let hot = null;
  frame.addEventListener('pointerover', (e) => { hot?.removeAttribute('data-st'); hot = null; if ($('#edit').checked) return; const f = find(e.target); if (f && f[1] !== 'all') { hot = f[0]; hot.setAttribute('data-st', ''); } });
  frame.addEventListener('click', (e) => {
    const link = e.target.closest?.('a'); if (link && $('#edit').checked) e.preventDefault(); else if (link && !(link.getAttribute('href') || '').startsWith('#')) e.preventDefault();
    const f = find(e.target); if (f) { const m = f[0].dataset?.dia; if (m) { $('#dia-at').value = m; fillDia(); } openGroup(f[1]); }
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
  const spot = (v, t) => { const o = new Option(t, v); o.dataset.t = t; return o; };
  $('#dia-at').replaceChildren(...[...frame.querySelectorAll('.pj')].map((p) => spot(p.id, p.querySelector('h3').textContent)));
  $('#code-at').replaceChildren(...[...frame.querySelectorAll('#challenge .pj')].map((p) => spot(p.id, p.querySelector('h3').textContent)));
  drawn.clear();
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
  say('저장하는 중입니다.');
  try {
    await drawing;
    const css = toCss(state), page = textDirty || htmlDirty ? await pageHtml() : null;
    // 편집용 서버(node studio-server.mjs)로 열었으면 브라우저 종류와 상관없이 바로 저장된다
    const res = await fetch('/__save', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ [CSS]: css, ...(page ? { [PAGE]: page } : {}) }) }).catch(() => null);
    if (res?.ok && (await res.text()) === 'saved') {
      const wrote = textDirty; saved = JSON.stringify(state); textDirty = htmlDirty = false; paint();
      say(`저장했습니다. 경력기술서를 새로고침하면 보입니다.${wrote ? ' 고친 글도 함께 저장했습니다.' : ''}`); return;
    }
    if (!window.showDirectoryPicker) {
      download('project.css', css); if (textDirty || htmlDirty) download(PAGE, await pageHtml());
      say('아직 반영되지 않았습니다. 파일을 다운로드 폴더에 받아 두었습니다. 터미널에서 npx serve를 끄고 node studio-server.mjs 로 다시 열면 바로 저장됩니다.', true); return;
    }
    if (!dir) {
      say('resume 폴더를 골라 주세요. 한 번만 고르면 됩니다.');
      const d = await showDirectoryPicker({ mode: 'readwrite' });
      try { await d.getFileHandle(PAGE); await d.getDirectoryHandle('assets'); } catch { say('이 폴더에는 career.html이 없습니다. IdeaProjects 안의 resume 폴더를 골라 주세요.', true); return; }
      dir = d;
    }
    const html = textDirty || htmlDirty ? await pageHtml() : null;
    await write(dir, CSS, css);
    if (html) await write(dir, PAGE, html);
    const wrote = textDirty; saved = JSON.stringify(state); textDirty = htmlDirty = false;
    say(`저장했습니다. 경력기술서를 새로고침하면 보입니다.${wrote ? ' 고친 글도 함께 저장했습니다.' : ''}`);
  } catch (e) {
    say(e.name === 'AbortError' ? '저장을 취소했습니다.' : `저장하지 못했습니다: ${e.message}`, e.name !== 'AbortError');
  }
};
$('#undo').onclick = () => { state = past.pop(); lastKey = ''; paint(); };
$('#reset').onclick = () => { set({ ...START, dia: state.dia, code: state.code }); };
$('#jump').onchange = (e) => (frame.getElementById(e.target.value) || frame.body).scrollIntoView({ behavior: 'smooth' });
$('#edit').onchange = (e) => setEdit(e.target.checked);
for (const b of document.querySelectorAll('#view button')) b.onclick = () => { width = +b.dataset.w; for (const x of document.querySelectorAll('#view button')) x.setAttribute('aria-pressed', String(x === b)); fit(); };
addEventListener('resize', fit);
addEventListener('beforeunload', (e) => { if (dirty()) e.preventDefault(); });

let draft = null;
try { draft = JSON.parse(localStorage.getItem(KEY)); } catch {}
const all = document.createElement('style'); all.textContent = Object.keys(FONTS).map((k) => faces(k, '')).join('\n'); document.head.append(all);
buildPanel(); paint(); fit();
(async () => {
  const read = (t) => { try { const v = { ...BASE, ...JSON.parse(t) }; v.order = okOrder(v.order); return v; } catch { return null; } };
  let file = null;
  try { const m = (await (await fetch(CSS, { cache: 'no-store' })).text()).match(/\/\*studio:(.*?)\*\//); file = m && read(m[1]); } catch {}
  state = file || { ...START }; saved = JSON.stringify(state);
  const fixOrder = (v) => { if (v.order) v.order = okOrder(v.order); return v; };
  if (draft) fixOrder(draft.state || draft);
  ready = true;
  // 저장하지 않은 설정이 있으면 불러오되, 그사이 파일에서 바뀐 값은 파일을 따른다
  const old = draft?.state ? { base: draft.base ? fixOrder({ ...BASE, ...JSON.parse(draft.base) }) : BASE, state: { ...BASE, ...draft.state } } : { base: BASE, state: { ...BASE, ...draft } };
  const mine = { ...state };
  for (const k of Object.keys(BASE)) if (JSON.stringify(old.state[k]) !== JSON.stringify(old.base[k])) mine[k] = old.state[k];
  if (JSON.stringify(mine) !== saved) { past.push(state); state = mine; say('저장하지 않은 지난 설정을 불러왔습니다. 되돌리기를 누르면 저장된 모양으로 돌아갑니다.'); }
  paint();
})();
