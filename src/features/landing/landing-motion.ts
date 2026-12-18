'use client';

import { type RefObject } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** All effects are scoped, responsive and completely reverted on navigation. */
export function useLandingMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({ defaults: { duration: .8, ease: 'power3.out' } });
      intro.from('[data-intro="nav"]', { y: -12, opacity: 0, duration: .5 })
        .from('[data-intro="headline"]', { yPercent: 105, stagger: .11 }, '-=.2')
        .from('[data-intro="copy"]', { y: 14, opacity: 0, duration: .6, stagger: .08 }, '-=.48')
        .from('[data-intro="visual"]', { y: 22, opacity: 0, scale: .985, duration: .8 }, '-=.55');

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          opacity: 0, y: 26, duration: .72, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });

      return () => intro.kill();
    });

    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      // The hero photograph has overscan, so parallax never exposes a gap.
      gsap.fromTo('[data-parallax]', { yPercent: -4 }, {
        yPercent: 5, ease: 'none',
        scrollTrigger: {
          trigger: '[data-intro="visual"]', start: 'top bottom', end: 'bottom top', scrub: .7,
        },
      });
      // Reveal the concluding statement progressively as it enters the viewport.
      gsap.fromTo('[data-word]', { opacity: .35 }, {
        opacity: 1, stagger: .12, ease: 'none',
        scrollTrigger: { trigger: '[data-word-group]', start: 'top 93%', end: 'center 65%', scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });
}
