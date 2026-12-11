import { tenantIssues } from '@tenantrage/shared';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';

beforeEach(() => {
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

it('asks the missing question on the plan before writing the letter', async () => {
  render(<App issues={tenantIssues} />);
  fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
    target: {
      value: 'I moved out October 15, 2026 and they still have my deposit.',
    },
  });
  fireEvent.click(screen.getByText(/kept my security deposit →/));
  // Answers found in the complaint are confirmed on the questions page
  // first, along with the details the letter needs.
  fireEvent.change(await screen.findByLabelText(/Your full name/), {
    target: { value: 'Alex' },
  });
  fireEvent.change(screen.getByLabelText(/Address of the unit/), {
    target: { value: '1 Main St' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Use this' }));
  fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
  const nothing = await screen.findByRole('button', { name: /^Nothing/ });
  expect(document.getElementById('letter')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
  expect(document.getElementById('letter')).toBeNull();
  fireEvent.click(nothing);
  expect(document.getElementById('letter')).not.toBeNull();
  expect(screen.queryByRole('button', { name: /^Nothing/ })).toBeNull();
});
