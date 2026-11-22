import { render, screen } from '@testing-library/react';
import { App } from '../App';
import { MemoryRouter } from 'react-router-dom';
import { expect, test, vi } from 'vitest';

vi.mock('../auth/Session', () => ({
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
  useSession: () => ({ user: null, initializing: false, signIn: vi.fn(), signOutUser: vi.fn() }),
}));

test('renders main heading', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  const heading = screen.getByRole('heading', { name: /Welcome back/i });
  expect(heading).toBeInTheDocument();
});
