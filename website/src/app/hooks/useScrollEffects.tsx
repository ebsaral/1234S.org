'use client';

import { RefObject, useEffect, useRef, useState, useSyncExternalStore } from 'react';

const subscribeToScroll = (callback: () => void) => {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
};

const getScrollY = () => window.scrollY;
const getServerScrollY = () => 0;

export const useScrollEffects = () => {
  const scrollY = useSyncExternalStore(subscribeToScroll, getScrollY, getServerScrollY);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('down');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrollDirection(currentScrollY > lastScrollY.current ? 'down' : 'up');
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    lastScrollY.current = window.scrollY;
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollY, scrollDirection };
};

export const useIntersectionObserver = (ref: RefObject<HTMLDivElement | null>, options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (ref) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsIntersecting(entry.isIntersecting);
        },
        {
          threshold: [0, 0.2, 0.3, 0.5, 1],
          rootMargin: '-80px',
          ...options,
        },
      );

      const element = ref.current;
      if (element) observer.observe(element);
      return () => {
        if (element) observer.unobserve(element);
      };
    }
  }, [ref, options]);

  return [isIntersecting];
};
