// A tap on Start before the 3D world is ready is kept, and the game starts by itself once it is.
(() => {
  const B = document.body; let b = null; const drop = () => { b = null; B.classList.remove('soon'); };
  addEventListener('pagehide', drop); // leaving for another page cancels it
  addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('#title .gold,#intro .gold'); if (B.classList.contains('ready')) return; if (!t) { if (e.target.closest && e.target.closest('a')) drop(); return; } e.preventDefault(); e.stopImmediatePropagation(); b = t; B.classList.add('soon'); }, true);
  new MutationObserver((_, o) => { if (!B.classList.contains('ready')) return; o.disconnect(); const s = B.dataset.s; if (b) requestAnimationFrame(() => { if (b && B.dataset.s === s) b.click(); }); }).observe(B, { attributes: true, attributeFilter: ['class'] });
})();
