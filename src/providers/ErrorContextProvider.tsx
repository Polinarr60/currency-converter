import { ErrorContext } from 'contexts';
import { useState, ReactNode } from 'react';

interface ErrorProviderProps {
  children: ReactNode;
}

export const ErrorProvider = ({ children }: ErrorProviderProps) => {
  const [error, setError] = useState<string | null>(null);

  const showError = (message: string) => {
    setError(message);
  };

  const hideError = () => {
    setError(null);
  };

  return (
    <ErrorContext.Provider
      value={{
        error,
        showError,
        hideError,
      }}
    >
      {children}
    </ErrorContext.Provider>
  );
};
