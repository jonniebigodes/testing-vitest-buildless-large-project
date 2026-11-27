import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { userEvent, type Locator } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import { PinInputExample } from './FormScenario';
import { pinInputScenarios } from './PinInput.scenarios';

configure({ title: 'src/components/Form/PinInput' });

const cases = Object.entries(pinInputScenarios).map(([name, scenario]) => ({
  name,
  ...scenario,
}));

function paste(slot: Locator, text: string) {
  const clipboardData = new DataTransfer();
  clipboardData.setData('text/plain', text);
  slot.element().dispatchEvent(
    new ClipboardEvent('paste', {
      bubbles: true,
      cancelable: true,
      clipboardData,
    }),
  );
}

describe('PinInput', () => {
  test.for(cases)('$name', async ({ name, props, mode }) => {
    const onValueChange = vi.fn();
    const onComplete = vi.fn();
    const screen = await renderScenario(
      <PinInputExample
        {...props}
        mode={mode}
        onValueChange={onValueChange}
        onComplete={onComplete}
      />,
      'centered',
    );
    const group = screen.getByRole('group', { name: props.label, exact: true });
    const size = props.length ?? 6;
    const initial = props.value ?? props.defaultValue ?? [];
    const slot = (position: number) =>
      group.getByLabelText(`Character ${position} of ${size}`, { exact: true });
    const values = () =>
      [
        ...group
          .element()
          .querySelectorAll<HTMLInputElement>('input:not([type="hidden"])'),
      ].map((input) => input.value);

    await expect.element(group).toBeVisible();
    expect(values()).toEqual(
      Array.from({ length: size }, (_, index) => initial[index] ?? ''),
    );
    for (let index = 1; index <= size; index += 1) {
      const input = slot(index);
      await expect
        .element(input)
        .toHaveAttribute('type', props.mask ? 'password' : 'text');
      await expect
        .element(input)
        .toHaveAttribute(
          'inputmode',
          props.type === 'alphanumeric' ? 'text' : 'numeric',
        );
      await expect
        .element(input)
        .toHaveAttribute(
          'autocomplete',
          props.autoComplete && index === 1 ? 'one-time-code' : 'off',
        );
      if (props.required) await expect.element(input).toBeRequired();
      if (props.disabled) await expect.element(input).toBeDisabled();
      if (props.readOnly)
        await expect.element(input).toHaveAttribute('readonly');
      if (props.placeholder)
        await expect
          .element(input)
          .toHaveAttribute('placeholder', props.placeholder);
    }
    if (props.description || props.error) {
      await expect
        .element(group)
        .toHaveAccessibleDescription(
          [props.description, props.error].filter(Boolean).join(' '),
        );
    }
    if (props.error)
      await expect.element(group).toHaveAttribute('aria-invalid', 'true');

    await takeSnapshot(`PinInput - ${name}`);

    const submit = screen.getByRole('button', { name: 'Submit' });
    if (props.disabled || props.readOnly) {
      paste(slot(1), '9');
      expect(onValueChange).not.toHaveBeenCalled();
      if (mode === 'form') {
        await submit.click();
        await expect
          .element(screen.getByText('Submitted: (none)'))
          .toBeVisible();
      }
      return;
    }

    switch (name) {
      case 'TypingCompletion':
        slot(1).element().focus();
        await userEvent.keyboard('5830');
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('5830');
        await expect
          .element(screen.getByText('Code entered: 5830'))
          .toBeVisible();
        break;
      case 'PasteFormattedNumeric':
        paste(slot(1), '06 7-524');
        await vi.waitFor(() => expect(values().join('')).toBe('067524'));
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('067524');
        await expect.element(slot(6)).toHaveFocus();
        break;
      case 'PasteAlphanumeric':
        paste(slot(1), 'aB-91 Q');
        await vi.waitFor(() => expect(values().join('')).toBe('aB91Q'));
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('aB91Q');
        break;
      case 'PasteFromMiddle':
        paste(slot(3), '31-977');
        await vi.waitFor(() => expect(values().join('')).toBe('483197'));
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('483197');
        break;
      case 'KeyboardNavigation':
        slot(1).element().focus();
        await userEvent.keyboard('{End}');
        await expect.element(slot(4)).toHaveFocus();
        await userEvent.keyboard('{ArrowLeft}');
        await expect.element(slot(3)).toHaveFocus();
        await userEvent.keyboard('{Home}{ArrowRight}');
        await expect.element(slot(2)).toHaveFocus();
        expect(onValueChange).not.toHaveBeenCalled();
        break;
      case 'BackspaceFromEmptySlot':
        slot(3).element().focus();
        await userEvent.keyboard('{Backspace}');
        await expect.element(slot(2)).toHaveFocus();
        await expect.element(slot(2)).toHaveValue('');
        expect(onValueChange).toHaveBeenCalledExactlyOnceWith([
          '5',
          '',
          '',
          '',
        ]);
        break;
      case 'RejectInvalidCharacters':
        slot(1).element().focus();
        await userEvent.keyboard('a');
        await expect.element(slot(1)).toHaveValue('');
        expect(onValueChange).not.toHaveBeenCalled();
        break;
      case 'FormSubmission':
        await submit.click();
        await expect
          .element(screen.getByText('Submitted: 021578'))
          .toBeVisible();
        break;
      case 'FormRequiredValidation':
        await submit.click();
        await expect
          .element(screen.getByText(/^Submitted:/))
          .not.toBeInTheDocument();
        paste(slot(3), '15');
        await expect.element(slot(4)).toHaveValue('5');
        await submit.click();
        await expect.element(screen.getByText('Submitted: 3815')).toBeVisible();
        break;
      case 'FormReset':
        await slot(2).fill('8');
        await expect.element(slot(2)).toHaveValue('8');
        await screen.getByRole('button', { name: 'Reset' }).click();
        await expect.element(slot(2)).toHaveValue('2');
        break;
      default:
        await slot(1).fill('9');
        await expect.element(slot(1)).toHaveValue('9');
        if (size > 1) await expect.element(slot(2)).toHaveFocus();
        expect(onValueChange).toHaveBeenCalledTimes(1);
        if (mode === 'controlled') {
          const expected = ['9', ...initial.slice(1)].join('');
          await expect
            .element(screen.getByText(`Code: ${expected}`))
            .toBeVisible();
        }
    }
  });
});
