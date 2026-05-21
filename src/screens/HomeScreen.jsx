import ScreenFrame from '../components/ScreenFrame.jsx';
import { ChunkyButton } from '../components/ui.jsx';
import { PhotoSticker } from '../components/Stickers.jsx';
import { COLORS } from '../theme';
import { formatDate } from '../model';

const HERO = '/bark-buddies-hero.jpeg';

const SCATTER = [
  { e: '🦴', x: 8, y: 14, r: -18, s: 38, o: .5 },
  { e: '🎾', x: 88, y: 10, r: 14, s: 42, o: .55 },
  { e: '🐾', x: 18, y: 78, r: 10, s: 34, o: .45 },
  { e: '🦴', x: 78, y: 82, r: -12, s: 36, o: .5 },
  { e: '🎾', x: 5, y: 48, r: 22, s: 30, o: .4 },
  { e: '🐾', x: 92, y: 50, r: -8, s: 32, o: .45 },
  { e: '🐾', x: 46, y: 6, r: 6, s: 30, o: .4 },
  { e: '🦴', x: 48, y: 90, r: -22, s: 28, o: .4 },
];

export default function HomeScreen({ sightings, onReport, onMap, onMySpots, onSettings, onOpenDetail }) {
  const total = sightings.length;
  const reunited = sightings.filter((s) => s.status === 'reunited').length;
  const vet = sightings.filter((s) => s.status === 'vet').length;
  const recent = sightings.slice(0, 5);

  return (
    <ScreenFrame>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 40%, ${COLORS.bg} 0%, ${COLORS.bgDeep} 100%)`,
      }} />

      {SCATTER.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', left: `${s.x}%`, top: `${s.y}%`,
          fontSize: s.s, opacity: s.o,
          transform: `translate(-50%,-50%) rotate(${s.r}deg)`,
          userSelect: 'none', pointerEvents: 'none',
        }}>{s.e}</div>
      ))}

      <button onClick={onSettings} aria-label="Settings" style={{
        position: 'absolute', top: 28, right: 28,
        width: 56, height: 56, borderRadius: 16, border: 'none', cursor: 'pointer',
        background: '#fff', color: COLORS.inkSoft, fontSize: 28,
        boxShadow: '0 4px 0 rgba(44,37,70,.12), 0 6px 14px rgba(44,37,70,.10)',
      }}>⚙️</button>

      <div style={{
        position: 'absolute', inset: '40px 40px 100px 40px',
        display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 40, alignItems: 'center',
      }}>
        {/* Hero artwork */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            position: 'relative', background: '#fff', borderRadius: 32, padding: 16,
            boxShadow: `0 10px 0 ${COLORS.purpleDk}, 0 14px 28px rgba(44,37,70,.18)`,
            border: `5px solid ${COLORS.purple}`, transform: 'rotate(-2deg)',
          }}>
            <img src={HERO} alt="Bark Buddies"
              style={{ display: 'block', width: 580, height: 'auto', borderRadius: 20, userSelect: 'none' }} />
            <div style={{
              position: 'absolute', top: -14, left: 60, width: 80, height: 28,
              background: COLORS.yellow + 'dd', border: `2px solid ${COLORS.yellowDk}`,
              borderRadius: 4, transform: 'rotate(-8deg)', boxShadow: '0 2px 6px rgba(44,37,70,.15)',
            }} />
            <div style={{
              position: 'absolute', bottom: -12, right: 50, width: 70, height: 26,
              background: COLORS.green + 'dd', border: `2px solid ${COLORS.greenDk}`,
              borderRadius: 4, transform: 'rotate(6deg)', boxShadow: '0 2px 6px rgba(44,37,70,.15)',
            }} />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22, paddingLeft: 12 }}>
          <h2 style={{
            margin: 0, fontFamily: '"Fredoka", system-ui, sans-serif',
            fontWeight: 700, fontSize: 52, lineHeight: 1.0, color: COLORS.purple, letterSpacing: '-0.01em',
          }}>Spot a lost<br />dog?</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignSelf: 'stretch' }}>
            <ChunkyButton kind="green" icon="📸" big onClick={onReport} style={{ justifyContent: 'flex-start' }}>
              Report a sighting
            </ChunkyButton>
            <div style={{ display: 'flex', gap: 12 }}>
              <ChunkyButton kind="purple" icon="🗺️" onClick={onMap} style={{ flex: 1, justifyContent: 'center' }}>
                Map
              </ChunkyButton>
              <ChunkyButton kind="white" icon="📖" onClick={onMySpots} style={{ flex: 1, justifyContent: 'center' }}>
                My Spots
              </ChunkyButton>
            </div>
          </div>

          {/* Stats pill */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '10px 18px 10px 12px', borderRadius: 999, background: '#fff',
            boxShadow: '0 4px 0 rgba(44,37,70,.10), 0 6px 14px rgba(44,37,70,.10)',
            fontSize: 18, fontWeight: 700, color: COLORS.ink,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%', background: COLORS.purple, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
            }}>🐶</div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <span style={{ fontSize: 12, color: COLORS.inkSoft, fontWeight: 700, letterSpacing: '0.06em' }}>
                YOUR SIGHTINGS
              </span>
              <span>
                <span style={{ color: COLORS.purple }}>{total} reported</span>
                <span style={{ color: COLORS.greyDk, fontWeight: 600 }}>{'  ·  '}</span>
                <span style={{ color: COLORS.greenDk }}>{reunited} reunited 🎉</span>
                <span style={{ color: COLORS.greyDk, fontWeight: 600 }}>{'  ·  '}</span>
                <span style={{ color: COLORS.yellowDk }}>{vet} at the vet ⭐</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent strip */}
      <div style={{
        position: 'absolute', left: 40, right: 40, bottom: 24,
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <span style={{
          fontSize: 14, fontWeight: 700, color: COLORS.inkSoft, letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>Recent</span>
        <div style={{ display: 'flex', gap: 12, flex: 1 }}>
          {recent.length === 0 && (
            <span style={{ fontSize: 16, color: COLORS.inkSoft, fontWeight: 600 }}>
              No sightings yet — tap <strong style={{ color: COLORS.greenDk }}>Report a sighting</strong> to add your first dog! 🐾
            </span>
          )}
          {recent.map((s) => (
            <button key={s.id} onClick={() => onOpenDetail(s.id)} style={{
              appearance: 'none', cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 12px 6px 6px', borderRadius: 999,
              background: '#ffffffcc', border: `2px solid ${COLORS.bgDeep}`,
            }}>
              <PhotoSticker src={s.photoUri} size={36} status={s.status} />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, textAlign: 'left' }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: COLORS.ink }}>{s.name}</span>
                <span style={{ fontSize: 11, color: COLORS.inkSoft, fontWeight: 600 }}>{formatDate(s.spottedAt)}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ScreenFrame>
  );
}
