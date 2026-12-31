import { useEffect } from 'react';


let lastPointer = { x: 0, y: 0 };
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** La pizza s'envole du doigt jusqu'au bouton panier. */
export function flyToCart(src: string) {
  const cart = document.querySelector('button[aria-label^="Ouvrir le panier"]');
  if (!cart || calm()) return;
  const to = cart.getBoundingClientRect();
  const img = document.createElement('img');
  img.src = src;
  img.alt = '';
  img.style.cssText = `position:fixed;left:${lastPointer.x - 45}px;top:${lastPointer.y - 45}px;width:90px;height:90px;border-radius:50%;object-fit:cover;z-index:100;pointer-events:none;box-shadow:0 8px 30px rgba(0,0,0,.5)`;
  document.body.appendChild(img);
  const dx = to.left + to.width / 2 - lastPointer.x;
  const dy = to.top + to.height / 2 - lastPointer.y;
  img.animate(
    [
      { transform: 'translate(0,0) scale(1)' },
      { transform: `translate(${dx * 0.4}px,${dy * 0.4 - 140}px) scale(1.1) rotate(200deg)`, offset: 0.45 },
      { transform: `translate(${dx}px,${dy}px) scale(.15) rotate(540deg)` },
    ],
    { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }
  ).onfinish = () => {
    img.remove();
    cart.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 350);
  };
}

/** Cartes en relief + mémorisation de la position du clic. */
export function CardTilt() {
  useEffect(() => {
    let card: HTMLElement | null = null;
    const reset = () => {
      if (card) card.style.transform = card.style.filter = '';
      card = null;
    };
    const down = (e: PointerEvent) => (lastPointer = { x: e.clientX, y: e.clientY });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || calm()) return;
      const next = (e.target as Element).closest<HTMLElement>('article');
      if (next !== card) reset();
      if (!next) return;
      card = next;
      const r = next.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      next.style.transform = `perspective(900px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) scale(1.02)`;
      next.style.filter = `drop-shadow(${-x * 24}px ${18 - y * 16}px 22px rgba(60,30,10,.28))`;
    };
    window.addEventListener('pointerdown', down, true);
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointerdown', down, true);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return null;
}
