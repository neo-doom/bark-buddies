import { useState } from 'react';
import ScreenFrame from '../components/ScreenFrame.jsx';
import { ChunkyButton, Chip } from '../components/ui.jsx';
import { PhotoSticker, DogSticker } from '../components/Stickers.jsx';
import { COLORS } from '../theme';
import { formatDate, statusMeta } from '../model';

export default function MySpotsScreen({ sightings, settings, onHome, onReport, onOpenDetail }) {
  const [filter, setFilter] = useState('all');
  const filtered = sightings.filter((s) => filter === 'all' || s.status === filter);
  const reunited = sightings.filter((s) => s.status === 'reunited').length;
  const vet = sightings.filter((s) => s.status === 'vet').length;

  // At least 15 slots (5×3), growing in full rows of 5 if the book fills up.
  const slotCount = Math.max(15, Math.ceil(filtered.length / 5) * 5);
  const slots = Array.from({ length: slotCount }, (_, i) => filtered[i] || null);

  const total = sightings.length;
  const countLabel = total <= 15 ? `${total} of 15` : `${total} saved`;

  return (
    <ScreenFrame>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #efe3ff 0%, ${COLORS.bg} 100%)` }} />

      {/* Spine */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: 0, width: 24,
        background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.purpleDk})`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around', padding: '40px 0',
      }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS.bg, boxShadow: 'inset 0 2px 2px rgba(0,0,0,.3)' }} />
        ))}
      </div>

      {/* Top bar */}
      <div style={{
        position: 'absolute', top: 22, left: 56, right: 24,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 44 }}>📖</span>
          <h1 style={{ margin: 0, fontFamily: '"Fredoka", system-ui, sans-serif', fontWeight: 700, fontSize: 44, color: COLORS.purple, letterSpacing: '-0.02em' }}>My Spots</h1>
        </div>
        <Chip bg={COLORS.green} fg="#fff" border={`3px solid ${COLORS.greenDk}`}>
          <span style={{ fontSize: 26 }}>🐾</span><span style={{ fontSize: 22 }}>{countLabel}</span>
        </Chip>
      </div>

      {/* Tabs */}
      <div style={{ position: 'absolute', top: 86, left: 56, right: 24, display: 'flex', gap: 10, alignItems: 'flex-end' }}>
        <SpotTab active={filter === 'all'} label={`All (${total})`} onClick={() => setFilter('all')} />
        <SpotTab active={filter === 'reunited'} label={`🎉 Reunited (${reunited})`} color={COLORS.green} onClick={() => setFilter('reunited')} />
        <SpotTab active={filter === 'vet'} label={`⭐ At the vet (${vet})`} color={COLORS.yellowDk} onClick={() => setFilter('vet')} />
      </div>

      {/* Grid */}
      <div style={{
        position: 'absolute', top: 156, bottom: 100, left: 56, right: 30,
        background: '#fff', borderRadius: 24, border: `3px solid ${COLORS.bgDeep}`,
        boxShadow: 'inset 0 4px 0 rgba(0,0,0,.04), 0 6px 0 rgba(44,37,70,.06)', padding: 22,
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gridAutoRows: 162, gap: 16, overflowY: 'auto',
      }}>
        {slots.map((s, i) => (
          <SpotCell key={s ? s.id : `empty-${i}`} spot={s} index={i} tilt={settings.stickerTilt}
            onClick={s ? () => onOpenDetail(s.id) : undefined} />
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{ position: 'absolute', bottom: 24, left: 56, right: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <ChunkyButton kind="white" icon="←" onClick={onHome}>Home</ChunkyButton>
        <div style={{ fontSize: 17, color: COLORS.inkSoft, fontWeight: 600 }}>
          {total === 0 ? 'Your book is empty — go spot your first dog! 🐾' : 'Tap a sticker to see your report · Empty slots fill as you spot more!'}
        </div>
        <ChunkyButton kind="green" icon="📸" onClick={onReport}>New sighting</ChunkyButton>
      </div>
    </ScreenFrame>
  );
}

function SpotTab({ active, label, color, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
      fontWeight: 700, fontSize: 18, padding: '12px 20px',
      borderTopLeftRadius: 14, borderTopRightRadius: 14, borderBottomLeftRadius: 4, borderBottomRightRadius: 4,
      background: active ? '#fff' : 'rgba(255,255,255,.5)', color: active ? (color || COLORS.purple) : COLORS.inkSoft,
      boxShadow: active ? `0 -4px 0 ${color || COLORS.purple} inset` : 'none',
    }}>{label}</button>
  );
}

function SpotCell({ spot, index, tilt, onClick }) {
  if (!spot) {
    return (
      <div style={{
        borderRadius: 16, background: COLORS.bg, border: `3px dashed ${COLORS.grey}`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 10, gap: 4,
      }}>
        <DogSticker locked size={56} />
        <div style={{ fontSize: 11, color: COLORS.greyDk, fontWeight: 700 }}>empty slot</div>
      </div>
    );
  }
  const meta = statusMeta(spot.status);
  const reunited = spot.status === 'reunited';
  return (
    <button onClick={onClick} style={{
      appearance: 'none', cursor: 'pointer', fontFamily: 'inherit',
      borderRadius: 16, background: `linear-gradient(180deg, #fff, ${COLORS.bg})`, border: `3px solid ${COLORS.bgDeep}`,
      boxShadow: '0 4px 0 rgba(44,37,70,.08)', padding: 10,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, position: 'relative',
      transform: tilt ? (index % 2 ? 'rotate(-1.5deg)' : 'rotate(1.5deg)') : 'none',
    }}>
      <PhotoSticker src={spot.photoUri} size={68} status={spot.status} />
      <div style={{ fontFamily: '"Fredoka", system-ui, sans-serif', fontWeight: 700, fontSize: 17, color: COLORS.ink, lineHeight: 1 }}>{spot.name}</div>
      <div style={{ fontSize: 11, color: COLORS.inkSoft, fontWeight: 600 }}>{formatDate(spot.spottedAt)}</div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 999,
        background: reunited ? COLORS.green + '22' : COLORS.yellow + '44',
        color: reunited ? COLORS.greenDk : COLORS.yellowDk, fontSize: 11, fontWeight: 800, letterSpacing: '0.04em',
      }}>{meta.stampLabel}</div>
    </button>
  );
}
