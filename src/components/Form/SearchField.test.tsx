import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import SearchField, { type SearchFieldProps } from './SearchField';
import { searchCases } from './SearchField.scenarios';

configure({ title: 'src/components/Form/SearchField' });

const cases = Object.entries<SearchFieldProps>(searchCases).map(([name, props]) => ({ name, props }));

test.for(cases)('$name', async ({ name, props }) => {
  const onValueChange = vi.fn();
  const onSearch = vi.fn();
  const onClear = vi.fn();
  const submit = vi.fn();
  const native = name.startsWith('Native');
  const field = <SearchField {...props} onValueChange={onValueChange} onSearch={native ? undefined : onSearch} onClear={onClear} />;
  const screen = await renderScenario(native ? (
    <form onSubmit={event => {
      event.preventDefault();
      submit(new FormData(event.currentTarget).get(props.name ?? ''));
    }}>
      {field}
      <button type="reset">Reset</button>
    </form>
  ) : <div css={{ padding: 16, background: props.inverted ? '#1e293b' : undefined }}>{field}</div>, 'centered');
  const input = screen.getByRole('searchbox', { name: props.label, exact: true });
  const clear = screen.getByRole('button', { name: props.clearLabel ?? 'Clear search', exact: true });
  const initial = props.value ?? props.defaultValue ?? '';
  await expect.element(input).toHaveValue(initial);
  if (props.placeholder) await expect.element(input).toHaveAttribute('placeholder', props.placeholder);
  if (props.disabled) await expect.element(input).toBeDisabled();
  if (props.readOnly) await expect.element(input).toHaveAttribute('readonly');
  if (props.required) await expect.element(input).toBeRequired();
  if (props.error || props.description) await expect.element(input).toHaveAccessibleDescription(props.error ?? props.description);
  if (initial && !props.disabled && !props.readOnly) await expect.element(clear).toBeVisible();
  else await expect.element(clear).not.toBeInTheDocument();
  await takeSnapshot(`SearchField - ${name}`);
  if (props.disabled) return;

  switch (name) {
    case 'RequiredEmpty':
      await screen.getByRole('button', { name: 'Search', exact: true }).click();
      expect(onSearch).not.toHaveBeenCalled();
      break;
    case 'NativeSubmit':
      await screen.getByRole('button', { name: props.submitLabel, exact: true }).click();
      expect(submit).toHaveBeenCalledExactlyOnceWith(initial);
      break;
    case 'NativeReset':
      await input.fill('changed');
      await screen.getByRole('button', { name: 'Reset' }).click();
      await expect.element(input).toHaveValue(initial);
      break;
    case 'KeyboardClear':
      input.element().focus();
      await userEvent.keyboard('{Escape}');
      await expect.element(input).toHaveValue('');
      expect(onClear).toHaveBeenCalledTimes(1);
      await expect.element(input).toHaveFocus();
      break;
    default:
      if (initial) {
        if (props.submitLabel) await screen.getByRole('button', { name: props.submitLabel, exact: true }).click();
        else {
          input.element().focus();
          await userEvent.keyboard('{Enter}');
        }
        expect(onSearch).toHaveBeenCalledExactlyOnceWith(initial);
        if (!props.readOnly) {
          await clear.click();
          expect(onValueChange).toHaveBeenCalledExactlyOnceWith('');
          expect(onClear).toHaveBeenCalledTimes(1);
          await expect.element(input).toHaveValue(props.value ?? '');
          await expect.element(input).toHaveFocus();
        }
      } else {
        await input.fill('new query');
        expect(onValueChange).toHaveBeenCalledExactlyOnceWith('new query');
        await expect.element(input).toHaveValue('new query');
      }
  }
});
