import type { MotionState, SceneController } from './scene-01';
import { MOTION_PAUSED_STORAGE_KEY, MOTION_STORAGE_KEY } from '../../content/site';

const EVENT_NAME = 'gtn:motionchange';

function readState(): MotionState {
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let mode: MotionState['mode'] = prefersReduced ? 'reduced' : 'full';
  let paused = false;

  try {
    const stored = window.localStorage.getItem(MOTION_STORAGE_KEY);
    if (stored === 'reduced' || stored === 'full') mode = stored;
    paused = window.localStorage.getItem(MOTION_PAUSED_STORAGE_KEY) === 'true';
  } catch {
    // Storage can be unavailable; fall back to the media preference.
  }

  return { mode, paused };
}

function init(): void {
  const stage = document.querySelector<HTMLElement>('[data-cine-stage]');
  if (!stage) return;

  let controller: SceneController | null = null;
  let cancelled = false;

  function onMotionChange(event: Event): void {
    const detail = (event as CustomEvent<Partial<MotionState>>).detail;
    const next: MotionState =
      detail && (detail.mode === 'full' || detail.mode === 'reduced')
        ? { mode: detail.mode, paused: Boolean(detail.paused) }
        : readState();
    controller?.apply(next);
  }

  window.addEventListener(EVENT_NAME, onMotionChange);

  import('./scene-01')
    .then(({ createScene01 }) => {
      if (cancelled) return;
      controller = createScene01(stage, readState());
    })
    .catch(() => {
      document.documentElement.classList.remove('cine-ready');
    });

  document.addEventListener(
    'astro:before-swap',
    () => {
      cancelled = true;
      window.removeEventListener(EVENT_NAME, onMotionChange);
      controller?.destroy();
      controller = null;
      document.documentElement.classList.remove('cine-ready', 'cine-static');
    },
    { once: true },
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
