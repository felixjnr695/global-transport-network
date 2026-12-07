import { useEffect, useState } from 'preact/hooks';
import { MOTION_PAUSED_STORAGE_KEY, MOTION_STORAGE_KEY } from '../content/site';

type MotionMode = 'full' | 'reduced';

type MotionState = {
  mode: MotionMode;
  paused: boolean;
};

const EVENT_NAME = 'gtn:motionchange';

function readState(): MotionState {
  if (typeof window === 'undefined') {
    return { mode: 'full', paused: false };
  }

  try {
    const storedMode = window.localStorage.getItem(MOTION_STORAGE_KEY);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mode: MotionMode =
      storedMode === 'reduced' || storedMode === 'full'
        ? storedMode
        : prefersReduced
          ? 'reduced'
          : 'full';

    return {
      mode,
      paused: window.localStorage.getItem(MOTION_PAUSED_STORAGE_KEY) === 'true',
    };
  } catch {
    return { mode: 'full', paused: false };
  }
}

function applyState(state: MotionState): void {
  if (typeof document === 'undefined') return;

  document.documentElement.dataset.motion = state.paused
    ? 'paused'
    : state.mode === 'reduced'
      ? 'reduced'
      : 'full';
  window.dispatchEvent(new CustomEvent<MotionState>(EVENT_NAME, { detail: state }));
}

function persistState(state: MotionState): void {
  try {
    window.localStorage.setItem(MOTION_STORAGE_KEY, state.mode);
    window.localStorage.setItem(MOTION_PAUSED_STORAGE_KEY, String(state.paused));
  } catch {
    return;
  }
}

interface Props {
  stacked?: boolean;
}

export default function MotionControls({ stacked = false }: Props) {
  const [state, setState] = useState<MotionState>({ mode: 'full', paused: false });

  useEffect(() => {
    const initial = readState();
    setState(initial);
    applyState(initial);

    const onMotionChange = (event: Event) => {
      const detail = (event as CustomEvent<MotionState>).detail;
      if (detail) setState(detail);
    };

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onPreferenceChange = (event: MediaQueryListEvent) => {
      let hasStoredPreference = false;
      try {
        hasStoredPreference = Boolean(window.localStorage.getItem(MOTION_STORAGE_KEY));
      } catch {
        hasStoredPreference = false;
      }
      if (hasStoredPreference) return;

      const next: MotionState = { ...readState(), mode: event.matches ? 'reduced' : 'full' };
      setState(next);
      applyState(next);
    };

    window.addEventListener(EVENT_NAME, onMotionChange);
    media.addEventListener?.('change', onPreferenceChange);

    return () => {
      window.removeEventListener(EVENT_NAME, onMotionChange);
      media.removeEventListener?.('change', onPreferenceChange);
    };
  }, []);

  function update(next: MotionState): void {
    setState(next);
    persistState(next);
    applyState(next);
  }

  return (
    <div
      class={`motion-controls${stacked ? ' motion-controls--stacked' : ''}`}
      role="group"
      aria-label="Motion preferences"
    >
      <span class="motion-controls__label" aria-hidden="true">
        Motion
      </span>
      <button
        type="button"
        aria-label={state.mode === 'reduced' ? 'Restore motion' : 'Reduce motion'}
        title="Reduce non-essential motion"
        aria-pressed={state.mode === 'reduced'}
        onClick={() => update({ ...state, mode: state.mode === 'reduced' ? 'full' : 'reduced' })}
      >
        {state.mode === 'reduced' ? 'Restore' : 'Reduce'}
      </button>
      <button
        type="button"
        aria-label={state.paused ? 'Resume motion' : 'Pause motion'}
        title="Pause non-essential motion"
        aria-pressed={state.paused}
        onClick={() => update({ ...state, paused: !state.paused })}
      >
        {state.paused ? 'Resume' : 'Pause'}
      </button>
    </div>
  );
}
