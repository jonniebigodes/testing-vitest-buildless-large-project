import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import CheckboxGroup, { type CheckboxGroupProps } from './CheckboxGroup';
import { checkboxCases } from './CheckboxGroup.scenarios';

configure({ title: 'src/components/CheckboxGroup/CheckboxGroup' });

const cases = Object.entries<CheckboxGroupProps>(checkboxCases).map(([name, props]) => ({ name, props }));

test.for(cases)('$name', async ({ name, props }) => {
  const onValueChange = vi.fn();
  const submit = vi.fn();
  const group = <CheckboxGroup {...props} onValueChange={onValueChange} />;
  const screen = await renderScenario(name.startsWith('Form') ? (
    <form onSubmit={event => {
      event.preventDefault();
      submit(new FormData(event.currentTarget).getAll(props.name ?? ''));
    }}>
      {group}
      <button type="submit">Submit</button>
      <button type="reset">Reset</button>
    </form>
  ) : <div css={{ padding: 16, background: props.inverted ? '#1e293b' : undefined }}>{group}</div>, 'centered');
  const fieldset = screen.getByRole('group', { name: props.label, exact: true });
  const checkbox = (label: string) => fieldset.getByRole('checkbox', { name: label, exact: true });
  const initial = new Set(props.value ?? props.defaultValue);
  const enabled = props.options.filter(option => !option.disabled);
  const selectedCount = enabled.filter(option => initial.has(option.value)).length;
  const all = enabled.length > 0 && selectedCount === enabled.length;
  const parent = checkbox(props.selectAllLabel ?? 'Select all');

  await expect.element(fieldset).toBeVisible();
  for (const option of props.options) {
    const box = checkbox(String(option.label));
    expect(box.element()).toHaveProperty('checked', initial.has(option.value));
    if (props.disabled || option.disabled) await expect.element(box).toBeDisabled();
  }
  if (props.selectAllLabel) {
    expect(parent.element()).toHaveProperty('checked', all);
    expect(parent.element()).toHaveProperty('indeterminate', selectedCount > 0 && !all);
    if (props.disabled || !enabled.length) await expect.element(parent).toBeDisabled();
  } else await expect.element(parent).not.toBeInTheDocument();
  if (props.error) await expect.element(fieldset).toHaveAccessibleDescription(props.error);
  await takeSnapshot(`CheckboxGroup - ${name}`);

  if (props.disabled || !enabled.length) return;
  if (name === 'FormRequired') {
    await screen.getByRole('button', { name: 'Submit' }).click();
    expect(submit).not.toHaveBeenCalled();
    await expect.element(fieldset.getByText('Select at least one option.')).toBeVisible();
  }
  const next = new Set(initial);
  if (props.selectAllLabel) {
    parent.element().focus();
    await userEvent.keyboard('[Space]');
    for (const { value } of enabled) {
      if (all) next.delete(value);
      else next.add(value);
    }
  } else {
    const option = enabled[0];
    await fieldset.getByText(String(option.label), { exact: true }).click();
    if (next.has(option.value)) next.delete(option.value);
    else next.add(option.value);
  }
  const expected = props.options.filter(option => next.has(option.value)).map(option => option.value);
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(expected);
  for (const option of enabled) {
    await expect.element(checkbox(String(option.label))).toHaveProperty('checked', (props.value ? initial : next).has(option.value));
  }
  if (name === 'FormSubmission' || name === 'FormRequired') {
    await screen.getByRole('button', { name: 'Submit' }).click();
    expect(submit).toHaveBeenCalledExactlyOnceWith(expected);
  }
  if (name === 'FormReset') {
    await screen.getByRole('button', { name: 'Reset' }).click();
    for (const option of enabled) {
      await expect.element(checkbox(String(option.label))).toHaveProperty('checked', initial.has(option.value));
    }
  }
});
