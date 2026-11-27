import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import { SelectExample } from './FormScenario';
import { selectScenarios } from './Select.scenarios';

configure({ title: 'src/components/Form/Select' });

const cases = Object.entries(selectScenarios).map(([name, scenario]) => ({
  name,
  ...scenario,
}));

describe('Select', () => {
  test.for(cases)('$name', async ({ name, props, mode }) => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <SelectExample {...props} mode={mode} onValueChange={onValueChange} />,
      'centered',
    );
    const select = screen.getByRole('combobox', {
      name: props.label,
      exact: true,
    });
    const options = props.options.flatMap((option) =>
      'options' in option
        ? option.options.map((item) => ({
            ...item,
            disabled: option.disabled || item.disabled,
          }))
        : [option],
    );
    const initial =
      props.value ??
      props.defaultValue ??
      (props.placeholder
        ? ''
        : (options.find((option) => !option.disabled)?.value ?? ''));
    const heights = { small: '32px', medium: '40px', large: '48px' };

    await expect.element(select).toBeVisible();
    await expect.element(select).toHaveValue(initial);
    await expect
      .element(select)
      .toHaveStyle({ minHeight: heights[props.size ?? 'medium'] });
    if (props.id) await expect.element(select).toHaveAttribute('id', props.id);
    if (props.name)
      await expect.element(select).toHaveAttribute('name', props.name);
    if (props.required) await expect.element(select).toBeRequired();
    if (props.error)
      await expect.element(select).toHaveAttribute('aria-invalid', 'true');
    if (props.description || props.error) {
      await expect
        .element(select)
        .toHaveAccessibleDescription(
          [props.description, props.error].filter(Boolean).join(' '),
        );
    }

    const renderedOptions = select.element().querySelectorAll('option');
    expect(renderedOptions).toHaveLength(
      options.length + Number(Boolean(props.placeholder)),
    );
    if (props.placeholder) {
      expect(renderedOptions[0]).toHaveTextContent(props.placeholder);
      expect(renderedOptions[0]).toBeDisabled();
    }
    for (const [index, option] of options.entries()) {
      const rendered =
        renderedOptions[index + Number(Boolean(props.placeholder))];
      expect(rendered).toHaveTextContent(option.label);
      expect(rendered).toHaveValue(option.value);
      expect(rendered.matches(':disabled')).toBe(
        Boolean(props.disabled || option.disabled),
      );
    }
    for (const group of props.options.filter((item) => 'options' in item)) {
      const optgroups = Array.from(
        select.element().querySelectorAll('optgroup'),
      );
      expect(
        optgroups.some(
          (item) =>
            item.label === group.label &&
            item.disabled === Boolean(group.disabled),
        ),
      ).toBe(true);
    }

    await takeSnapshot(`Select - ${name}`);

    const submit = screen.getByRole('button', { name: 'Submit' });
    if (props.disabled) {
      await expect.element(select).toBeDisabled();
      if (mode === 'form') {
        await submit.click();
        await expect
          .element(screen.getByText('Submitted: (none)'))
          .toBeVisible();
      }
      return;
    }

    const next = options.find(
      (option) => !option.disabled && option.value !== initial,
    );
    if (!next) return;

    if (name === 'FormRequiredValidation') {
      await submit.click();
      await expect
        .element(screen.getByText(/^Submitted:/))
        .not.toBeInTheDocument();
    }
    if (name === 'KeyboardNavigation' || name === 'KeyboardSkipsDisabled') {
      select.element().focus();
      await userEvent.keyboard(next.label[0].toLowerCase());
    } else {
      await select.selectOptions(next.value);
    }
    await expect.element(select).toHaveValue(next.value);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(next.value);
    if (mode === 'controlled')
      await expect
        .element(screen.getByText(`Selected: ${next.value}`))
        .toBeVisible();

    if (mode === 'form') {
      await submit.click();
      await expect
        .element(screen.getByText(`Submitted: ${next.value}`))
        .toBeVisible();
    }
    if (name === 'FormReset') {
      await screen.getByRole('button', { name: 'Reset' }).click();
      await expect.element(select).toHaveValue(initial);
    }
  });
});
