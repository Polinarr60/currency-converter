import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { CurrencyProvider, ErrorProvider, ModalProvider } from 'providers';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <ErrorProvider>
      <ModalProvider>
        <CurrencyProvider>
          <App />
        </CurrencyProvider>
      </ModalProvider>
    </ErrorProvider>
  </React.StrictMode>
);
