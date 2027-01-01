// 操作の動画：画面に入ったときだけ音なしで再生する。「視差効果を減らす」の設定では自動再生しない。
{
  const auto = !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window;
  document.querySelectorAll('.shot video').forEach(v => {
    // 標準の操作部は画面の下を隠すので、動画の下に再生・一時停止のボタンを置く
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'shot-btn';
    v.controls = false; v.after(b);
    const label = () => { b.textContent = v.paused ? '▶ 動画を再生' : 'Ⅱ 一時停止'; };
    let stopped = false; // 見ている人が止めた動画は、自動では再生しない
    const play = () => v.play().catch(() => {});
    b.addEventListener('click', () => { if (v.paused) { stopped = false; play(); } else { stopped = true; v.pause(); } });
    v.addEventListener('play', label); v.addEventListener('pause', label); label();
    if (auto) new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause(); else if (!stopped) play();
    }, { threshold: .4 }).observe(v);
  });
}
