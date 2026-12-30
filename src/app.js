// ============================================
// 一笔画封面的描线动画：线条按顺序一笔一笔画出来，画完停一会儿再来一遍
// ============================================
(function () {
  const svg = document.querySelector('svg.cover-svg');
  if (!svg) return;
  // 按图里从先到后的顺序排好；带填充的是“点”（眼睛这类），其余是“线”
  const paths = Array.from(svg.querySelectorAll('path'));
  if (!paths.length) return;
  const isDot = (p) => p.getAttribute('fill') !== 'none';
  const lines = paths.filter((p) => !isDot(p));

  // 每条线按自己的真实长度藏起来。空白段留两倍长，线的起点才不会冒出一个圆点。
  // 不能用“统一按 1 个单位算”的写法，浏览器那样算精度不够，实线会变成虚线
  const len = new Map(lines.map((p) => [p, p.getTotalLength()]));
  for (const [p, n] of len) {
    p.style.strokeDasharray = `${n} ${n * 2}`;
    p.style.strokeDashoffset = n;
  }
  // 加上 anim，样式才开始把“点”藏起来；脚本没跑的时候整张图就是画好的
  svg.classList.add('anim');

  // 系统设了“减少动效”就直接显示画好的样子
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const p of lines) p.style.strokeDashoffset = 0;
    return;
  }

  function play() {
    // 重播之前，先把上一轮的动画清掉（清掉后线条回到上面设好的藏起来的样子）
    paths.forEach((p) => p.getAnimations().forEach((a) => a.cancel()));
    let t = 500; // 开场先停一下
    for (const p of paths) {
      if (isDot(p)) {
        // 整条隐藏再出现：点除了填充还有一圈描边，只藏填充会留下一个小圈
        p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: t, fill: 'both' });
        t += 150;
      } else {
        p.animate([{ strokeDashoffset: len.get(p) }, { strokeDashoffset: 0 }], { duration: 820, delay: t, fill: 'both', easing: 'cubic-bezier(.3, 0, .2, 1)' });
        t += 560;
      }
    }
    // 画完停 4 秒重来
    setTimeout(play, t + 4000);
  }
  play();
})();
