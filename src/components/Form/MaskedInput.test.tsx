import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import MaskedInput from './MaskedInput';
import { maskCases, type MaskCase } from './MaskedInput.scenarios';

configure({ title: 'src/components/Form/MaskedInput' });

const cases = Object.entries<MaskCase>(maskCases).map(([name, fixture]) => ({ name, ...fixture }));

test.for(cases)('$name', async ({ name, props, expected }) => {
  const onValueChange = vi.fn();
  const submit = vi.fn();
  const field = <MaskedInput {...props} onValueChange={onValueChange} />;
  const screen = await renderScenario(name.startsWith('Form') ? (
    <form onSubmit={event => {
      event.preventDefault();
      submit(new FormData(event.currentTarget).get('code'));
    }}>
      {field}
      <button type="submit">Submit</button>
      <button type="reset">Reset</button>
    </form>
  ) : <div css={{ padding: 16, background: props.inverted ? '#1e293b' : undefined }}>{field}</div>, 'centered');
  const input = screen.getByRole('textbox', { name: props.label, exact: true });
  const element = input.element() as HTMLInputElement;
  await expect.element(input).toHaveValue(expected);
  if (props.required) await expect.element(input).toBeRequired();
  if (props.disabled) await expect.element(input).toBeDisabled();
  if (props.readOnly) await expect.element(input).toHaveAttribute('readonly');
  if (props.placeholder) await expect.element(input).toHaveAttribute('placeholder', props.placeholder);
  if (props.error || props.description) await expect.element(input).toHaveAccessibleDescription(props.error ?? props.description);
  await takeSnapshot(`MaskedInput - ${name}`);
  if (props.disabled || props.readOnly) return;

  switch (name) {
    case 'FormattedPaste':
    case 'LiteralPrefixPaste': {
      const phone = name === 'FormattedPaste';
      const text = phone ? '(415) 555-0123' : 'ID QA-12';
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/plain', text);
      element.focus();
      element.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
      await expect.element(input).toHaveValue(text);
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith(phone ? '4155550123' : 'QA12', text);
      break;
    }
    case 'RejectLetters':
      await input.fill('a');
      await expect.element(input).toHaveValue('');
      expect(onValueChange).not.toHaveBeenCalled();
      break;
    case 'DeleteSeparatorBackward':
    case 'DeleteSeparatorForward': {
      const backward = name === 'DeleteSeparatorBackward';
      element.focus();
      element.setSelectionRange(backward ? 3 : 2, backward ? 3 : 2);
      await userEvent.keyboard(backward ? '{Backspace}' : '{Delete}');
      await expect.element(input).toHaveValue(backward ? '13-4' : '12-4');
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith(backward ? '134' : '124', backward ? '13-4' : '12-4');
      break;
    }
    case 'ReplaceMiddle':
      element.focus();
      element.setSelectionRange(1, 2);
      await userEvent.keyboard('9');
      await expect.element(input).toHaveValue('19-34');
      expect(onValueChange).toHaveBeenCalledExactlyOnceWith('1934', '19-34');
      break;
    case 'FormRequired':
      await screen.getByRole('button', { name: 'Submit' }).click();
      expect(submit).not.toHaveBeenCalled();
      await input.fill('12');
      await screen.getByRole('button', { name: 'Submit' }).click();
      await expect.element(screen.getByText('Complete the field in the expected format.')).toBeVisible();
      expect(submit).not.toHaveBeenCalled();
      await input.fill('1234');
      await screen.getByRole('button', { name: 'Submit' }).click();
      expect(submit).toHaveBeenCalledExactlyOnceWith('1234');
      break;
    case 'FormSubmission':
      await screen.getByRole('button', { name: 'Submit' }).click();
      expect(submit).toHaveBeenCalledExactlyOnceWith('5678');
      break;
    case 'FormReset':
      await input.fill('5678');
      await screen.getByRole('button', { name: 'Reset' }).click();
      await expect.element(input).toHaveValue(expected);
      break;
    default:
      if (expected) {
        await input.fill('');
        expect(onValueChange).toHaveBeenCalledExactlyOnceWith('', '');
        await expect.element(input).toHaveValue(props.value ? expected : '');
      } else {
        const character = props.mask.includes('A') ? 'B' : '7';
        await input.fill(character);
        expect(onValueChange).toHaveBeenCalledWith(character, expect.stringContaining(character));
      }
  }
});
