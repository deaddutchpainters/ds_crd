import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Radio, type RadioOption } from './index';

const speeds: RadioOption[] = [
  { value: 'standard', label: 'Standard', description: 'Arrives in 3 to 5 working days' },
  { value: 'express', label: 'Express' },
  { value: 'next-day', label: 'Next day' },
];

const setup = (props: Partial<React.ComponentProps<typeof Radio>> = {}) =>
  render(<Radio label="Delivery speed" options={speeds} {...props} />);

describe('Radio', () => {
  describe('Functional requirements', () => {
    it('F1: shows the group label as the name of the group', () => {
      setup();
      expect(screen.getByRole('group', { name: 'Delivery speed' })).toBeInTheDocument();
    });

    it('F2: renders every option it is given', () => {
      setup();
      expect(screen.getAllByRole('radio')).toHaveLength(3);
    });

    it('F2: warns in development when given fewer than two options', () => {
      const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
      render(<Radio label="Lonely" options={[speeds[0]]} />);
      expect(spy).toHaveBeenCalledWith(expect.stringContaining('F2'));
      spy.mockRestore();
    });

    it('F3: each option has a circle and an option label', () => {
      setup();
      for (const o of speeds) expect(screen.getByRole('radio', { name: o.label })).toBeInTheDocument();
    });

    it('F4: an option can have an option description, tied to that option', () => {
      setup();
      expect(screen.getByRole('radio', { name: 'Standard' })).toHaveAccessibleDescription(
        'Arrives in 3 to 5 working days',
      );
    });

    it('F5: Radio can have a hint', () => {
      setup({ hint: 'Choose how fast you need it' });
      expect(screen.getByText('Choose how fast you need it')).toBeInTheDocument();
    });

    it('F8, F9: selecting an option deselects the one before it', async () => {
      const user = userEvent.setup();
      setup({ defaultValue: 'standard' });
      await user.click(screen.getByRole('radio', { name: 'Express' }));
      expect(screen.getByRole('radio', { name: 'Express' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Standard' })).not.toBeChecked();
      expect(screen.getAllByRole('radio').filter((r) => (r as HTMLInputElement).checked)).toHaveLength(1);
    });

    it('F11: starts with no option selected when no value is given', () => {
      setup();
      for (const r of screen.getAllByRole('radio')) expect(r).not.toBeChecked();
    });

    it('F11: starts with the consumer’s chosen option selected', () => {
      setup({ defaultValue: 'express' });
      expect(screen.getByRole('radio', { name: 'Express' })).toBeChecked();
    });

    it('F11: works controlled, reporting the new value', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      function Controlled() {
        const [v, setV] = useState<string | null>(null);
        return <Radio label="Delivery speed" options={speeds} value={v} onChange={(x) => { setV(x); onChange(x); }} />;
      }
      render(<Controlled />);
      await user.click(screen.getByRole('radio', { name: 'Next day' }));
      expect(onChange).toHaveBeenCalledWith('next-day');
      expect(screen.getByRole('radio', { name: 'Next day' })).toBeChecked();
    });

    it('F12: clicking the selected option again keeps it selected', async () => {
      const user = userEvent.setup();
      setup({ defaultValue: 'standard' });
      await user.click(screen.getByRole('radio', { name: 'Standard' }));
      expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked();
    });

    it('F13: has no size option', () => {
      // @ts-expect-error F13: Radio has one size, so there is no size prop
      render(<Radio label="Delivery speed" options={speeds} size="small" />);
    });
  });

  describe('States', () => {
    it('S5, S6: a disabled option can’t be selected', async () => {
      const user = userEvent.setup();
      render(<Radio label="Delivery speed" options={[speeds[0], { ...speeds[2], disabled: true }]} />);
      const nextDay = screen.getByRole('radio', { name: 'Next day' });
      expect(nextDay).toBeDisabled();
      await user.click(nextDay);
      expect(nextDay).not.toBeChecked();
    });

    it('S7: a disabled Radio disables every option', async () => {
      const user = userEvent.setup();
      setup({ disabled: true });
      for (const r of screen.getAllByRole('radio')) expect(r).toBeDisabled();
      await user.click(screen.getByRole('radio', { name: 'Express' }));
      expect(screen.getByRole('radio', { name: 'Express' })).not.toBeChecked();
    });

    it('S8, S11: setting an error puts Radio in its error state', () => {
      setup({ error: 'Choose a delivery speed' });
      expect(screen.getByRole('group')).toHaveAttribute('data-control-status', 'error');
      for (const r of screen.getAllByRole('radio')) expect(r).toHaveAttribute('aria-invalid', 'true');
    });

    it('S9: the error message shows only in the error state', () => {
      const { rerender } = setup();
      expect(screen.queryByText('Choose a delivery speed')).not.toBeInTheDocument();
      rerender(<Radio label="Delivery speed" options={speeds} error="Choose a delivery speed" />);
      expect(screen.getByText('Choose a delivery speed')).toBeInTheDocument();
    });

    it('S10: in the error state every option sits inside the error status', () => {
      setup({ error: 'Choose a delivery speed' });
      for (const r of screen.getAllByRole('radio')) expect(r.closest('[data-control-status="error"]')).not.toBeNull();
    });
  });

  describe('Behaviour', () => {
    it('B1: Tab lands on the selected option', async () => {
      const user = userEvent.setup();
      render(<><button>Before</button><Radio label="Delivery speed" options={speeds} defaultValue="express" /></>);
      screen.getByRole('button', { name: 'Before' }).focus();
      await user.tab();
      expect(screen.getByRole('radio', { name: 'Express' })).toHaveFocus();
    });

    it('B2: with nothing selected, Tab lands on the first enabled option', async () => {
      const user = userEvent.setup();
      render(<><button>Before</button><Radio label="Delivery speed" options={[{ ...speeds[0], disabled: true }, speeds[1], speeds[2]]} /></>);
      screen.getByRole('button', { name: 'Before' }).focus();
      await user.tab();
      expect(screen.getByRole('radio', { name: 'Express' })).toHaveFocus();
    });

    it('B1: Tab moves focus into Radio once, then out of it', async () => {
      const user = userEvent.setup();
      render(<><Radio label="Delivery speed" options={speeds} defaultValue="standard" /><button>After</button></>);
      await user.tab();
      await user.tab();
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    });

    it('B3: arrow keys move focus and select', async () => {
      const user = userEvent.setup();
      setup({ defaultValue: 'standard' });
      screen.getByRole('radio', { name: 'Standard' }).focus();
      await user.keyboard('{ArrowDown}');
      const express = screen.getByRole('radio', { name: 'Express' });
      expect(express).toHaveFocus();
      expect(express).toBeChecked();
    });

    it('B4: arrow keys skip disabled options', async () => {
      const user = userEvent.setup();
      render(<Radio label="Delivery speed" options={[speeds[0], { ...speeds[1], disabled: true }, speeds[2]]} defaultValue="standard" />);
      screen.getByRole('radio', { name: 'Standard' }).focus();
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('radio', { name: 'Next day' })).toBeChecked();
    });

    it('B5: arrow keys wrap from last to first and first to last', async () => {
      const user = userEvent.setup();
      setup({ defaultValue: 'next-day' });
      screen.getByRole('radio', { name: 'Next day' }).focus();
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked();
      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('radio', { name: 'Next day' })).toBeChecked();
    });

    it('B6: showing the error doesn’t move focus', () => {
      const { rerender } = render(<><Radio label="Delivery speed" options={speeds} /><button>Continue</button></>);
      const cont = screen.getByRole('button', { name: 'Continue' });
      cont.focus();
      rerender(<><Radio label="Delivery speed" options={speeds} error="Choose a delivery speed" /><button>Continue</button></>);
      expect(cont).toHaveFocus();
    });
  });

  describe('Accessibility', () => {
    it('A1: each option is a radio named by its option label', () => {
      setup();
      expect(screen.getByRole('radio', { name: 'Express' })).toHaveAttribute('type', 'radio');
    });

    it('A3: the group is described by the hint, then the error message', () => {
      setup({ hint: 'Choose how fast you need it', error: 'Choose a delivery speed' });
      expect(screen.getByRole('group', { name: 'Delivery speed' })).toHaveAccessibleDescription(
        'Choose how fast you need it Choose a delivery speed',
      );
    });

    it('A4: the error icon is hidden from assistive technology', () => {
      setup({ error: 'Choose a delivery speed' });
      const svg = screen.getByText('Choose a delivery speed').parentElement!.querySelector('svg');
      expect(svg).toHaveAttribute('aria-hidden', 'true');
    });

    it('A5: the error message is not a live region', () => {
      setup({ error: 'Choose a delivery speed' });
      const msg = screen.getByText('Choose a delivery speed').closest('p')!;
      expect(msg).not.toHaveAttribute('role');
      expect(msg).not.toHaveAttribute('aria-live');
      expect(within(screen.getByRole('group')).queryByRole('alert')).toBeNull();
    });
  });

  describe('Integration', () => {
    it('I1: the error icon is the fixed alert icon', () => {
      setup({ error: 'Choose a delivery speed' });
      const svg = screen.getByText('Choose a delivery speed').parentElement!.querySelector('svg')!;
      expect(svg.querySelectorAll('path')).toHaveLength(3);
      expect(svg).toHaveClass('ds-radio__error-icon');
    });
  });
});
