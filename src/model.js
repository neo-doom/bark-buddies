// Sighting model + helpers.
//
// A "draft" is the in-progress sighting while the user moves through
// Camera -> Report -> Outcome. It only becomes a saved Sighting once the
// user picks an outcome, so half-finished reports never show up in the book.

export const AGE_OPTS = [
  { v: 'Puppy', e: '🐶' },
  { v: 'Young', e: '🐕' },
  { v: 'Adult', e: '🐕' },
  { v: 'Senior', e: '🐕' },
];

export const COLOR_OPTS = ['Golden', 'Brown', 'Black', 'White', 'Spotted'];
export const BREED_OPTS = ['Lab', 'Golden Retriever', 'Poodle', 'Mixed', 'Not sure'];

const uuid = () =>
  (crypto.randomUUID
    ? crypto.randomUUID()
    : 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2));

// Keep pins on "land" — the right ~30% of the map is Lake Michigan.
export function randomPin() {
  return {
    x: 10 + Math.random() * 53, // 10%..63%
    y: 18 + Math.random() * 62, // 18%..80%
  };
}

export function makeDraft() {
  return {
    id: uuid(),
    photo: '',
    name: '',
    age: '',
    color: '',
    hasOwner: '', // 'yes' | 'no' | ''
    breed: '',
    where: 'Nearby',
    spottedAt: new Date().toISOString(),
    pin: randomPin(),
  };
}

export function draftComplete(d) {
  return !!(d && d.name.trim() && d.age && d.color && d.hasOwner && d.breed);
}

// outcome: 'owner' | 'vet'  ->  status: 'reunited' | 'vet'
export function finalizeSighting(draft, outcome) {
  const status = outcome === 'owner' ? 'reunited' : 'vet';
  return {
    id: draft.id,
    photoUri: draft.photo,
    name: draft.name.trim(),
    age: draft.age,
    color: draft.color,
    hasOwner: draft.hasOwner === 'yes',
    breed: draft.breed,
    where: draft.where,
    spottedAt: draft.spottedAt,
    status,
    decidedAt: new Date().toISOString(),
    pin: draft.pin || randomPin(),
  };
}

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

export function statusMeta(status) {
  return status === 'reunited'
    ? { label: 'Reunited', badge: '🎉', stampLabel: '🎉 REUNITED' }
    : { label: 'At the vet', badge: '⭐', stampLabel: '⭐ AT THE VET' };
}
