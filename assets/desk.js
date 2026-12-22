// 형광펜: 마우스로 드래그한 뒤 3초가 지나면 서서히 옅어지고 선택이 풀린다
{
  const PEN = [222, 196, 96], ALPHA = 0.42, HOLD = 3000, FADE = 800;
  const rules = document.head.appendChild(document.createElement('style')).sheet;
  rules.insertRule('::selection{}');
  const tint = (a) => { rules.cssRules[0].style.backgroundColor = `rgba(${PEN},${a})`; };
  let timer = 0, frame = 0;
  const reset = () => { clearTimeout(timer); cancelAnimationFrame(frame); tint(ALPHA); };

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
      const start = performance.now();
      const step = (t) => {
        const left = Math.min(1, 1 - (t - start) / FADE);
        if (left > 0) {
          tint((ALPHA * left).toFixed(3));
          frame = requestAnimationFrame(step);
          return;
        }
        getSelection().removeAllRanges();
        tint(ALPHA);
      };
      frame = requestAnimationFrame(step);
    }, HOLD);
  });
}

// 포스트잇: 마우스, 터치, 방향키로 옮긴다
for (const note of document.querySelectorAll('.note')) {
  let x = 0, y = 0, from = null;
  const move = (nx, ny) => {
    const box = note.getBoundingClientRect();
    const left = box.left + scrollX - x, top = box.top + scrollY - y;
    const doc = document.documentElement;
    x = Math.min(Math.max(nx, 4 - left), doc.clientWidth - box.width - 4 - left);
    y = Math.min(Math.max(ny, 4 - top), doc.scrollHeight - box.height - 4 - top);
    note.style.setProperty('--x', x + 'px');
    note.style.setProperty('--y', y + 'px');
  };
  note.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    from = { px: e.pageX, py: e.pageY, x, y };
    note.setPointerCapture(e.pointerId);
    note.classList.add('held');
    getSelection().removeAllRanges();
  });
  note.addEventListener('pointermove', (e) => {
    if (from) move(from.x + e.pageX - from.px, from.y + e.pageY - from.py);
  });
  const drop = () => { from = null; note.classList.remove('held'); };
  note.addEventListener('pointerup', drop);
  note.addEventListener('pointercancel', drop);
  note.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
    if (!d) return;
    e.preventDefault();
    move(x + d[0], y + d[1]);
  });
}
