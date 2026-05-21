import { useEffect, useState } from 'react';

export const STAGE_W = 1180;
export const STAGE_H = 820;

// Scales the fixed 1180x820 design to fit the current viewport, centered.
// On a portrait screen it shows a gentle "rotate" nudge (iOS PWAs can't lock
// orientation), but still renders the app scaled to the width underneath.
export default function Stage({ children }) {
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  const scale = Math.min(vp.w / STAGE_W, vp.h / STAGE_H);
  const isPortrait = vp.h > vp.w;

  return (
    <div style={{
      position: 'fixed', inset: 0, overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#1d1828',
    }}>
      <div style={{
        width: STAGE_W, height: STAGE_H,
        transform: `scale(${scale})`, transformOrigin: 'center center',
        position: 'relative', flex: '0 0 auto',
        borderRadius: 0, overflow: 'hidden',
      }}>
        {children}
      </div>

      {isPortrait && <RotateHint />}
    </div>
  );
}

function RotateHint() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(29,24,40,.92)', color: '#fff',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 18, textAlign: 'center', padding: 24,
      fontFamily: '"Fredoka", system-ui, sans-serif',
    }}>
      <div style={{ fontSize: 80, animation: 'bb-wiggle 1.4s ease-in-out infinite' }}>🔄</div>
      <div style={{ fontSize: 30, fontWeight: 700 }}>Turn your iPad sideways!</div>
      <div style={{ fontSize: 20, opacity: .8 }}>Bark Buddies works best in landscape 🐶</div>
      <style>{`@keyframes bb-wiggle{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}`}</style>
    </div>
  );
}
