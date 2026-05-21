import { useEffect, useRef, useState } from 'react';
import Stage from './components/Stage.jsx';
import { applyTheme } from './theme';
import { loadState, saveState, DEFAULT_STATE } from './storage';
import { makeDraft, finalizeSighting } from './model';

import HomeScreen from './screens/HomeScreen.jsx';
import MapScreen from './screens/MapScreen.jsx';
import CameraScreen from './screens/CameraScreen.jsx';
import ReportScreen from './screens/ReportScreen.jsx';
import OutcomeScreen from './screens/OutcomeScreen.jsx';
import MySpotsScreen from './screens/MySpotsScreen.jsx';
import SettingsScreen from './screens/SettingsScreen.jsx';
import DetailSheet from './screens/DetailSheet.jsx';

export default function App() {
  const [state, setState] = useState(DEFAULT_STATE);
  const loadedRef = useRef(false);

  const [screen, setScreen] = useState('home');
  const [draft, setDraft] = useState(null);
  const [decided, setDecided] = useState(null); // the just-saved sighting (celebration)
  const [detailId, setDetailId] = useState(null);

  // Load once on start.
  useEffect(() => {
    loadState().then((s) => {
      setState(s);
      loadedRef.current = true;
    });
    // Ask the browser to keep our data — reduces the chance iOS evicts the
    // saved dogs/photos when the device is low on space. No-op if unsupported.
    navigator.storage?.persist?.().catch(() => {});
  }, []);

  // Persist on every change (after the initial load).
  useEffect(() => {
    if (loadedRef.current) saveState(state);
  }, [state]);

  // Theme is reapplied on every render so all components read current COLORS.
  applyTheme(state.settings.theme);

  const setSettings = (patch) =>
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));

  // ----- report flow -----
  const startReport = () => {
    setDraft(makeDraft());
    setDecided(null);
    setScreen('camera');
  };

  const onCapture = (photo) => {
    setDraft((d) => ({ ...(d || makeDraft()), photo }));
    setScreen('report');
  };

  const onDecide = (outcome) => {
    if (!draft) return;
    const sighting = finalizeSighting(draft, outcome);
    setState((s) => ({ ...s, sightings: [sighting, ...s.sightings] }));
    setDecided(sighting);
  };

  const finishReport = (dest = 'home') => {
    setDraft(null);
    setDecided(null);
    setScreen(dest);
  };

  const openDetail = (id) => setDetailId(id);
  const detailSighting = detailId ? state.sightings.find((s) => s.id === detailId) : null;

  let view;
  switch (screen) {
    case 'map':
      view = <MapScreen sightings={state.sightings} onHome={() => setScreen('home')}
        onReport={startReport} onOpenDetail={openDetail} />;
      break;
    case 'camera':
      view = <CameraScreen onCancel={() => finishReport('home')} onCapture={onCapture} />;
      break;
    case 'report':
      view = <ReportScreen draft={draft} setDraft={setDraft}
        onBack={() => setScreen('home')} onRetake={() => setScreen('camera')}
        onSubmit={() => setScreen('outcome')} />;
      break;
    case 'outcome':
      view = <OutcomeScreen draft={draft} decided={decided} onDecide={onDecide}
        onBack={() => setScreen('report')}
        onDone={() => finishReport('home')} onSeeMySpots={() => finishReport('myspots')} />;
      break;
    case 'myspots':
      view = <MySpotsScreen sightings={state.sightings} settings={state.settings}
        onHome={() => setScreen('home')} onReport={startReport} onOpenDetail={openDetail} />;
      break;
    case 'settings':
      view = <SettingsScreen settings={state.settings} setSettings={setSettings}
        onBack={() => setScreen('home')} />;
      break;
    case 'home':
    default:
      view = <HomeScreen sightings={state.sightings} onReport={startReport}
        onMap={() => setScreen('map')} onMySpots={() => setScreen('myspots')}
        onSettings={() => setScreen('settings')} onOpenDetail={openDetail} />;
  }

  return (
    <Stage>
      {view}
      {detailSighting && <DetailSheet sighting={detailSighting} onClose={() => setDetailId(null)} />}
    </Stage>
  );
}
