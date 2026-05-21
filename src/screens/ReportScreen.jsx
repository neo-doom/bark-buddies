import { useRef } from 'react';
import ScreenFrame from '../components/ScreenFrame.jsx';
import { ChunkyButton } from '../components/ui.jsx';
import { COLORS, dogPalette } from '../theme';
import { AGE_OPTS, COLOR_OPTS, BREED_OPTS, draftComplete } from '../model';
import { fileToDataUrl } from '../photo';

export default function ReportScreen({ draft, setDraft, onBack, onRetake, onSubmit }) {
  const galleryRef = useRef(null);
  if (!draft) return null;

  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const allAnswered = draftComplete(draft);

  const onPickFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const url = await fileToDataUrl(file);
      set({ photo: url });
    } catch {
      console.warn('Could not read that photo — keeping the current one.');
    }
  };

  return (
    <ScreenFrame>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 0%, #fff7d8 0%, ${COLORS.bg} 60%)` }} />
      <input ref={galleryRef} type="file" accept="image/*" onChange={onPickFile} style={{ display: 'none' }} />

      {/* Header */}
      <div style={{
        position: 'absolute', top: 20, left: 24, right: 24, zIndex: 3,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <button onClick={onBack} style={backBtn()}>
          <span style={{ fontSize: 24 }}>←</span><span>Back</span>
        </button>
        <h1 style={{
          margin: 0, fontFamily: '"Fredoka", system-ui, sans-serif',
          fontWeight: 700, fontSize: 34, color: COLORS.purple, letterSpacing: '-0.01em',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ fontSize: 34 }}>📸</span>Report a sighting
        </h1>
        <div style={{ width: 100 }} />
      </div>

      {/* Two columns */}
      <div style={{
        position: 'absolute', inset: '80px 32px 100px 32px',
        display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 24,
      }}>
        {/* Photo card */}
        <div style={{
          background: '#fff', borderRadius: 26, padding: 16,
          boxShadow: `0 8px 0 ${COLORS.purpleDk}33, 0 12px 26px rgba(44,37,70,.10)`,
          border: `4px solid ${COLORS.bgDeep}`, display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          <div style={{ flex: 1, borderRadius: 16, overflow: 'hidden', background: COLORS.bgDeep, position: 'relative' }}>
            {draft.photo
              ? <img src={draft.photo} alt="Your photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <div style={{
                  width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 64, color: COLORS.greyDk,
                }}>🐶</div>}
            <div style={{
              position: 'absolute', top: 12, left: 12, background: COLORS.yellow,
              border: `3px solid ${COLORS.yellowDk}`, padding: '5px 12px', borderRadius: 10,
              fontWeight: 800, fontSize: 13, color: '#3a2a06', letterSpacing: '0.06em',
              boxShadow: '0 3px 0 rgba(44,37,70,.10)',
            }}>YOUR PHOTO</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <ChunkyButton kind="white" icon="🔄" onClick={onRetake} style={{ flex: 1, justifyContent: 'center', fontSize: 16, padding: '10px 14px' }}>
              Re-take
            </ChunkyButton>
            <ChunkyButton kind="white" icon="🖼️" onClick={() => galleryRef.current?.click()} style={{ flex: 1, justifyContent: 'center', fontSize: 16, padding: '10px 14px' }}>
              Gallery
            </ChunkyButton>
          </div>
        </div>

        {/* Form rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          <FormRow num={1} title="Name">
            <TextField value={draft.name} placeholder="Read their tag or make one up!" onChange={(v) => set({ name: v })} />
          </FormRow>

          <FormRow num={2} title="Age">
            <div style={{ display: 'flex', gap: 6, flex: 1 }}>
              {AGE_OPTS.map((a) => (
                <AgeChip key={a.v} age={a} active={draft.age === a.v} onClick={() => set({ age: a.v })} />
              ))}
            </div>
          </FormRow>

          <FormRow num={3} title="Color">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, flex: 1 }}>
              {COLOR_OPTS.map((c) => (
                <ColorSwatch key={c} color={c} active={draft.color === c} onClick={() => set({ color: c })} />
              ))}
            </div>
          </FormRow>

          <FormRow num={4} title="Has an owner?" hint="Check for a tag or collar.">
            <div style={{ display: 'flex', gap: 8 }}>
              <OwnerChoice active={draft.hasOwner === 'yes'} icon="✅" label="Yes — has a tag"
                color={COLORS.green} colorDk={COLORS.greenDk} onClick={() => set({ hasOwner: 'yes' })} />
              <OwnerChoice active={draft.hasOwner === 'no'} icon="❓" label="No — no tag"
                color={COLORS.yellow} colorDk={COLORS.yellowDk} onClick={() => set({ hasOwner: 'no' })} />
            </div>
          </FormRow>

          <FormRow num={5} title="Breed">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, flex: 1 }}>
              {BREED_OPTS.map((b) => (
                <BreedChip key={b} label={b} active={draft.breed === b} onClick={() => set({ breed: b })} />
              ))}
            </div>
          </FormRow>
        </div>
      </div>

      {/* Submit bar */}
      <div style={{
        position: 'absolute', bottom: 22, left: 32, right: 32,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ fontSize: 15, color: COLORS.inkSoft, fontWeight: 600 }}>
          {allAnswered ? '✨ All set! Send your report.' : 'Fill in all five to send.'}
        </div>
        <ChunkyButton kind="green" icon="📨" big disabled={!allAnswered} onClick={allAnswered ? onSubmit : undefined}>
          Send report
        </ChunkyButton>
      </div>
    </ScreenFrame>
  );
}

function FormRow({ num, title, hint, children }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 18, padding: '10px 14px',
      boxShadow: '0 4px 0 rgba(44,37,70,.08), 0 6px 14px rgba(44,37,70,.08)',
      border: `3px solid ${COLORS.bgDeep}`,
      display: 'flex', alignItems: 'center', gap: 14, minHeight: 64,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '0 0 auto', width: 168 }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%', background: COLORS.purple, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 15,
          boxShadow: `0 3px 0 ${COLORS.purpleDk}`, flex: '0 0 auto',
        }}>{num}</div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontFamily: '"Fredoka", system-ui, sans-serif', fontSize: 19, fontWeight: 700, color: COLORS.ink }}>{title}</span>
          {hint && <span style={{ fontSize: 11, color: COLORS.inkSoft, fontWeight: 600 }}>{hint}</span>}
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center' }}>{children}</div>
    </div>
  );
}

function TextField({ value, placeholder, onChange }) {
  return (
    <div style={{
      flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 12,
      background: COLORS.bg, border: `3px solid ${value ? COLORS.purple : 'transparent'}`,
      boxShadow: value ? `0 3px 0 ${COLORS.purpleDk}33` : 'none',
    }}>
      <span style={{ fontSize: 18 }}>✏️</span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        maxLength={24}
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontFamily: 'inherit', fontWeight: 700, fontSize: 18,
          color: COLORS.ink, minWidth: 0,
        }}
      />
    </div>
  );
}

function ColorSwatch({ color, active, onClick }) {
  const p = dogPalette(color);
  return (
    <button onClick={onClick} style={{
      appearance: 'none', fontFamily: 'inherit', cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px 4px 4px', borderRadius: 999,
      background: active ? '#fff' : COLORS.bg, border: `3px solid ${active ? COLORS.purple : 'transparent'}`,
      boxShadow: active ? `0 3px 0 ${COLORS.purpleDk}33` : 'none',
      fontWeight: 700, fontSize: 14, color: COLORS.ink,
    }}>
      <div style={{
        width: 24, height: 24, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${p.hi}, ${p.bg} 65%)`, border: `2px solid ${p.ring}`,
      }} />
      <span>{color}</span>
    </button>
  );
}

function AgeChip({ age, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', fontFamily: 'inherit', cursor: 'pointer', flex: 1,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 6px', borderRadius: 12,
      background: active ? '#fff' : COLORS.bg, border: `3px solid ${active ? COLORS.purple : 'transparent'}`,
      boxShadow: active ? `0 3px 0 ${COLORS.purpleDk}33` : 'none',
    }}>
      <span style={{
        fontSize: age.v === 'Puppy' ? 18 : age.v === 'Young' ? 22 : age.v === 'Adult' ? 26 : 22,
        lineHeight: 1, filter: age.v === 'Senior' ? 'grayscale(0.3)' : 'none',
      }}>{age.e}</span>
      <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.ink }}>{age.v}</span>
    </button>
  );
}

function OwnerChoice({ active, icon, label, color, colorDk, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', cursor: 'pointer', fontFamily: 'inherit',
      display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999,
      background: active ? color : '#fff',
      color: active ? (color === COLORS.green ? '#fff' : '#3a2a06') : COLORS.ink,
      border: `3px solid ${active ? colorDk : COLORS.bgDeep}`,
      boxShadow: active ? `0 3px 0 ${colorDk}` : 'none', fontWeight: 700, fontSize: 14,
    }}>
      <span style={{ fontSize: 16 }}>{icon}</span><span>{label}</span>
    </button>
  );
}

function BreedChip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', cursor: 'pointer', fontFamily: 'inherit',
      display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 999,
      background: active ? COLORS.blue : '#fff', color: active ? '#fff' : COLORS.ink,
      border: `3px solid ${active ? COLORS.blueDk : COLORS.bgDeep}`,
      boxShadow: active ? `0 3px 0 ${COLORS.blueDk}` : 'none', fontWeight: 700, fontSize: 14,
    }}>
      <span style={{ fontSize: 14 }}>🐾</span><span>{label}</span>
    </button>
  );
}

function backBtn() {
  return {
    appearance: 'none', border: 'none', cursor: 'pointer',
    padding: '10px 18px 10px 14px', borderRadius: 16, background: '#fff', color: COLORS.ink,
    fontWeight: 700, fontSize: 18, fontFamily: 'inherit',
    display: 'inline-flex', alignItems: 'center', gap: 8,
    boxShadow: '0 4px 0 rgba(44,37,70,.10), 0 6px 14px rgba(44,37,70,.10)',
  };
}
