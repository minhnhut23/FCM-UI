import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';

import App from './App.jsx';
import { EmojiProvider } from './providers/EmojiProvider';
import QueryProvider from './providers/QueryProvider';
import ReduxStoreProvider from './providers/ReduxStoreProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryProvider>
      <ReduxStoreProvider>
        <EmojiProvider>
          <App />
        </EmojiProvider>
      </ReduxStoreProvider>

      {import.meta.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryProvider>
  </StrictMode>
);
