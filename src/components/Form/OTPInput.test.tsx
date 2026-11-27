import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { userEvent, type Locator } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import { OTPInputExample } from './FormScenario';
import { otpScenarios } from './OTPInput.scenarios';

configure({ title: 'src/components/Form/OTPInput' });

const cases = Object.entries(otpScenarios).map(([name, scenario]) => ({
  name,
  ...scenario,
}));

function paste(input: Locator, text: string) {
  const clipboardData = new DataTransfer();
  clipboardData.setData('text/plain', text);
  input
    .element()
    .dispatchEvent(
      new ClipboardEvent('paste', {
        bubbles: true,
        cancelable: true,
        clipboardData,
      }),
    );
}

describe('OTPInput', () => {
  test.for(cases)('$name', async ({ name, props, mode }) => {
    const onComplete = vi.fn();
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <OTPInputExample
        {...props}
        mode={mode}
        onComplete={onComplete}
        onValueChange={onValueChange}
      />,
      'centered',
    );
    const group = screen.getByRole('group', {
      name: String(props.label ?? 'Verification code'),
      exact: true,
    });
    const length = props.length ?? 6;
    const initial = props.value ?? props.defaultValue ?? [];
    const slot = (index: number) =>
      group.getByLabelText(`Character ${index} of ${length}`, { exact: true });
    const inputs = group
      .element()
      .querySelectorAll<HTMLInputElement>('input:not([type="hidden"])');

    await expect.element(group).toBeVisible();
    expect(inputs).toHaveLength(length);
    expect(
      group.element().querySelector('input[type="hidden"]'),
    ).toHaveAttribute('name', props.name ?? 'otp');
    for (const [index, input] of inputs.entries()) {
      expect(input).toHaveValue(initial[index] ?? '');
      expect(input).toHaveAttribute(
        'autocomplete',
        index === 0 ? 'one-time-code' : 'off',
      );
      expect(input).toHaveAttribute(
        'inputmode',
        props.format === 'alphanumeric' ? 'text' : 'numeric',
      );
      expect(input).toHaveAttribute('type', props.mask ? 'password' : 'text');
      if (props.required === false) expect(input).not.toBeRequired();
      else expect(input).toBeRequired();
      if (props.disabled) expect(input).toBeDisabled();
      if (props.readOnly) expect(input).toHaveAttribute('readonly');
      if (props.placeholder)
        expect(input).toHaveAttribute('placeholder', props.placeholder);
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

    await takeSnapshot(`OTPInput - ${name}`);

    if (props.disabled || props.readOnly) {
      paste(slot(1), '9');
      expect(onValueChange).not.toHaveBeenCalled();
      return;
    }
    const submit = screen.getByRole('button', { name: 'Submit' });
    switch (name) {
      case 'CompleteByTyping':
        slot(1).element().focus();
        await userEvent.keyboard('8502');
        await expect
          .element(screen.getByText('Code entered: 8502'))
          .toBeVisible();
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('8502');
        break;
      case 'PasteFormattedCode':
        paste(slot(1), '09 41-62');
        await expect
          .element(screen.getByText('Code entered: 094162'))
          .toBeVisible();
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('094162');
        break;
      case 'PasteAlphanumericCode':
        paste(slot(1), 'A5 cT-88pL');
        await expect
          .element(screen.getByText('Code entered: A5cT88pL'))
          .toBeVisible();
        expect(onComplete).toHaveBeenCalledExactlyOnceWith('A5cT88pL');
        break;
      case 'RejectLetters':
        slot(1).element().focus();
        await userEvent.keyboard('a');
        await expect.element(slot(1)).toHaveValue('');
        expect(onValueChange).not.toHaveBeenCalled();
        break;
      case 'KeyboardEditing':
        slot(4).element().focus();
        await userEvent.keyboard('{Backspace}');
        await expect.element(slot(3)).toHaveFocus();
        await expect.element(slot(3)).toHaveValue('');
        await userEvent.keyboard('{Home}');
        await expect.element(slot(1)).toHaveFocus();
        break;
      case 'DefaultNameSubmission':
        await submit.click();
        await expect
          .element(screen.getByText('Submitted: 001452'))
          .toBeVisible();
        break;
      case 'RequiredFormValidation':
        await submit.click();
        await expect
          .element(screen.getByText(/^Submitted:/))
          .not.toBeInTheDocument();
        paste(slot(3), '05');
        await expect.element(slot(4)).toHaveValue('5');
        await submit.click();
        await expect.element(screen.getByText('Submitted: 3705')).toBeVisible();
        break;
      case 'FormReset':
        await slot(1).fill('9');
        await expect.element(slot(1)).toHaveValue('9');
        await screen.getByRole('button', { name: 'Reset' }).click();
        await expect.element(slot(1)).toHaveValue('3');
        break;
      default:
        await slot(1).fill('9');
        await expect.element(slot(1)).toHaveValue('9');
        if (length > 1) await expect.element(slot(2)).toHaveFocus();
        expect(onValueChange).toHaveBeenCalledTimes(1);
        if (mode === 'controlled') {
          await expect
            .element(
              screen.getByText(`Code: ${['9', ...initial.slice(1)].join('')}`),
            )
            .toBeVisible();
        }
    }
  });
});
