import ScreenFrame from '../components/ScreenFrame.jsx';
import { ChunkyButton, Chip } from '../components/ui.jsx';
import { PhotoSticker } from '../components/Stickers.jsx';
import Confetti from '../components/Confetti.jsx';
import { COLORS } from '../theme';

const PAWS = [
  { x: 10, y: 18, r: -20, s: 38, o: .18 },
  { x: 88, y: 22, r: 14, s: 42, o: .16 },
  { x: 14, y: 78, r: 8, s: 34, o: .18 },
  { x: 86, y: 74, r: -18, s: 36, o: .18 },
];

export default function OutcomeScreen({ draft, decided, onDecide, onBack, onDone, onSeeMySpots }) {
  const dogName = (draft?.name || '').trim() || 'this pup';
  const where = draft?.where || 'Nearby';
  const photo = draft?.photo || decided?.photoUri;
  const isDecided = !!decided;
  const outcome = decided ? (decided.status === 'reunited' ? 'owner' : 'vet') : 'pending';
  const suggested = draft?.hasOwner === 'yes' ? 'owner' : draft?.hasOwner === 'no' ? 'vet' : '';

  const themeColor = !isDecided ? COLORS.purple : outcome === 'owner' ? COLORS.green : COLORS.yellow;
  const themeColorDk = !isDecided ? COLORS.purpleDk : outcome === 'owner' ? COLORS.greenDk : COLORS.yellowDk;
  const stickerStatus = !isDecided ? 'pending' : outcome === 'owner' ? 'reunited' : 'vet';

  const headline = !isDecided ? 'You found a dog!' : outcome === 'owner' ? 'Reunited!' : 'Off to the vet!';
  const subline = !isDecided
    ? <>What did you do with <strong style={{ color: COLORS.purple }}>{dogName}</strong>?</>
    : outcome === 'owner'
      ? <><strong style={{ color: COLORS.greenDk }}>{dogName}</strong> is back with their family. Great job!</>
      : <><strong style={{ color: COLORS.yellowDk }}>{dogName}</strong> is safe at the vet — they'll find their family.</>;

  return (
    <ScreenFrame>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 30%, #fff8d8 0%, ${COLORS.bg} 70%)` }} />
      {isDecided && <Confetti />}

      {PAWS.map((p, i) => (
        <span key={i} style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, fontSize: p.s, opacity: p.o, transform: `rotate(${p.r}deg)` }}>🐾</span>
      ))}

      {!isDecided && (
        <button onClick={onBack} style={{
          position: 'absolute', top: 24, left: 24, zIndex: 3,
          appearance: 'none', border: 'none', cursor: 'pointer',
          padding: '10px 18px 10px 12px', borderRadius: 16, background: '#fff', color: COLORS.ink,
          fontWeight: 700, fontSize: 18, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 8,
          boxShadow: '0 4px 0 rgba(44,37,70,.10), 0 6px 14px rgba(44,37,70,.10)',
        }}>
          <span style={{ fontSize: 22 }}>←</span><span>Back</span>
        </button>
      )}

      <div style={{ position: 'absolute', top: 24, right: 24, zIndex: 3 }}>
        <Chip bg="#fff" fg={COLORS.inkSoft}>
          <span style={{ fontSize: 22 }}>📍</span><span style={{ fontSize: 18 }}>Spotted at {where}</span>
        </Chip>
      </div>

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: 820, maxWidth: '94%', background: '#fff', borderRadius: 36, padding: '36px 44px 32px',
          boxShadow: `0 12px 0 ${themeColorDk}, 0 18px 40px rgba(44,37,70,.15)`, border: `6px solid ${themeColor}`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16,
          transition: 'box-shadow .25s, border-color .25s',
        }}>
          <div style={{ position: 'relative', marginTop: -8, transform: 'rotate(-4deg)' }}>
            <PhotoSticker src={photo} size={160} status={stickerStatus} />
            {isDecided && (
              <div style={{
                position: 'absolute', top: -12, right: -14, background: themeColor,
                border: `3px solid ${themeColorDk}`, borderRadius: '50%', width: 60, height: 60,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30,
                transform: 'rotate(12deg)', boxShadow: '0 4px 0 rgba(44,37,70,.15)',
              }}>{outcome === 'owner' ? '🎉' : '⭐'}</div>
            )}
          </div>

          <h1 style={{
            margin: 0, fontFamily: '"Fredoka", system-ui, sans-serif', fontWeight: 700,
            fontSize: 52, lineHeight: 1.0, color: themeColorDk, letterSpacing: '-0.01em',
          }}>{headline}</h1>

          <p style={{ margin: 0, fontSize: 22, color: COLORS.ink, fontWeight: 500, maxWidth: 580, lineHeight: 1.3 }}>{subline}</p>

          {!isDecided && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, width: '100%', marginTop: 6 }}>
              <OutcomeChoice kind="green" icon="🦴" title="Returned to owner"
                hint="They had a tag — you got them home!" suggested={suggested === 'owner'} onClick={() => onDecide('owner')} />
              <OutcomeChoice kind="yellow" icon="⭐" title="Took to the vet"
                hint="No tag — the vet will help find their family" suggested={suggested === 'vet'} onClick={() => onDecide('vet')} />
            </div>
          )}

          {isDecided && (
            <>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px 10px 12px', borderRadius: 999,
                background: COLORS.bg, border: `3px solid ${COLORS.bgDeep}`, fontSize: 18, fontWeight: 700, color: COLORS.ink,
              }}>
                <span style={{ fontSize: 26 }}>📖</span>
                <span>
                  Added to <strong style={{ color: COLORS.purple }}>My Spots</strong>
                  {' · '}
                  <strong style={{ color: themeColorDk }}>{outcome === 'owner' ? '🎉 Reunited' : '⭐ At the vet'}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', gap: 14, marginTop: 4 }}>
                <ChunkyButton kind="white" icon="📖" onClick={onSeeMySpots}>See My Spots</ChunkyButton>
                <ChunkyButton kind="green" icon="🏡" big onClick={onDone}>Done</ChunkyButton>
              </div>
            </>
          )}

          {!isDecided && (
            <div style={{ fontSize: 14, color: COLORS.inkSoft, fontWeight: 600, marginTop: 2 }}>
              📖 Either way, we'll save this in <strong>My Spots</strong>.
            </div>
          )}
        </div>
      </div>
    </ScreenFrame>
  );
}

function OutcomeChoice({ kind, icon, title, hint, suggested, onClick }) {
  const c = kind === 'green'
    ? { bg: COLORS.green, dk: COLORS.greenDk, fg: '#fff', hintFg: 'rgba(255,255,255,.85)' }
    : { bg: COLORS.yellow, dk: COLORS.yellowDk, fg: '#3a2a06', hintFg: 'rgba(58,42,6,.7)' };
  return (
    <button onClick={onClick} style={{
      appearance: 'none', border: suggested ? '4px solid #fff' : 'none', cursor: 'pointer', fontFamily: 'inherit',
      background: c.bg, color: c.fg, padding: suggested ? '14px 18px' : '18px 22px', borderRadius: 22,
      boxShadow: `0 8px 0 ${c.dk}, 0 12px 20px rgba(44,37,70,.15)${suggested ? `, 0 0 0 4px ${c.dk}` : ''}`,
      display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left', width: '100%', position: 'relative',
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 18, background: 'rgba(255,255,255,.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, flex: '0 0 auto',
      }}>{icon}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <span style={{ fontWeight: 700, fontSize: 22, lineHeight: 1.15 }}>{title}</span>
        <span style={{ fontWeight: 600, fontSize: 14, color: c.hintFg, lineHeight: 1.25 }}>{hint}</span>
      </div>
    </button>
  );
}
