import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app without crashing', () => {
  render(<App />);
  // Check for a common element, like the navbar brand
  const linkElement = screen.getByRole('link', { name: /Review Platform/i });
  expect(linkElement).toBeInTheDocument();
  // Check for the home page heading
  const headingElement = screen.getByRole('heading', { name: /Welcome to Review Platform/i });
  expect(headingElement).toBeInTheDocument();
});
