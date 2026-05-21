import { COLORS, dogPalette } from '../theme';

// Placeholder dog portrait (colored disc + emoji), or a dashed empty slot.
export function DogSticker({ dog, size = 120, locked = false }) {
  if (locked) {
    return (
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: COLORS.bgDeep,
        border: `${Math.max(3, size * 0.04)}px dashed ${COLORS.grey}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: COLORS.greyDk, fontSize: size * 0.42,
      }}>🐾</div>
    );
  }
  const palette = dogPalette(dog?.color);
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `radial-gradient(circle at 35% 30%, ${palette.hi}, ${palette.bg} 65%)`,
      border: `${Math.max(3, size * 0.045)}px solid ${palette.ring}`,
      boxShadow: `0 ${size * 0.05}px 0 ${palette.shadow}, 0 ${size * 0.08}px ${size * 0.16}px rgba(44,37,70,.15)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.58, lineHeight: 1, position: 'relative', userSelect: 'none',
    }}>
      <span style={{ filter: 'drop-shadow(0 2px 0 rgba(0,0,0,0.08))' }}>{dog?.emoji || '🐕'}</span>
      <span style={{ position: 'absolute', top: '8%', right: '12%', fontSize: size * 0.16, opacity: .85 }}>✨</span>
    </div>
  );
}

// A real sighting photo framed as a circular sticker; ring color = status.
export function PhotoSticker({ src, size = 120, label, status = 'reunited' }) {
  const ring = status === 'reunited' ? COLORS.green
    : status === 'vet' ? COLORS.yellow
    : COLORS.purple;
  const ringDk = status === 'reunited' ? COLORS.greenDk
    : status === 'vet' ? COLORS.yellowDk
    : COLORS.purpleDk;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `${Math.max(3, size * 0.045)}px solid ${ring}`,
      boxShadow: `0 ${size * 0.05}px 0 ${ringDk}, 0 ${size * 0.08}px ${size * 0.16}px rgba(44,37,70,.15)`,
      overflow: 'hidden', position: 'relative', background: COLORS.bgDeep,
    }}>
      {src
        ? <img src={src} alt={label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <div style={{
            width: '100%', height: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55,
          }}>🐶</div>}
    </div>
  );
}
