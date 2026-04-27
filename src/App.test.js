import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Chromatic heading', () => {
  render(<App />);
  const linkElement = screen.getByText(/Chromatic/i);
  expect(linkElement).toBeInTheDocument();
});

test('generates colors when form is submitted', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/#2c2e3b/i);
  const button = screen.getByRole('button', { name: /generate/i });

  fireEvent.change(input, { target: { value: '#f15025' } });
  fireEvent.click(button);

  const colorValue = screen.getByText(/#f15025/i);
  expect(colorValue).toBeInTheDocument();
});
