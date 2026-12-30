'use strict';
// NovaFox pointer effects: a soft aurora spotlight that follows the cursor and a
// hitmarker on primary click. UI surface only; respects prefers-reduced-motion.
function createEffects() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const spot = document.createElement('div');
  spot.className = 'fx-spot';
  spot.setAttribute('aria-hidden', 'true');
  document.body.append(spot);

  let raf = 0;
  let tx = innerWidth / 2;
  let ty = innerHeight / 2;
  function paint() {
    raf = 0;
    spot.style.transform = `translate3d(${Math.round(tx - 280)}px,${Math.round(ty - 280)}px,0)`;
  }
  function move(e) {
    if (reduce.matches || e.pointerType === 'touch') return;
    tx = e.clientX;
    ty = e.clientY;
    if (!spot.classList.contains('on')) spot.classList.add('on');
    if (!raf) raf = requestAnimationFrame(paint);
  }
  function hide() { spot.classList.remove('on'); }

  function hit(e) {
    if (reduce.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const h = document.createElement('span');
    h.className = 'fx-hit';
    h.setAttribute('aria-hidden', 'true');
    h.style.left = `${e.clientX}px`;
    h.style.top = `${e.clientY}px`;
    h.innerHTML = '<b></b><b></b><b></b><b></b><u></u>';
    document.body.append(h);
    setTimeout(() => h.remove(), 650);
  }

  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerdown', hit, { passive: true });
  addEventListener('blur', hide);
  document.addEventListener('mouseleave', hide);

  return { hide };
}
