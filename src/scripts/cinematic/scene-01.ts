import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type MotionMode = 'full' | 'reduced';

export type MotionState = {
  mode: MotionMode;
  paused: boolean;
};

export type SceneController = {
  apply: (state: MotionState) => void;
  destroy: () => void;
};

type Conditions = Record<string, boolean> | undefined;

const PIN_DESKTOP = 1.32;
const PIN_TABLET = 0.95;
const PIN_MOBILE = 0.6;
const PIN_SHORT = 0.34;

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function find<T extends Element>(root: ParentNode, selector: string): T | null {
  return root.querySelector<T>(selector);
}

export function createScene01(stage: HTMLElement, initial: MotionState): SceneController {
  let state = initial;
  let mm: ReturnType<typeof gsap.matchMedia> | null = null;
  let tl: gsap.core.Timeline | null = null;
  let ready = false;
  let frozen = false;
  let frozenProgress = 0;
  let freezeTicker: (() => void) | null = null;
  let visibilityObserver: IntersectionObserver | null = null;

  const scene = find<HTMLElement>(stage, '[data-cine-scene]');
  const sea = find<HTMLElement>(stage, '[data-cine-layer="sea"]');
  const berth = find<HTMLElement>(stage, '[data-cine-layer="berth"]');
  const cranes = find<HTMLElement>(stage, '[data-cine-layer="cranes"]');
  const ship = find<HTMLElement>(stage, '[data-cine-layer="ship"]');
  const haze = find<HTMLElement>(stage, '[data-cine-layer="haze"]');
  const focus = find<HTMLElement>(stage, '.cine-hero__focus');
  const subject = find<HTMLElement>(stage, '[data-cine-layer="container"]');
  const copy = find<HTMLElement>(stage, '[data-cine-copy]');
  const portalFill = find<HTMLElement>(stage, '.cine-hero__portal-fill');
  const portalRing = find<SVGElement>(stage, '.cine-hero__portal-ring');
  const sealGlows = gsap.utils.toArray<SVGElement>('.cine-hero__seal-glow', stage);

  function positionPortal(): void {
    const glow = sealGlows.find((node) => node.getBoundingClientRect().width > 0);
    if (!glow) return;

    const stageRect = stage.getBoundingClientRect();
    const glowRect = glow.getBoundingClientRect();
    if (!stageRect.width || !glowRect.width) return;

    stage.style.setProperty(
      '--portal-x',
      `${glowRect.left - stageRect.left + glowRect.width / 2}px`,
    );
    stage.style.setProperty(
      '--portal-y',
      `${glowRect.top - stageRect.top + glowRect.height / 2}px`,
    );
  }

  function pinFactor(conditions: Conditions): number {
    if (!conditions) return PIN_DESKTOP;
    if (conditions.isShort) return PIN_SHORT;
    if (conditions.isDesktop) return PIN_DESKTOP;
    if (conditions.isTablet) return PIN_TABLET;
    if (conditions.isMobile) return PIN_MOBILE;
    return PIN_DESKTOP;
  }

  function buildTimeline(factor: number): gsap.core.Timeline {
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * factor)}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: positionPortal,
      },
    });

    timeline
      .fromTo(sea, { yPercent: 2, scale: 1.08 }, { yPercent: -4, scale: 1, duration: 1 }, 0)
      .fromTo(berth, { yPercent: 3 }, { yPercent: -6, duration: 1 }, 0)
      .fromTo(
        cranes,
        { xPercent: 0.6, yPercent: 2 },
        { xPercent: -1.6, yPercent: 0, duration: 1 },
        0,
      )
      .fromTo(
        ship,
        { xPercent: 0.8, yPercent: 1.4 },
        { xPercent: -3.4, yPercent: -1, duration: 1 },
        0,
      )
      .fromTo(haze, { opacity: 0.5 }, { opacity: 0.82, duration: 1 }, 0)
      .fromTo(
        subject,
        { yPercent: 0, scale: 0.975 },
        { yPercent: -1.5, scale: 1.035, duration: 0.66, ease: 'power1.out' },
        0,
      )
      .fromTo(copy, { yPercent: 0 }, { yPercent: -4, duration: 0.7, ease: 'power1.out' }, 0)
      .fromTo(
        sealGlows,
        { opacity: 0.35 },
        { opacity: 0.95, duration: 0.42, ease: 'sine.inOut' },
        0.34,
      )
      .fromTo(focus, { opacity: 0 }, { opacity: 0.55, duration: 0.28 }, 0.72)
      .fromTo(
        portalFill,
        { opacity: 0, scale: 0.55 },
        { opacity: 0.2, scale: 1, duration: 0.28, ease: 'power1.out' },
        0.72,
      )
      .fromTo(
        portalRing,
        { opacity: 0, scale: 0.42, rotate: -10 },
        { opacity: 0.9, scale: 1, rotate: 0, duration: 0.3, ease: 'power2.out' },
        0.72,
      )
      .to(subject, { scale: 1.06, duration: 0.3, ease: 'power1.inOut' }, 0.72);

    // ScrollTrigger drives this timeline through a scrub tween. Keep the
    // timeline itself paused so it can never free-run away from the scroll
    // position; the scrub tween writes totalProgress directly.
    timeline.pause();

    return timeline;
  }

  function stopFreezeTicker(): void {
    if (!freezeTicker) return;
    gsap.ticker.remove(freezeTicker);
    freezeTicker = null;
  }

  function startFreezeTicker(): void {
    if (freezeTicker || !tl) return;
    frozenProgress = tl.totalProgress();

    freezeTicker = () => {
      if (tl && Math.abs(tl.totalProgress() - frozenProgress) > 0.0001) {
        tl.totalProgress(frozenProgress);
      }
    };
    gsap.ticker.add(freezeTicker);
  }

  function applyPaused(paused: boolean): void {
    if (!tl) {
      stage.dataset.cinePaused = String(paused);
      frozen = paused;
      return;
    }

    if (paused === frozen) {
      stage.dataset.cinePaused = String(paused);
      return;
    }

    frozen = paused;
    stage.dataset.cinePaused = String(paused);

    if (paused) {
      startFreezeTicker();
    } else {
      stopFreezeTicker();
      const trigger = tl.scrollTrigger;
      if (trigger) tl.totalProgress(trigger.progress);
      ScrollTrigger.update();
    }
  }

  function teardown(): void {
    stopFreezeTicker();
    visibilityObserver?.disconnect();
    visibilityObserver = null;
    tl = null;
    mm?.revert();
    mm = null;
    ready = false;
    frozen = false;
    stage.style.removeProperty('--portal-x');
    stage.style.removeProperty('--portal-y');
    document.documentElement.classList.remove('cine-ready', 'cine-static', 'cine-active');
    delete stage.dataset.cinePaused;
  }

  function build(): void {
    if (ready) return;
    ready = true;

    if (state.mode === 'reduced') {
      document.documentElement.classList.add('cine-static');
      document.documentElement.classList.remove('cine-ready');
      return;
    }

    document.documentElement.classList.add('cine-ready');
    document.documentElement.classList.remove('cine-static');

    if (typeof IntersectionObserver !== 'undefined') {
      visibilityObserver = new IntersectionObserver((entries) => {
        document.documentElement.classList.toggle(
          'cine-active',
          entries[0]?.isIntersecting ?? false,
        );
      });
      visibilityObserver.observe(stage);
    }

    mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 64rem)',
        isTablet: '(min-width: 40rem) and (max-width: 63.999rem)',
        isMobile: '(max-width: 39.999rem)',
        isShort: '(min-width: 40rem) and (max-height: 32rem)',
      },
      (context) => {
        const factor = pinFactor(context.conditions as Conditions);
        tl = buildTimeline(factor);
        positionPortal();
        window.requestAnimationFrame(positionPortal);

        return () => {
          tl = null;
        };
      },
    );

    applyPaused(state.paused);
  }

  function apply(next: MotionState): void {
    const modeChanged = next.mode !== state.mode;
    state = next;

    if (modeChanged) {
      teardown();
      build();
      return;
    }

    applyPaused(next.paused);
  }

  if (scene) {
    gsap.set(scene, { opacity: 1 });
  }

  build();

  const onLoad = () => positionPortal();
  window.addEventListener('load', onLoad);
  document.fonts?.ready.then(positionPortal).catch(() => undefined);

  return {
    apply,
    destroy() {
      window.removeEventListener('load', onLoad);
      teardown();
    },
  };
}
