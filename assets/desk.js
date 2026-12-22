// 형광펜: 페이지를 열 때마다 6가지 색 중 하나를 고르고, 드래그한 뒤 3초가 지나면 서서히 옅어진다
{
  const PENS = [
    [255, 226, 60],   // 노랑
    [178, 232, 88],   // 연두
    [110, 226, 196],  // 민트
    [126, 200, 255],  // 하늘색
    [192, 162, 255],  // 보라
    [255, 172, 206],  // 연핑크
  ];
  const PEN = PENS[Math.floor(Math.random() * PENS.length)];
  const ALPHA = 0.5, HOLD = 3000, FADE = 800;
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
