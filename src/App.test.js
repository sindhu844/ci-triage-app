import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the demo text', () => {
  render(<App />);
  expect(screen.getByText(/CI triage demo/i)).toBeInTheDocument();
});