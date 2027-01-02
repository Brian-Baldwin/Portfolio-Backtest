import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the portfolio comparison form', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Portfolio Backtester' })).toBeInTheDocument();
  expect(screen.getByLabelText('Starting date')).toBeRequired();
  expect(screen.getByLabelText('Ending date')).toBeRequired();
  expect(screen.getByRole('button', { name: 'Compare' })).toBeInTheDocument();
});

test('adds a second holding and keeps the first ticker', () => {
  render(<App />);

  userEvent.type(screen.getByPlaceholderText('Ticker'), 'ABC');
  userEvent.click(screen.getByRole('button', { name: 'Add another ticker' }));

  const tickers = screen.getAllByPlaceholderText('Ticker');
  expect(tickers).toHaveLength(2);
  expect(tickers[0]).toHaveValue('ABC');
  expect(tickers[1]).toHaveValue('');
  expect(screen.getAllByPlaceholderText('Percent Allocation')).toHaveLength(2);
});
