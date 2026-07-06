import { cn } from '@/lib/utils';

interface KisuMarkProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

/**
 * The dotted-ring "face" mark — KISU's signature element. A ring of dots
 * (never a solid stroke, echoing the dot-matrix wordmark) with two small
 * squares standing in for eyes. Reused at multiple sizes: hero mark on
 * splash, small avatar in the sidebar, and a pulsing loading indicator
 * during agent "thinking" states.
 */
export function KisuMark({ size = 96, animated = false, className }: KisuMarkProps) {
  const dotCount = 28;
  const radius = size / 2 - 4;
  const center = size / 2;
  const dots = Array.from({ length: dotCount }, (_, i) => {
    const angle = (i / dotCount) * Math.PI * 2 - Math.PI / 2;
    return {
      cx: center + radius * Math.cos(angle),
      cy: center + radius * Math.sin(angle),
      delay: (i / dotCount) * 1.2,
    };
  });

  const eyeSize = size * 0.09;
  const eyeGap = size * 0.16;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn('overflow-visible', className)}>
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={size * 0.014}
          fill="white"
          className={animated ? 'animate-pulse-dot' : ''}
          style={animated ? { animationDelay: `${dot.delay}s` } : undefined}
        />
      ))}
      <rect
        x={center - eyeGap - eyeSize / 2}
        y={center - eyeSize / 2}
        width={eyeSize}
        height={eyeSize}
        rx={eyeSize * 0.25}
        fill="white"
      />
      <rect
        x={center + eyeGap - eyeSize / 2}
        y={center - eyeSize / 2}
        width={eyeSize}
        height={eyeSize}
        rx={eyeSize * 0.25}
        fill="white"
      />
    </svg>
  );
}
