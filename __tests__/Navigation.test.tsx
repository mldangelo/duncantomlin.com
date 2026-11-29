import { render, screen } from '@testing-library/react';
import Navigation from '@/components/Navigation';

let mockPathname = '/';
jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));

describe('Navigation', () => {
  beforeEach(() => {
    mockPathname = '/';
  });

  it('marks the current page with the trailing slash the export adds', () => {
    mockPathname = '/contact/';
    render(<Navigation />);
    expect(screen.getByText('Contact')).toHaveClass('is-active');
    expect(screen.getByText('Duncan Tomlin')).not.toHaveClass('is-active');
  });

  it('renders the home link', () => {
    render(<Navigation />);
    expect(screen.getByText('Duncan Tomlin')).toBeInTheDocument();
  });

  it('renders the contact link', () => {
    render(<Navigation />);
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('has correct href for home link', () => {
    render(<Navigation />);
    const homeLink = screen.getByText('Duncan Tomlin');
    expect(homeLink.closest('a')).toHaveAttribute('href', '/');
  });

  it('has correct href for contact link', () => {
    render(<Navigation />);
    const contactLink = screen.getByText('Contact');
    expect(contactLink.closest('a')).toHaveAttribute('href', '/contact');
  });
});
