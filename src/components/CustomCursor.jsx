import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    // Disable on touch / coarse-pointer devices
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) {
      el.style.display = 'none';
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let rafId = null;

    const update = () => {
      el.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      rafId = null;
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest('a, button, .service-card, .service-row-item, .quality-rail-btn, .pillar-accordion-item')
      ) {
        el.classList.add('hovering');
      } else {
        el.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" />;
};

export default CustomCursor;
