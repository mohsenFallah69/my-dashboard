import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import RootLayout from '@/components/Layout/RootLayout.tsx';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RootLayout>
        <App />
      </RootLayout>
    </QueryClientProvider>
  </StrictMode>,
)
