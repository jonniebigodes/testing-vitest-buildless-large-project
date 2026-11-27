import { useTheme } from '@emotion/react';
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export interface GuidedTourStep {
  id: string;
  title: string;
  description: ReactNode;
  /** ID of the element to highlight. Omit it for a centered step. */
  targetId?: string;
  placement?: 'top' | 'right' | 'bottom' | 'left';
}

export interface GuidedTourProps {
  steps: readonly GuidedTourStep[];
  triggerLabel?: string;
  open?: boolean;
  defaultOpen?: boolean;
  defaultStep?: number;
  onOpenChange?: (open: boolean) => void;
  onStepChange?: (index: number) => void;
  onFinish?: () => void;
  onSkip?: () => void;
}

interface Geometry {
  x: number;
  y: number;
  width: number;
  height: number;
  panelX: number;
  panelY: number;
}

const emptyGeometry: Geometry = { x: 0, y: 0, width: 0, height: 0, panelX: 0, panelY: 0 };

function placePanel(rect: DOMRect, panel: HTMLElement, placement: GuidedTourStep['placement']) {
  const gap = 16;
  const { innerWidth, innerHeight } = window;
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  const positions = {
    top: { x: rect.left + (rect.width - width) / 2, y: rect.top - height - gap },
    right: { x: rect.right + gap, y: rect.top + (rect.height - height) / 2 },
    bottom: { x: rect.left + (rect.width - width) / 2, y: rect.bottom + gap },
    left: { x: rect.left - width - gap, y: rect.top + (rect.height - height) / 2 },
  };
  const side = placement ?? 'bottom';
  const opposite = { top: 'bottom', right: 'left', bottom: 'top', left: 'right' } as const;
  const preferred = [side, opposite[side], 'bottom', 'top', 'right', 'left'] as const;
  const position = preferred.map(item => positions[item]).find(({ x, y }) =>
    x >= gap && x + width + gap <= innerWidth && y >= gap && y + height + gap <= innerHeight,
  ) ?? positions[side];
  return {
    panelX: Math.max(gap, Math.min(position.x, innerWidth - width - gap)),
    panelY: Math.max(gap, Math.min(position.y, innerHeight - height - gap)),
  };
}

export default function GuidedTour({
  steps, triggerLabel = 'Start tour', open, defaultOpen = false, defaultStep = 0,
  onOpenChange, onStepChange, onFinish, onSkip,
}: GuidedTourProps) {
  const t = useTheme();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [currentStep, setCurrentStep] = useState(defaultStep);
  const [geometry, setGeometry] = useState(emptyGeometry);
  const index = Math.max(0, Math.min(Math.floor(currentStep), steps.length - 1));
  const step = steps[index];
  const visible = Boolean(step && (open ?? internalOpen));

  useLayoutEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    if (visible && !modal.open) modal.showModal();
    if (!visible && modal.open) modal.close();
  }, [visible]);

  useLayoutEffect(() => {
    if (!visible || !step?.targetId || !panel.current) {
      setGeometry(emptyGeometry);
      return;
    }
    const card = panel.current;
    const targetId = step.targetId;
    let frame = 0;
    let observed: HTMLElement | null = null;
    const resize = new ResizeObserver(schedule);

    function measure() {
      const target = document.getElementById(targetId);
      if (target !== observed) {
        if (observed) resize.unobserve(observed);
        if (target) {
          resize.observe(target);
          const targetRect = target.getBoundingClientRect();
          if (targetRect.bottom < 0 || targetRect.top > window.innerHeight) {
            target.scrollIntoView({ block: 'center', behavior: 'instant' });
          }
        }
        observed = target;
      }
      const rect = target?.getBoundingClientRect();
      const next = rect?.width && rect.height
        ? {
            x: rect.left, y: rect.top, width: rect.width, height: rect.height,
            ...placePanel(rect, card, step?.placement),
          }
        : emptyGeometry;
      setGeometry(previous => Object.keys(next).every(key => next[key as keyof Geometry] === previous[key as keyof Geometry]) ? previous : next);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    const changes = new MutationObserver(schedule);
    changes.observe(document.body, { subtree: true, childList: true });
    resize.observe(card);
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, true);
    measure();
    return () => {
      changes.disconnect();
      resize.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule, true);
      cancelAnimationFrame(frame);
    };
  }, [step, visible]);

  function changeOpen(next: boolean) {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  function goTo(next: number) {
    setCurrentStep(next);
    onStepChange?.(next);
  }

  function finish() {
    changeOpen(false);
    onFinish?.();
  }

  function skip() {
    changeOpen(false);
    onSkip?.();
  }

  const positioned = geometry.width > 0;
  const buttonStyle = {
    font: 'inherit', cursor: 'pointer', minHeight: t.spacing[8],
    color: t.color.slate900, paddingInline: t.spacing[2],
    border: `1px solid ${t.color.slate400}`, borderRadius: t.spacing[1], backgroundColor: t.color.white,
    '&:disabled': { opacity: 0.55, cursor: 'not-allowed' },
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        disabled={!steps.length}
        onClick={() => { setCurrentStep(defaultStep); changeOpen(true); }}
        css={buttonStyle}
      >
        {triggerLabel}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onCancel={event => { event.preventDefault(); skip(); }}
        css={{
          position: 'fixed', inset: 0, width: '100%', height: '100%', maxWidth: 'none',
          maxHeight: 'none', margin: 0, padding: 0, border: 0, backgroundColor: 'transparent', overflow: 'hidden',
          '&::backdrop': { background: positioned ? 'transparent' : 'rgba(15, 23, 42, 0.55)' },
        }}
      >
        {step && <>
          {positioned && <div
            aria-hidden="true"
            data-tour-spotlight
            style={{ left: geometry.x - 4, top: geometry.y - 4, width: geometry.width + 8, height: geometry.height + 8 }}
            css={{ position: 'absolute', boxShadow: '0 0 0 200vmax rgba(15, 23, 42, 0.55)', borderRadius: t.spacing[2] }}
          />}
          <div
            ref={panel}
            style={positioned ? { left: geometry.panelX, top: geometry.panelY } : undefined}
            css={{
              position: 'absolute', left: '50%', top: '50%', transform: positioned ? 'none' : 'translate(-50%, -50%)',
              width: 'min(22rem, calc(100vw - 2rem))', maxHeight: 'calc(100dvh - 2rem)', overflow: 'auto',
              boxSizing: 'border-box', padding: t.spacing[4], borderRadius: t.spacing[2],
              backgroundColor: t.color.white, color: t.color.slate900, boxShadow: `0 2px 12px ${t.color.blackTr10}`,
              fontFamily: t.fontFamily.sans,
            }}
          >
            <div role="status">Step {index + 1} of {steps.length}</div>
            <h2 id={`${id}-title`} css={{ marginBlock: t.spacing[2] }}>{step.title}</h2>
            <div id={`${id}-description`}>{step.description}</div>
            <div css={{ display: 'flex', flexWrap: 'wrap', gap: t.spacing[2], marginBlockStart: t.spacing[4] }}>
              <button type="button" onClick={skip} css={buttonStyle}>Skip tour</button>
              {index > 0 && <button type="button" onClick={() => goTo(index - 1)} css={buttonStyle}>Back</button>}
              {index < steps.length - 1
                ? <button type="button" onClick={() => goTo(index + 1)} css={buttonStyle}>Next</button>
                : <button type="button" onClick={finish} css={buttonStyle}>Finish</button>}
            </div>
          </div>
        </>}
      </dialog>
    </>
  );
}
