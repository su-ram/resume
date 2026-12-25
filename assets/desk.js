// 형광펜: 페이지를 열 때마다 7가지 색 중 하나를 고르고, 드래그한 뒤 3초가 지나면 서서히 옅어진다.
// 브라우저 기본 선택 색은 줄 간격에 따라 높이가 달라져서, 같은 높이의 띠를 직접 그린다.
{
  const PENS = [
    [255, 226, 60],   // 노랑
    [178, 232, 88],   // 연두
    [110, 226, 196],  // 민트
    [126, 200, 255],  // 하늘색
    [192, 162, 255],  // 보라
    [255, 172, 206],  // 연핑크
    [255, 178, 92],   // 주황
  ];
  const PEN = PENS[Math.floor(Math.random() * PENS.length)];
  const ALPHA = 0.55, HOLD = 3000, FADE = 800;
  const HEIGHT = 20;     // 본문 띠 높이(px)
  const BIG = 19;        // 이보다 큰 제목만 글자 크기에 맞춰 띠를 키운다

  const css = document.head.appendChild(document.createElement('style'));
  css.textContent = `::selection{background:transparent}
.pen{position:absolute;left:0;top:0;pointer-events:none;mix-blend-mode:multiply;z-index:2}
.pen i{position:absolute;border-radius:2px;background:rgba(${PEN},${ALPHA})}
@media print{.pen{display:none}}`;
  const layer = document.body.appendChild(document.createElement('div'));
  layer.className = 'pen';
  layer.setAttribute('aria-hidden', 'true');

  // 선택한 글자를 줄 단위 띠로 바꾼다
  const bands = (range) => {
    const root = range.commonAncestorContainer;
    const texts = [];
    if (root.nodeType === Node.TEXT_NODE) texts.push(root);
    else {
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) if (range.intersectsNode(walk.currentNode)) texts.push(walk.currentNode);
    }
    const out = [];
    for (const node of texts) {
      const el = node.parentElement;
      if (!node.data.trim() || el.closest('.sr,script,style')) continue;
      const part = document.createRange();
      part.setStart(node, node === range.startContainer ? range.startOffset : 0);
      part.setEnd(node, node === range.endContainer ? range.endOffset : node.length);
      const size = parseFloat(getComputedStyle(el).fontSize);
      const h = size > BIG ? Math.round(size * 1.3) : HEIGHT;
      for (const r of part.getClientRects()) {
        if (r.width < 1) continue;
        const mid = r.top + r.height / 2, last = out.at(-1);
        // 같은 줄에서 이어지는 조각은 하나로 합쳐 겹쳐 칠해지지 않게 한다
        if (last && last.h === h && Math.abs(last.mid - mid) < 4 && r.left - last.right < 3 && r.left >= last.left) {
          last.right = Math.max(last.right, r.right);
        } else out.push({ left: r.left, right: r.right, mid, h });
      }
    }
    return out;
  };

  let queued = 0;
  const draw = () => {
    queued = 0;
    const sel = getSelection();
    layer.replaceChildren();
    if (!sel.rangeCount || sel.isCollapsed) return;
    for (const b of bands(sel.getRangeAt(0))) {
      const i = document.createElement('i');
      i.style.cssText = `left:${b.left + scrollX}px;top:${Math.round(b.mid + scrollY - b.h / 2)}px;width:${b.right - b.left}px;height:${b.h}px`;
      layer.append(i);
    }
  };
  const redraw = () => { queued ||= requestAnimationFrame(draw); };
  document.addEventListener('selectionchange', redraw);
  addEventListener('resize', redraw);

  let timer = 0, fade = null;
  const reset = () => { clearTimeout(timer); fade?.cancel(); fade = null; };
  document.addEventListener('pointerdown', (e) => {
    reset();
    // 칠해진 글 위에서 다시 드래그하면 브라우저가 글을 '옮기려' 하므로, 먼저 선택을 푼다
    if (e.pointerType === 'mouse' && e.button === 0 && !e.shiftKey) getSelection().removeAllRanges();
  });
  document.addEventListener('keydown', reset);
  document.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (getSelection().isCollapsed) return;
      fade = layer.animate({ opacity: [1, 0] }, { duration: FADE, fill: 'forwards' });
      fade.onfinish = () => { getSelection().removeAllRanges(); layer.replaceChildren(); reset(); };
    }, HOLD);
  });
}
