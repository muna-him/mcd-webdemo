import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useReveal(direction: 'up' | 'down' | 'left' | 'right' = 'up', delay = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let x = 0;
    let y = 0;

    switch (direction) {
      case 'up':
        y = 50;
        break;
      case 'down':
        y = -50;
        break;
      case 'left':
        x = 50;
        break;
      case 'right':
        x = -50;
        break;
    }

    gsap.fromTo(
      element,
      {
        opacity: 0,
        x,
        y,
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.7,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 93%',
          once: true,
        },
      }
    );
  }, [direction, delay]);

  return ref;
}
