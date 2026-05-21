import { useState } from 'react';
import { COLORS } from '../theme';

// Primary action button with the offset "depress" shadow.
export function ChunkyButton({ kind = 'green', icon, children, disabled, big, onClick, style }) {
  const [down, setDown] = useState(false);
  const palettes = {
    green: { bg: COLORS.green, dk: COLORS.greenDk, fg: '#fff' },
    purple: { bg: COLORS.purple, dk: COLORS.purpleDk, fg: '#fff' },
    yellow: { bg: COLORS.yellow, dk: COLORS.yellowDk, fg: '#3a2a06' },
    blue: { bg: COLORS.blue, dk: COLORS.blueDk, fg: '#fff' },
    white: { bg: '#ffffff', dk: '#cfc8b8', fg: COLORS.ink },
  };
  const p = palettes[kind] || palettes.green;
  const dim = disabled;
  const pressed = down && !disabled;
  return (
    <button
      onClick={disabled ? undefined : onClick}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      onPointerCancel={() => setDown(false)}
      style={{
        appearance: 'none', border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit', fontWeight: 600,
        background: dim ? COLORS.grey : p.bg,
        color: dim ? COLORS.greyDk : p.fg,
        padding: big ? '20px 36px' : '14px 24px',
        fontSize: big ? 30 : 22,
        borderRadius: big ? 22 : 18,
        boxShadow: dim
          ? `0 4px 0 ${COLORS.greyDk}`
          : pressed
            ? `0 2px 0 ${p.dk}, 0 3px 8px rgba(44,37,70,.15)`
            : `0 6px 0 ${p.dk}, 0 8px 18px rgba(44,37,70,.15)`,
        transform: pressed ? 'translateY(4px)' : 'translateY(0)',
        display: 'inline-flex', alignItems: 'center', gap: 12,
        transition: 'transform .08s, box-shadow .08s',
        WebkitTapHighlightColor: 'transparent',
        ...style,
      }}>
      {icon && <span style={{ fontSize: big ? 36 : 26, lineHeight: 1 }}>{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

export function Chip({ children, bg = '#fff', fg, border, style }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      padding: '10px 18px', borderRadius: 999,
      background: bg, color: fg || COLORS.ink, fontWeight: 700, fontSize: 22,
      boxShadow: '0 4px 0 rgba(44,37,70,.08), 0 6px 16px rgba(44,37,70,.10)',
      border: border || `3px solid rgba(44,37,70,.08)`,
      ...style,
    }}>{children}</div>
  );
}
