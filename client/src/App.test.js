import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app title', () => {
  render(<App />);
  const title = screen.getByText(/P2P Management System/i);
  expect(title).toBeInTheDocument();
});