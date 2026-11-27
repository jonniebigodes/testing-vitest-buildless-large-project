import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import { RadioExample } from './FormScenario';
import { radioScenarios } from './Radio.scenarios';

configure({ title: 'src/components/Form/Radio' });

const cases = Object.entries(radioScenarios).map(([name, scenario]) => ({
  name,
  ...scenario,
}));

describe('Radio', () => {
  test.for(cases)('$name', async ({ name, props, mode }) => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <RadioExample {...props} mode={mode} onValueChange={onValueChange} />,
      'centered',
    );
    const group = screen.getByRole('group', { name: props.label, exact: true });
    const options = group.getByRole('radio');
    const initial = props.value ?? props.defaultValue;
    const inputs = group
      .element()
      .querySelectorAll<HTMLInputElement>('input[type="radio"]');

    await expect.element(group).toBeVisible();
    expect(inputs).toHaveLength(props.options.length);
    expect([...inputs].find((input) => input.checked)?.value).toBe(
      initial || undefined,
    );
    if (props.description)
      await expect
        .element(group)
        .toHaveAccessibleDescription(
          [props.description, props.error].filter(Boolean).join(' '),
        );
    if (props.error)
      await expect.element(group).toHaveAttribute('aria-invalid', 'true');

    for (const [index, option] of props.options.entries()) {
      const locator = options.nth(index);
      await expect.element(locator).toHaveAttribute('value', option.value);
      if (typeof option.label === 'string')
        await expect.element(locator).toHaveAccessibleName(option.label);
      if (typeof option.description === 'string')
        await expect
          .element(locator)
          .toHaveAccessibleDescription(option.description);
      if (props.disabled || option.disabled)
        await expect.element(locator).toBeDisabled();
      if (props.required) await expect.element(locator).toBeRequired();
      if (props.name)
        await expect.element(locator).toHaveAttribute('name', props.name);
    }
    if (inputs.length > 0) {
      expect(inputs[0].parentElement?.parentElement).toHaveStyle({
        flexDirection: props.orientation === 'horizontal' ? 'row' : 'column',
      });
    }

    await takeSnapshot(`Radio - ${name}`);

    const submit = screen.getByRole('button', { name: 'Submit' });
    if (props.disabled) {
      inputs[0]?.click();
      expect(onValueChange).not.toHaveBeenCalled();
      if (mode === 'form') {
        await submit.click();
        await expect
          .element(screen.getByText('Submitted: (none)'))
          .toBeVisible();
      }
      return;
    }

    const next = props.options.findIndex(
      (option) => !option.disabled && option.value !== initial,
    );
    if (next < 0) return;

    if (name === 'FormRequiredValidation') {
      await submit.click();
      await expect
        .element(screen.getByText(/^Submitted:/))
        .not.toBeInTheDocument();
    }

    if (name === 'KeyboardNavigation' || name === 'KeyboardSkipsDisabled') {
      group.getByRole('radio', { checked: true }).element().focus();
      await userEvent.keyboard('{ArrowRight}');
      await expect.element(options.nth(next)).toHaveFocus();
    } else {
      await options.nth(next).click();
    }
    const selected = props.options[next].value;
    await expect.element(options.nth(next)).toBeChecked();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(selected);
    if (mode === 'controlled')
      await expect
        .element(screen.getByText(`Selected: ${selected}`))
        .toBeVisible();

    if (mode === 'form') {
      await submit.click();
      await expect
        .element(screen.getByText(`Submitted: ${selected}`))
        .toBeVisible();
    }
    if (name === 'FormReset') {
      await screen.getByRole('button', { name: 'Reset' }).click();
      await expect
        .element(group.getByRole('radio', { checked: true }))
        .toHaveAttribute('value', initial);
    }
  });
});
