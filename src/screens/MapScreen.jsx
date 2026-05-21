import { useState } from 'react';
import ScreenFrame from '../components/ScreenFrame.jsx';
import { ChunkyButton, Chip } from '../components/ui.jsx';
import { COLORS, dogPalette } from '../theme';
import { formatDate } from '../model';

export default function MapScreen({ sightings, onHome, onReport, onOpenDetail }) {
  const [filter, setFilter] = useState('all');
  const total = sightings.length;
  const visible = sightings.filter((s) => filter === 'all' || s.status === filter);

  return (
    <ScreenFrame>
      <div style={{ position: 'absolute', inset: 0, background: COLORS.bg }} />

      {/* Top bar */}
      <div style={{
        position: 'absolute', top: 24, left: 24, right: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 3,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Chip bg="#fff" fg={COLORS.purple}>
            <span style={{ fontSize: 26 }}>📍</span><span style={{ fontSize: 26 }}>Milwaukee</span>
          </Chip>
          <Chip bg={COLORS.purple} fg="#fff" border={`3px solid ${COLORS.purpleDk}`}>
            <span style={{ fontSize: 22 }}>🐾</span>
            <span style={{ fontSize: 22 }}>{visible.length} of {total} sightings</span>
          </Chip>
        </div>
        <div style={{
          display: 'inline-flex', background: '#fff', borderRadius: 999, padding: 4,
          boxShadow: '0 4px 0 rgba(44,37,70,.10)', border: `3px solid ${COLORS.bgDeep}`,
        }}>
          <FilterTab active={filter === 'all'} label="All" onClick={() => setFilter('all')} />
          <FilterTab active={filter === 'reunited'} label="🎉 Reunited" color={COLORS.green} onClick={() => setFilter('reunited')} />
          <FilterTab active={filter === 'vet'} label="⭐ At the vet" color={COLORS.yellowDk} onClick={() => setFilter('vet')} />
        </div>
      </div>

      {/* Map container */}
      <div style={{
        position: 'absolute', top: 110, bottom: 100, left: 40, right: 40,
        borderRadius: 28, background: '#e8f3d8',
        border: `4px solid ${COLORS.greenDk}33`, overflow: 'hidden',
        boxShadow: 'inset 0 4px 0 rgba(255,255,255,.6), 0 6px 0 rgba(44,37,70,.08)',
      }}>
        {/* Lake Michigan */}
        <div style={{
          position: 'absolute', top: 0, bottom: 0, right: 0, width: '30%',
          background: `linear-gradient(180deg, #a8d4f0 0%, ${COLORS.blue} 100%)`,
        }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{
              position: 'absolute', left: '10%', right: '10%', top: `${15 + i * 18}%`,
              height: 6, borderRadius: 6, background: 'rgba(255,255,255,.5)',
            }} />
          ))}
          <div style={{
            position: 'absolute', right: 18, top: 18, fontSize: 14, color: '#fff',
            fontWeight: 700, letterSpacing: '0.1em', opacity: .8,
            transform: 'rotate(90deg)', transformOrigin: 'right top',
          }}>LAKE MICHIGAN</div>
        </div>
        <div style={{
          position: 'absolute', top: 0, bottom: 0, right: '30%', width: 30,
          background: 'linear-gradient(90deg, transparent, #f4e5c1)',
        }} />

        {/* Roads */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} viewBox="0 0 1000 600" preserveAspectRatio="none">
          <g stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.85">
            <path d="M 0 180 Q 250 200 500 180 T 700 200" />
            <path d="M 0 420 Q 200 380 450 410 T 720 420" />
            <path d="M 180 0 Q 200 200 220 380 T 240 600" />
            <path d="M 480 0 Q 460 250 500 420 T 520 600" />
          </g>
          <g stroke={COLORS.grey} strokeWidth="2" strokeDasharray="6 8" fill="none" opacity="0.9">
            <path d="M 0 180 Q 250 200 500 180 T 700 200" />
            <path d="M 0 420 Q 200 380 450 410 T 720 420" />
            <path d="M 180 0 Q 200 200 220 380 T 240 600" />
            <path d="M 480 0 Q 460 250 500 420 T 520 600" />
          </g>
        </svg>

        {/* Park */}
        <div style={{
          position: 'absolute', left: '8%', top: '48%', width: 240, height: 180,
          borderRadius: '48% 52% 60% 40% / 56% 44% 56% 44%',
          background: 'radial-gradient(circle at 40% 40%, #b8e386, #88c863)',
          boxShadow: 'inset 0 -8px 0 rgba(0,0,0,.06)',
        }}>
          <span style={{ position: 'absolute', top: '10%', left: '20%', fontSize: 36 }}>🌳</span>
          <span style={{ position: 'absolute', top: '50%', left: '55%', fontSize: 30 }}>🌲</span>
          <span style={{ position: 'absolute', top: '25%', left: '70%', fontSize: 28 }}>🌳</span>
        </div>

        <Building x="38%" y="28%" w={70} h={90} color={COLORS.pink} />
        <Building x="46%" y="22%" w={50} h={110} color="#ffd098" />
        <Building x="54%" y="30%" w={80} h={80} color="#d8c8f0" tall />
        <Building x="42%" y="60%" w={60} h={70} color="#fff5b8" />
        <Building x="52%" y="56%" w={70} h={90} color="#c8e6c0" />
        <House x="70%" y="68%" color={COLORS.purple} />
        <House x="76%" y="74%" color={COLORS.green} />
        <House x="72%" y="80%" color={COLORS.yellow} />

        {/* Compass */}
        <div style={{
          position: 'absolute', left: 16, top: 16, width: 64, height: 64, borderRadius: '50%',
          background: '#fff', boxShadow: '0 4px 0 rgba(44,37,70,.1)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          fontWeight: 800, color: COLORS.purple,
        }}>
          <span style={{ fontSize: 12, marginTop: -4 }}>N</span>
          <span style={{ fontSize: 22, lineHeight: 1 }}>🧭</span>
        </div>

        {/* Pins */}
        {visible.map((s) => <SpotPin key={s.id} spot={s} onClick={() => onOpenDetail(s.id)} />)}

        {/* Empty state */}
        {total === 0 && (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 8, textAlign: 'center',
            color: COLORS.greyDk, pointerEvents: 'none',
          }}>
            <div style={{ fontSize: 64 }}>🗺️</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkSoft }}>No pins on the map yet</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>Report a sighting and it'll show up right here!</div>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div style={{
        position: 'absolute', bottom: 24, left: 24, right: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <ChunkyButton kind="white" icon="←" onClick={onHome}>Home</ChunkyButton>
        <ChunkyButton kind="green" icon="📸" onClick={onReport}>Report a sighting</ChunkyButton>
      </div>
    </ScreenFrame>
  );
}

function FilterTab({ active, label, color, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
      fontWeight: 700, fontSize: 18, padding: '10px 18px', borderRadius: 999,
      background: active ? (color || COLORS.purple) : 'transparent',
      color: active ? '#fff' : COLORS.inkSoft, transition: 'background .12s',
    }}>{label}</button>
  );
}

function Building({ x, y, w, h, color, tall }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      background: color, borderRadius: '8px 8px 4px 4px',
      boxShadow: 'inset -6px 0 0 rgba(0,0,0,.08), 0 6px 0 rgba(44,37,70,.10)',
    }}>
      <div style={{
        position: 'absolute', inset: '14% 12% 18% 12%',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4,
      }}>
        {Array.from({ length: tall ? 8 : 6 }).map((_, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,.7)', borderRadius: 2 }} />
        ))}
      </div>
    </div>
  );
}

function House({ x, y, color }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 60, height: 50 }}>
      <div style={{
        position: 'absolute', top: 10, left: 0, right: 0, bottom: 0,
        background: '#fff5e8', borderRadius: 4, boxShadow: '0 4px 0 rgba(44,37,70,.12)',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: -6, right: -6, height: 26,
        background: color, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
      }} />
    </div>
  );
}

function SpotPin({ spot, onClick }) {
  const isReunited = spot.status === 'reunited';
  const ring = isReunited ? COLORS.green : COLORS.yellow;
  const ringDk = isReunited ? COLORS.greenDk : COLORS.yellowDk;
  const pin = spot.pin || { x: 40, y: 40 };
  return (
    <button onClick={onClick} style={{
      appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
      position: 'absolute', left: `${pin.x}%`, top: `${pin.y}%`,
      transform: 'translate(-50%, -100%)', padding: 0,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
    }}>
      <div style={{
        background: '#fff', padding: '4px 12px', borderRadius: 999,
        fontSize: 15, fontWeight: 700, color: COLORS.ink, whiteSpace: 'nowrap',
        boxShadow: '0 3px 0 rgba(44,37,70,.12)', marginBottom: -4,
      }}>{spot.name} · {formatDate(spot.spottedAt)}</div>
      <div style={{ width: 70, height: 84, position: 'relative' }}>
        <div style={{
          position: 'absolute', bottom: 0, left: '50%', width: 16, height: 22,
          background: ringDk, clipPath: 'polygon(50% 100%, 0 0, 100% 0)', transform: 'translateX(-50%)',
        }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 66, borderRadius: '50%',
          background: '#fff', overflow: 'hidden', border: `4px solid ${ring}`,
          boxShadow: `0 4px 0 ${ringDk}, 0 6px 14px rgba(44,37,70,.20)`,
        }}>
          {spot.photoUri
            ? <img src={spot.photoUri} alt={spot.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <div style={{
                width: '100%', height: '100%',
                background: `radial-gradient(circle at 35% 30%, ${dogPalette(spot.color).hi}, ${dogPalette(spot.color).bg} 65%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30,
              }}>🐶</div>}
        </div>
        <div style={{
          position: 'absolute', top: -6, right: -8, width: 28, height: 28, borderRadius: '50%',
          background: isReunited ? COLORS.green : COLORS.yellow,
          border: `3px solid ${isReunited ? COLORS.greenDk : COLORS.yellowDk}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, fontWeight: 900, color: '#3a2a06',
        }}>{isReunited ? '🎉' : '⭐'}</div>
      </div>
    </button>
  );
}
