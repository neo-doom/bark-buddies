import { ChunkyButton } from '../components/ui.jsx';
import { PhotoSticker } from '../components/Stickers.jsx';
import { COLORS } from '../theme';
import { formatDate, statusMeta } from '../model';

export default function DetailSheet({ sighting, onClose }) {
  const meta = statusMeta(sighting.status);
  const reunited = sighting.status === 'reunited';
  const ring = reunited ? COLORS.green : COLORS.yellow;
  const ringDk = reunited ? COLORS.greenDk : COLORS.yellowDk;

  const facts = [
    { icon: '🎂', label: 'Age', value: sighting.age },
    { icon: '🎨', label: 'Color', value: sighting.color },
    { icon: '🐾', label: 'Breed', value: sighting.breed },
    { icon: sighting.hasOwner ? '✅' : '❓', label: 'Tag', value: sighting.hasOwner ? 'Had a tag' : 'No tag' },
    { icon: '📍', label: 'Spotted at', value: sighting.where },
    { icon: '📅', label: 'Date', value: formatDate(sighting.spottedAt) },
  ];

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 100, background: 'rgba(29,24,40,.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: 720, maxWidth: '96%', background: '#fff', borderRadius: 32, padding: '28px 32px 24px',
        border: `6px solid ${ring}`, boxShadow: `0 12px 0 ${ringDk}, 0 18px 40px rgba(44,37,70,.25)`,
        position: 'relative',
      }}>
        <button onClick={onClose} aria-label="Close" style={{
          position: 'absolute', top: 16, right: 16, width: 48, height: 48, borderRadius: 14, border: 'none', cursor: 'pointer',
          background: COLORS.bg, color: COLORS.inkSoft, fontSize: 24, boxShadow: '0 3px 0 rgba(44,37,70,.12)',
        }}>✕</button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginBottom: 22 }}>
          <div style={{ position: 'relative', flex: '0 0 auto' }}>
            <PhotoSticker src={sighting.photoUri} size={130} status={sighting.status} />
            <div style={{
              position: 'absolute', top: -8, right: -10, width: 46, height: 46, borderRadius: '50%',
              background: ring, border: `3px solid ${ringDk}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, transform: 'rotate(10deg)', boxShadow: '0 3px 0 rgba(44,37,70,.15)',
            }}>{meta.badge}</div>
          </div>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ margin: '0 0 6px', fontFamily: '"Fredoka", system-ui, sans-serif', fontWeight: 700, fontSize: 42, color: COLORS.ink, lineHeight: 1 }}>
              {sighting.name}
            </h2>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999,
              background: reunited ? COLORS.green + '22' : COLORS.yellow + '44', color: ringDk, fontWeight: 800, fontSize: 16,
            }}>{meta.stampLabel}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
          {facts.map((f) => (
            <div key={f.label} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 16,
              background: COLORS.bg, border: `3px solid ${COLORS.bgDeep}`,
            }}>
              <span style={{ fontSize: 26 }}>{f.icon}</span>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                <span style={{ fontSize: 13, color: COLORS.inkSoft, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{f.label}</span>
                <span style={{ fontSize: 20, color: COLORS.ink, fontWeight: 700 }}>{f.value}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <ChunkyButton kind="green" icon="👍" big onClick={onClose}>Close</ChunkyButton>
        </div>
      </div>
    </div>
  );
}
