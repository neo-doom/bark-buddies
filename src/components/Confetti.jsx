import { useMemo } from 'react';
import { COLORS } from '../theme';

// Fires once when mounted (mount it only in the decided state).
export default function Confetti({ count = 44 }) {
  const pieces = useMemo(() => {
    const colors = [COLORS.purple, COLORS.green, COLORS.yellow, COLORS.blue, COLORS.pink];
    return Array.from({ length: count }, (_, i) => ({
      x: Math.random() * 100,
      delay: Math.random() * 0.25,
      dur: 1.4 + Math.random() * 1.2,
      drift: (Math.random() - 0.5) * 160,
      rot: Math.random() * 720 - 360,
      color: colors[i % colors.length],
      w: 8 + Math.random() * 10,
      h: 6 + Math.random() * 10,
      round: Math.random() > 0.6,
    }));
  }, [count]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 50 }}>
      {pieces.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', left: `${p.x}%`, top: '-6%',
          width: p.w, height: p.h,
          background: p.color, borderRadius: p.round ? '50%' : 2,
          animation: `bb-confetti ${p.dur}s ${p.delay}s ease-in forwards`,
          ['--drift']: `${p.drift}px`, ['--rot']: `${p.rot}deg`,
        }} />
      ))}
      <style>{`
        @keyframes bb-confetti {
          0%   { transform: translate(0,0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--drift), 900px) rotate(var(--rot)); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
