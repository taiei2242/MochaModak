// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MochaModak title', () => {
    render(<App />);
    const titleElement = screen.getByText(/MochaModak/i);
    expect(titleElement).toBeInTheDocument();
});
