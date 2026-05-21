import { useEffect, useRef, useState } from 'react';
import ScreenFrame from '../components/ScreenFrame.jsx';
import { COLORS } from '../theme';
import { captureVideoFrame, fileToDataUrl } from '../photo';

const PAWS = [
  { x: 8, y: 14, r: -18, s: 30, o: .12 },
  { x: 90, y: 18, r: 14, s: 34, o: .10 },
  { x: 14, y: 84, r: 8, s: 28, o: .10 },
  { x: 86, y: 80, r: -20, s: 32, o: .12 },
];

export default function CameraScreen({ onCancel, onCapture }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const galleryRef = useRef(null);
  const systemCamRef = useRef(null);
  const [facing, setFacing] = useState('environment');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);

  const stop = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    let cancelled = false;
    async function start() {
      stop();
      setReady(false);
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('unsupported');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: facing }, audio: false,
        });
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setReady(true);
        setError(null);
      } catch (e) {
        setError(e?.name || 'error');
      }
    }
    start();
    return () => { cancelled = true; stop(); };
  }, [facing]);

  const snap = () => {
    const url = captureVideoFrame(videoRef.current);
    if (url) { stop(); onCapture(url); }
  };

  const onPickFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const url = await fileToDataUrl(file);
      stop();
      onCapture(url);
    } catch {
      console.warn('Could not read that photo — please try another.');
    }
  };

  const cancel = () => { stop(); onCancel(); };

  return (
    <ScreenFrame>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 30%, #3a3252, #1d1828)' }} />
      {PAWS.map((p, i) => (
        <span key={i} style={{
          position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
          fontSize: p.s, color: '#fff', opacity: p.o, transform: `rotate(${p.r}deg)`,
        }}>🐾</span>
      ))}

      {/* hidden inputs */}
      <input ref={galleryRef} type="file" accept="image/*" onChange={onPickFile} style={{ display: 'none' }} />
      <input ref={systemCamRef} type="file" accept="image/*" capture="environment" onChange={onPickFile} style={{ display: 'none' }} />

      {/* Top bar */}
      <div style={{
        position: 'absolute', top: 24, left: 24, right: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 3,
      }}>
        <button onClick={cancel} style={topBtn()}>
          <span style={{ fontSize: 26 }}>✕</span><span>Cancel</span>
        </button>
        <div style={{ ...topBtn(), cursor: 'default' }}>
          <span style={{ fontSize: 22 }}>🐶</span><span>Center the dog!</span>
        </div>
        <button onClick={() => setFacing((f) => (f === 'environment' ? 'user' : 'environment'))}
          aria-label="Flip camera" style={{ ...topBtn(), width: 56, height: 56, padding: 0, justifyContent: 'center' }}>
          <span style={{ fontSize: 28 }}>🔄</span>
        </button>
      </div>

      {/* Viewfinder */}
      <div style={{
        position: 'absolute', top: 110, bottom: 200, left: 60, right: 60,
        borderRadius: 32, overflow: 'hidden', background: '#2a2438',
        boxShadow: 'inset 0 0 0 4px rgba(255,255,255,.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <video ref={videoRef} playsInline muted autoPlay
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: facing === 'user' ? 'scaleX(-1)' : 'none',
            display: error ? 'none' : 'block',
          }} />

        {!error && (
          <>
            {[
              { t: 24, l: 24, b: 'auto', r: 'auto', borders: 'top left' },
              { t: 24, r: 24, b: 'auto', l: 'auto', borders: 'top right' },
              { b: 24, l: 24, t: 'auto', r: 'auto', borders: 'bottom left' },
              { b: 24, r: 24, t: 'auto', l: 'auto', borders: 'bottom right' },
            ].map((c, i) => (
              <div key={i} style={{
                position: 'absolute', top: c.t, left: c.l, right: c.r, bottom: c.b, width: 56, height: 56,
                borderTop: c.borders.includes('top') ? '5px solid #fff' : 'none',
                borderBottom: c.borders.includes('bottom') ? '5px solid #fff' : 'none',
                borderLeft: c.borders.includes('left') ? '5px solid #fff' : 'none',
                borderRight: c.borders.includes('right') ? '5px solid #fff' : 'none',
                borderRadius: c.borders.includes('top')
                  ? (c.borders.includes('left') ? '12px 0 0 0' : '0 12px 0 0')
                  : (c.borders.includes('left') ? '0 0 0 12px' : '0 0 12px 0'),
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.4))',
              }} />
            ))}
            <div style={{
              position: 'absolute', width: 260, height: 260, borderRadius: '50%',
              border: '4px dashed rgba(255,255,255,.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44,
              }}>🐾</div>
            </div>
          </>
        )}

        {error && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32, textAlign: 'center', color: '#fff',
          }}>
            <div style={{ fontSize: 64 }}>📷</div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>Let's get a photo!</div>
            <div style={{ fontSize: 18, opacity: .85, maxWidth: 460 }}>
              {error === 'NotAllowedError'
                ? 'The camera is turned off for this app. You can still take a picture or pick one from your photos.'
                : 'We can use your camera or your photos to add a picture.'}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button onClick={() => systemCamRef.current?.click()} style={fallbackBtn(COLORS.green, COLORS.greenDk, '#fff')}>
                📸 Take a photo
              </button>
              <button onClick={() => galleryRef.current?.click()} style={fallbackBtn('#fff', '#cfc8b8', COLORS.ink)}>
                🖼️ Choose from photos
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom controls (hidden in fallback) */}
      {!error && (
        <div style={{
          position: 'absolute', bottom: 28, left: 60, right: 60,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ width: 72 }} />
          <div style={{ position: 'relative', width: 140, height: 140 }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'rgba(255,255,255,.20)' }} />
            {[0, 90, 180, 270].map((deg) => (
              <span key={deg} style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-92px) rotate(${-deg}deg)`,
                fontSize: 22, opacity: .7, color: '#fff',
              }}>🐾</span>
            ))}
            <button onClick={snap} disabled={!ready} aria-label="Take photo" style={{
              position: 'absolute', inset: 14, borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #fff 0%, #f0eee9 100%)',
              border: `6px solid ${COLORS.green}`,
              boxShadow: `0 8px 0 ${COLORS.greenDk}, 0 12px 22px rgba(0,0,0,.4)`,
              cursor: ready ? 'pointer' : 'wait', appearance: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44,
              opacity: ready ? 1 : 0.6,
            }}>📸</button>
          </div>
          <button onClick={() => galleryRef.current?.click()} aria-label="Choose from photos" style={{
            appearance: 'none', border: 'none', cursor: 'pointer',
            width: 72, height: 72, borderRadius: 18, padding: 0, overflow: 'hidden',
            boxShadow: '0 4px 0 rgba(0,0,0,.4)',
          }}>
            <div style={{
              width: '100%', height: '100%', background: COLORS.bgDeep,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32,
            }}>🖼️</div>
          </button>
        </div>
      )}

      {!error && (
        <div style={{
          position: 'absolute', bottom: 178, left: 0, right: 0, textAlign: 'center',
          color: '#fff', opacity: .85, fontSize: 16, fontWeight: 600,
        }}>
          {ready ? 'Hold still! Tap the green button to snap.' : 'Starting the camera…'}
        </div>
      )}
    </ScreenFrame>
  );
}

function topBtn() {
  return {
    appearance: 'none', border: 'none', cursor: 'pointer',
    padding: '10px 20px 10px 14px', borderRadius: 999,
    background: 'rgba(255,255,255,.15)', color: '#fff',
    fontFamily: 'inherit', fontSize: 20, fontWeight: 700,
    display: 'inline-flex', alignItems: 'center', gap: 10, backdropFilter: 'blur(8px)',
  };
}

function fallbackBtn(bg, dk, fg) {
  return {
    appearance: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
    fontWeight: 700, fontSize: 20, padding: '14px 22px', borderRadius: 16,
    background: bg, color: fg, boxShadow: `0 5px 0 ${dk}`,
  };
}
