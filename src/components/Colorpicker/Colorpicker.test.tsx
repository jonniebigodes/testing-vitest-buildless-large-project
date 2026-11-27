import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import ColorpickerExample from './ColorpickerExample';
import { scenarios } from './scenarios';

configure({ title: 'src/components/Colorpicker/Colorpicker' });

const cases = Object.entries(scenarios).map(([name, fixture]) => ({
  name,
  ...fixture,
}));

describe('Colorpicker', () => {
  test.for(cases)('$name', async ({ name, props, initial }) => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <ColorpickerExample {...props} onValueChange={onValueChange} />,
      'centered',
    );
    const input = screen.getByLabelText(props.label, { exact: true });
    const readout = screen.getByText(initial, { exact: true });

    await expect.element(input).toBeVisible();
    await expect.element(input).toHaveAttribute('type', 'color');
    await expect.element(input).toHaveValue(initial);
    if (props.showValue === false)
      await expect.element(readout).not.toBeInTheDocument();
    else await expect.element(readout).toBeVisible();
    if (props.id) await expect.element(input).toHaveAttribute('id', props.id);
    if (props.name)
      await expect.element(input).toHaveAttribute('name', props.name);
    if (props.error)
      await expect.element(input).toHaveAttribute('aria-invalid', 'true');
    if (props.error || props.description) {
      await expect
        .element(input)
        .toHaveAccessibleDescription(
          [props.description, props.error].filter(Boolean).join(' '),
        );
    }

    const swatches = screen.getByRole('group', {
      name: `${props.label} presets`,
      exact: true,
    });
    for (const preset of props.presets ?? []) {
      const button = swatches.getByRole('button', {
        name: preset.label,
        exact: true,
      });
      await expect
        .element(button)
        .toHaveAttribute('aria-pressed', String(initial === preset.value));
      if (props.disabled) await expect.element(button).toBeDisabled();
    }

    await takeSnapshot(`Colorpicker - ${name}`);

    if (props.disabled) {
      await expect.element(input).toBeDisabled();
      expect(onValueChange).not.toHaveBeenCalled();
      if (props.name) {
        await screen.getByRole('button', { name: 'Submit' }).click();
        await expect
          .element(screen.getByText('Submitted: (none)'))
          .toBeVisible();
      }
      return;
    }

    const preset = props.presets?.find((item) => item.value !== initial);
    const chosenColor = preset?.value ?? '#b52560';
    if (preset) {
      const button = swatches.getByRole('button', {
        name: preset.label,
        exact: true,
      });
      if (name === 'KeyboardPreset') {
        button.element().focus();
        await userEvent.keyboard('[Space]');
      } else {
        await button.click();
      }
      await expect
        .element(button)
        .toHaveAttribute('aria-pressed', String(props.value === undefined));
    } else {
      await input.fill(chosenColor);
    }
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(chosenColor);
    const selected = props.value === undefined ? chosenColor : initial;
    await expect.element(input).toHaveValue(selected);
    if (props.showValue !== false) {
      await expect
        .element(screen.getByText(selected, { exact: true }))
        .toBeVisible();
    }
    if (props.name) {
      await screen.getByRole('button', { name: 'Submit' }).click();
      await expect
        .element(screen.getByText(`Submitted: ${selected}`))
        .toBeVisible();
    }
    if (name === 'FormReset') {
      await screen.getByRole('button', { name: 'Reset' }).click();
      await expect.element(input).toHaveValue(initial);
      await expect.element(readout).toBeVisible();
    }
  });
});
