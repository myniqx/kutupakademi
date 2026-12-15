"use client";

import { useEffect, useRef, useState } from 'react';

type GlowMode = 'border' | 'background' | 'both';
type ColorIntensity = 'low' | 'medium' | 'high';
type Smoothness = 'slow' | 'normal' | 'fast';

type UseCardGlowOptions = {
  mode?: GlowMode;
  colorIntensity?: ColorIntensity;
  enabled?: boolean;
  smoothness?: Smoothness;
};

type GlowStyles = {
  '--mouse-x': string;
  '--mouse-y': string;
  '--glow-opacity': string;
} & React.CSSProperties;

const INTENSITY_VALUES = {
  low: '0.3',
  medium: '0.5',
  high: '0.7',
} as const;

const SMOOTHNESS_VALUES = {
  slow: '300ms',
  normal: '200ms',
  fast: '100ms',
} as const;

/**
 * Updates CSS custom properties directly via rAF instead of React setState on
 * every mousemove, preventing layout thrashing and improving INP responsiveness.
 */
export function useCardGlow({
  mode = 'border',
  colorIntensity = 'medium',
  enabled = true,
  smoothness = 'normal',
}: UseCardGlowOptions = {}) {
  const containerRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    if (!container) return;

    let rect: DOMRect | null = null;
    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const flushPosition = () => {
      rafId = null;
      container.style.setProperty('--mouse-x', `${latestX}px`);
      container.style.setProperty('--mouse-y', `${latestY}px`);
    };

    const handleMouseEnter = () => {
      rect = container.getBoundingClientRect();
      container.style.setProperty('--glow-opacity', INTENSITY_VALUES[colorIntensity]);
      setIsHovered(true);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const activeRect = rect ?? container.getBoundingClientRect();
      rect = activeRect;
      latestX = e.clientX - activeRect.left;
      latestY = e.clientY - activeRect.top;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flushPosition);
      }
    };

    const handleMouseLeave = () => {
      rect = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      container.style.setProperty('--glow-opacity', '0');
      setIsHovered(false);
    };

    container.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, colorIntensity]);

  const glowStyles: GlowStyles = {
    '--mouse-x': '0px',
    '--mouse-y': '0px',
    '--glow-opacity': isHovered ? INTENSITY_VALUES[colorIntensity] : '0',
  };

  const transitionSpeed = SMOOTHNESS_VALUES[smoothness];

  return {
    containerRef,
    glowStyles,
    mode,
    transitionSpeed,
    isActive: enabled && isHovered,
  };
}
