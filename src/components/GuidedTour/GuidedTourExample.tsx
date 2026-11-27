import { useId, useMemo, useState } from 'react';
import GuidedTour from './GuidedTour';
import type { TourCase } from './GuidedTour.scenarios';

export default function GuidedTourExample({ delayedTarget, onStepChange, ...props }: TourCase) {
  const id = useId();
  const [current, setCurrent] = useState(props.defaultStep ?? 0);
  const steps = useMemo(() => props.steps.map(step => ({
    ...step,
    targetId: step.targetId ? `${id}-${step.targetId}` : undefined,
  })), [id, props.steps]);
  return (
    <div css={{ width: 'min(35rem, 85vw)', padding: 24, boxSizing: 'border-box' }}>
      <div css={{ display: 'flex', gap: 24, marginBlockEnd: 16, flexWrap: 'wrap' }}>
        <button type="button" id={`${id}-first-target`}>{props.steps[0]?.title ?? 'Overview'}</button>
        {(!delayedTarget || current > 0) && props.steps.length > 1 && (
          <button type="button" id={`${id}-second-target`}>{props.steps[1].title}</button>
        )}
      </div>
      <GuidedTour {...props} steps={steps} onStepChange={index => { setCurrent(index); onStepChange?.(index); }} />
    </div>
  );
}
