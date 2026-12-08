import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Room, roomById } from './data';
import { TabKey } from './ui';

type ScreenName =
  | 'splash'
  | 'onboarding'
  | 'tabs'
  | 'search'
  | 'details'
  | 'start'
  | 'loading'
  | 'route'
  | 'noroute'
  | 'navigate'
  | 'transition'
  | 'last100'
  | 'arrival'
  | 'guide'
  | 'complete'
  | 'a11y';

type Route = { name: ScreenName; params?: Record<string, unknown> };

type HistoryEntry = { roomId: string; time: string; day: 'Hari ini' | 'Kemarin' };

type Prefs = { stepFree: boolean; bigText: boolean; highContrast: boolean; voice: boolean };

type Toast = { message: string } | null;

type Ctx = {
  route: Route;
  stack: Route[];
  navigate: (name: ScreenName, params?: Record<string, unknown>) => void;
  replace: (name: ScreenName, params?: Record<string, unknown>) => void;
  back: () => void;
  tab: TabKey;
  setTab: (tab: TabKey) => void;
  destination: Room;
  setDestination: (id: string) => void;
  startId: string;
  setStartId: (id: string) => void;
  prefs: Prefs;
  togglePref: (key: keyof Prefs) => void;
  saved: string[];
  toggleSaved: (id: string) => void;
  history: HistoryEntry[];
  tasks: Record<string, boolean[]>;
  toggleTask: (roomId: string, index: number) => void;
  guideProgress: (roomId: string) => { done: number; total: number };
  navStep: number;
  setNavStep: (n: number) => void;
  advanceNav: () => void;
  completeVisit: () => void;
  toast: Toast;
  showToast: (message: string) => void;
  arrivedAt: string;
  resetJourney: () => void;
};

const AppContext = createContext<Ctx | null>(null);

const INITIAL_HISTORY: HistoryEntry[] = [
  { roomId: 'admin', time: '14:20 · Lantai 1', day: 'Kemarin' },
  { roomId: 'lib', time: '10:05 · Lantai 1', day: 'Kemarin' },
];

function initialScreen(): { stack: Route[]; tab: TabKey } {
  if (typeof window !== 'undefined' && window.location) {
    const params = new URLSearchParams(window.location.search);
    const screen = params.get('screen');
    if (screen === 'map' || screen === 'peta') return { stack: [{ name: 'tabs' }], tab: 'peta' };
    if (screen === 'activity') return { stack: [{ name: 'tabs' }], tab: 'aktivitas' };
    if (screen === 'profile') return { stack: [{ name: 'tabs' }], tab: 'profil' };
    if (screen === 'explore') return { stack: [{ name: 'tabs' }], tab: 'jelajahi' };
    if (screen === 'home') return { stack: [{ name: 'tabs' }], tab: 'beranda' };
    if (screen === 'a11y') return { stack: [{ name: 'tabs' }, { name: 'a11y' }], tab: 'profil' };
  }
  return { stack: [{ name: 'splash' }], tab: 'beranda' };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const boot = useRef(initialScreen()).current;
  const [stack, setStack] = useState<Route[]>(boot.stack);
  const [tab, setTabState] = useState<TabKey>(boot.tab);
  const [destinationId, setDestinationId] = useState('r201');
  const [startId, setStartId] = useState('lobby');
  const [prefs, setPrefs] = useState<Prefs>({ stepFree: false, bigText: false, highContrast: false, voice: false });
  const [saved, setSaved] = useState<string[]>(['r201']);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [tasks, setTasks] = useState<Record<string, boolean[]>>({});
  const [navStep, setNavStep] = useState(0);
  const [toast, setToast] = useState<Toast>(null);
  const [arrivedAt, setArrivedAt] = useState('09:44');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const destination = roomById(destinationId) ?? roomById('r201')!;

  const navigate = useCallback((name: ScreenName, params?: Record<string, unknown>) => {
    setStack((prev) => [...prev, { name, params }]);
  }, []);

  const replace = useCallback((name: ScreenName, params?: Record<string, unknown>) => {
    setStack((prev) => [...prev.slice(0, -1), { name, params }]);
  }, []);

  const back = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const setTab = useCallback((next: TabKey) => {
    setTabState(next);
    setStack([{ name: 'tabs' }]);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast({ message });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const setDestination = useCallback((id: string) => setDestinationId(id), []);

  const togglePref = useCallback((key: keyof Prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const toggleSaved = useCallback(
    (id: string) => {
      setSaved((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? 'Lokasi dihapus dari simpanan' : 'Lokasi disimpan');
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [showToast],
  );

  const toggleTask = useCallback(
    (roomId: string, index: number) => {
      setTasks((prev) => {
        const room = roomById(roomId);
        const size = room?.guide?.length ?? 0;
        const current = prev[roomId] ?? new Array(size).fill(false);
        const next = [...current];
        next[index] = !next[index];
        return { ...prev, [roomId]: next };
      });
    },
    [],
  );

  const guideProgress = useCallback(
    (roomId: string) => {
      const room = roomById(roomId);
      const total = room?.guide?.length ?? 0;
      const state = tasks[roomId] ?? new Array(total).fill(false);
      return { done: state.filter(Boolean).length, total };
    },
    [tasks],
  );

  const advanceNav = useCallback(() => {
    setNavStep((prev) => Math.min(prev + 1, 3));
  }, []);

  const completeVisit = useCallback(() => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setArrivedAt(time);
    setHistory((prev) => [
      { roomId: destinationId, time: `${time} · Lantai ${destination.floor}`, day: 'Hari ini' },
      ...prev.filter((entry) => !(entry.roomId === destinationId && entry.day === 'Hari ini')),
    ]);
    setStack([{ name: 'tabs' }]);
    setTabState('beranda');
  }, [destination.floor, destinationId]);

  const resetJourney = useCallback(() => {
    setNavStep(0);
    setStack([{ name: 'tabs' }]);
    setTabState('beranda');
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      route: stack[stack.length - 1],
      stack,
      navigate,
      replace,
      back,
      tab,
      setTab,
      destination,
      setDestination,
      startId,
      setStartId,
      prefs,
      togglePref,
      saved,
      toggleSaved,
      history,
      tasks,
      toggleTask,
      guideProgress,
      navStep,
      setNavStep,
      advanceNav,
      completeVisit,
      toast,
      showToast,
      arrivedAt,
      resetJourney,
    }),
    [
      stack,
      navigate,
      replace,
      back,
      tab,
      setTab,
      destination,
      setDestination,
      startId,
      prefs,
      togglePref,
      saved,
      toggleSaved,
      history,
      tasks,
      toggleTask,
      guideProgress,
      navStep,
      advanceNav,
      completeVisit,
      toast,
      showToast,
      arrivedAt,
      resetJourney,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
