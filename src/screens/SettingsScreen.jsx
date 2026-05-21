import ScreenFrame from '../components/ScreenFrame.jsx';
import { ChunkyButton } from '../components/ui.jsx';
import { COLORS, PALETTES } from '../theme';

const THEMES = [
  { key: 'classic', label: 'Classic', emoji: '💜' },
  { key: 'berry', label: 'Berry', emoji: '🍓' },
  { key: 'ocean', label: 'Ocean', emoji: '🌊' },
];

export default function SettingsScreen({ settings, setSettings, onBack }) {
  return (
    <ScreenFrame>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 30%, ${COLORS.bg} 0%, ${COLORS.bgDeep} 100%)` }} />

      {/* Header */}
      <div style={{ position: 'absolute', top: 28, left: 32, right: 32, display: 'flex', alignItems: 'center', gap: 16 }}>
        <ChunkyButton kind="white" icon="←" onClick={onBack}>Home</ChunkyButton>
        <h1 style={{
          margin: 0, fontFamily: '"Fredoka", system-ui, sans-serif', fontWeight: 700, fontSize: 44,
          color: COLORS.purple, display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{ fontSize: 44 }}>⚙️</span>Settings
        </h1>
      </div>

      <div style={{ position: 'absolute', top: 120, left: 32, right: 32, bottom: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Theme picker */}
        <Card>
          <CardTitle emoji="🎨" title="Pick your colors" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
            {THEMES.map((t) => (
              <ThemeCard key={t.key} theme={t} active={settings.theme === t.key} onClick={() => setSettings({ theme: t.key })} />
            ))}
          </div>
        </Card>

        {/* Sticker tilt */}
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <CardTitle emoji="📐" title="Tilt the stickers" />
              <span style={{ fontSize: 18, color: COLORS.inkSoft, fontWeight: 600 }}>
                Give the stickers in My Spots a fun, slightly crooked sticker-book look.
              </span>
            </div>
            <BigToggle on={settings.stickerTilt} onClick={() => setSettings({ stickerTilt: !settings.stickerTilt })} />
          </div>
        </Card>

        <div style={{ marginTop: 'auto', textAlign: 'center', fontSize: 16, color: COLORS.inkSoft, fontWeight: 600 }}>
          🐶 Bark Buddies · your dogs are saved right on this iPad.
        </div>
      </div>
    </ScreenFrame>
  );
}

function Card({ children }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 26, padding: 24,
      boxShadow: `0 8px 0 ${COLORS.purpleDk}22, 0 12px 26px rgba(44,37,70,.10)`, border: `4px solid ${COLORS.bgDeep}`,
    }}>{children}</div>
  );
}

function CardTitle({ emoji, title }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
      <span style={{ fontSize: 30 }}>{emoji}</span>
      <span style={{ fontFamily: '"Fredoka", system-ui, sans-serif', fontWeight: 700, fontSize: 28, color: COLORS.ink }}>{title}</span>
    </div>
  );
}

function ThemeCard({ theme, active, onClick }) {
  const p = PALETTES[theme.key];
  return (
    <button onClick={onClick} style={{
      appearance: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
      background: p.bg, borderRadius: 20, padding: 18,
      border: `5px solid ${active ? p.purple : 'transparent'}`,
      boxShadow: active ? `0 6px 0 ${p.purpleDk}` : '0 4px 0 rgba(44,37,70,.10)',
      position: 'relative', transition: 'transform .1s',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 28 }}>{theme.emoji}</span>
        <span style={{ fontWeight: 700, fontSize: 24, color: p.purpleDk }}>{theme.label}</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[p.purple, p.green, p.yellow, p.blue].map((c, i) => (
          <div key={i} style={{ width: 34, height: 34, borderRadius: '50%', background: c, boxShadow: '0 3px 0 rgba(44,37,70,.15)' }} />
        ))}
      </div>
      {active && (
        <div style={{
          position: 'absolute', top: -14, right: -14, width: 40, height: 40, borderRadius: '50%',
          background: p.green, border: `3px solid ${p.greenDk}`, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 900,
          boxShadow: '0 3px 0 rgba(44,37,70,.2)',
        }}>✓</div>
      )}
    </button>
  );
}

function BigToggle({ on, onClick }) {
  return (
    <button onClick={onClick} aria-pressed={on} style={{
      appearance: 'none', border: 'none', cursor: 'pointer', flex: '0 0 auto',
      width: 108, height: 60, borderRadius: 999, padding: 6,
      background: on ? COLORS.green : COLORS.grey,
      boxShadow: `inset 0 3px 6px rgba(0,0,0,.2)`, transition: 'background .15s',
      display: 'flex', alignItems: 'center', justifyContent: on ? 'flex-end' : 'flex-start',
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: '50%', background: '#fff',
        boxShadow: '0 3px 6px rgba(0,0,0,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
      }}>{on ? '🐾' : ''}</div>
    </button>
  );
}
