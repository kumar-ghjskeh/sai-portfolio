import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollFadeUp(selector, options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        selector ? el.querySelectorAll(selector) : el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: options.duration || 0.8,
          stagger: options.stagger || 0,
          ease: options.ease || 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: options.start || 'top 85%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}
