import React from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell } from '@sundsvall/chrome';
import { TillganglighetPage } from './TillganglighetPage';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppShell>
      <TillganglighetPage />
    </AppShell>
  </React.StrictMode>,
);
