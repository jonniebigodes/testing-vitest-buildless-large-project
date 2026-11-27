import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import GuidedTourExample from './GuidedTourExample';
import { tourCases, type TourCase } from './GuidedTour.scenarios';

configure({ title: 'src/components/GuidedTour/GuidedTour' });

const cases = Object.entries<TourCase>(tourCases).map(([name, props]) => ({ name, props }));

test.for(cases)('$name', async ({ name, props }) => {
  const onOpenChange = vi.fn();
  const onStepChange = vi.fn();
  const onSkip = vi.fn();
  const onFinish = vi.fn();
  const screen = await renderScenario(<GuidedTourExample {...props} onOpenChange={onOpenChange} onStepChange={onStepChange} onSkip={onSkip} onFinish={onFinish} />, 'centered');
  const dialog = screen.getByRole('dialog');
  const trigger = screen.getByRole('button', { name: props.triggerLabel, exact: true });
  const start = props.defaultStep ?? 0;
  const initiallyOpen = Boolean(props.steps.length && (props.open ?? props.defaultOpen));
  const spotlight = () => screen.container.querySelector('[data-tour-spotlight]');

  if (initiallyOpen) {
    await expect.element(dialog).toHaveAccessibleName(props.steps[start].title);
    await expect.element(dialog.getByRole('status')).toHaveTextContent(`Step ${start + 1} of ${props.steps.length}`);
    const target = props.steps[start].targetId;
    if (target && target !== 'missing-target') expect(spotlight()).toBeInTheDocument();
    else expect(spotlight()).not.toBeInTheDocument();
  } else await expect.element(dialog).not.toBeInTheDocument();
  await takeSnapshot(`GuidedTour - ${name}`);

  if (!props.steps.length) {
    await expect.element(trigger).toBeDisabled();
    return;
  }
  if (!initiallyOpen) {
    await trigger.click();
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
    if (props.open === false) {
      await expect.element(dialog).not.toBeInTheDocument();
      return;
    }
    await expect.element(dialog).toHaveAccessibleName(props.steps[start].title);
  }

  if (name === 'EscapeFromTrigger' || name === 'SkipFromTrigger' || props.open === true) {
    if (name === 'EscapeFromTrigger') await userEvent.keyboard('{Escape}');
    else await dialog.getByRole('button', { name: 'Skip tour' }).click();
    expect(onSkip).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    if (props.open === true) await expect.element(dialog).toBeVisible();
    else {
      await expect.element(dialog).not.toBeInTheDocument();
      await expect.element(trigger).toHaveFocus();
    }
    return;
  }

  if (start > 0) {
    await dialog.getByRole('button', { name: 'Back' }).click();
    expect(onStepChange).toHaveBeenCalledExactlyOnceWith(start - 1);
    await expect.element(dialog).toHaveAccessibleName(props.steps[start - 1].title);
  } else {
    if (props.steps.length > 1) {
      await dialog.getByRole('button', { name: 'Next' }).click();
      expect(onStepChange).toHaveBeenCalledExactlyOnceWith(1);
      await expect.element(dialog).toHaveAccessibleName(props.steps[1].title);
      await vi.waitFor(() => expect(spotlight()).toBeInTheDocument());
      const target = screen.container.querySelector('[id$="-second-target"]');
      expect(spotlight()?.getBoundingClientRect().left).toBeCloseTo((target?.getBoundingClientRect().left ?? 0) - 4, 0);
    }
    await dialog.getByRole('button', { name: 'Finish' }).click();
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await expect.element(dialog).not.toBeInTheDocument();
  }
});
