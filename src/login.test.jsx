import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import LoginForm from './login';

describe('LoginForm', () => {
  beforeEach(() => {
    render(<LoginForm />);
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks(); 
  });

  test('renders email and password fields', () => {
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  test('shows error for invalid email', () => {
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'invalidemail' } });
    expect(screen.getByText(/email must include "@"/i)).toBeInTheDocument();
  });

  test('shows password validation errors', () => {
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'short' } });
    expect(screen.getByText(/at least 11 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/one uppercase letter/i)).toBeInTheDocument();
    expect(screen.getByText(/one number/i)).toBeInTheDocument();
  });

  test('shows all validation errors on submit if fields are invalid', () => {
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByText(/email must include "@"/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 11 characters/i)).toBeInTheDocument();
  });

  test('submits form when email and password are valid', () => {
    window.alert = vi.fn();

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'ValidPass1!' },
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(window.alert).toHaveBeenCalledWith('Login successful!');
  });
});
