import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ErrorBoundary from './ErrorBoundary';

// Mock component that throws an error
const ThrowError = () => {
  throw new Error('Test error message');
};

describe('ErrorBoundary', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    // Suppress console.error in tests to avoid noisy output when intentional errors are thrown
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div data-testid="child">Normal Content</div>
      </ErrorBoundary>
    );

    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByText('Normal Content')).toBeInTheDocument();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it('renders fallback UI when child throws an error', () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Произошла ошибка при загрузке страницы')).toBeInTheDocument();
    expect(screen.getByText('Пожалуйста, попробуйте обновить страницу.')).toBeInTheDocument();

    // Test the specific error message rendering in DEV mode
    if (import.meta.env.DEV) {
      expect(screen.getByText('Test error message')).toBeInTheDocument();
    }

    // Verify componentDidCatch called console.error
    expect(consoleErrorSpy).toHaveBeenCalled();
  });
});
