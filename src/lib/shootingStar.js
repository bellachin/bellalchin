// A streak across the upper sky, like the original site's shooting stars.
// Appended to <body> (styled by .shoot in global.css) and removed when it finishes.
export function shoot() {
  if (typeof document === 'undefined' || document.hidden) return;
  const el = document.createElement('div');
  el.className = 'shoot';
  const x = Math.random() * window.innerWidth * 0.8;
  const y = Math.random() * window.innerHeight * 0.45;
  const ang = 20 + Math.random() * 20;
  const dist = 380 + Math.random() * 320;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  const a = el.animate(
    [
      { transform: `rotate(${ang}deg) translateX(0)`, opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { transform: `rotate(${ang}deg) translateX(${dist}px)`, opacity: 0 }
    ],
    { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
  );
  a.onfinish = () => el.remove();
}
