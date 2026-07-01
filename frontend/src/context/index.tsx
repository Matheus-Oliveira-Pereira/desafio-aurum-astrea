import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './authContext';

const queryClient = new QueryClient();

/**
 * Centraliza todos os providers de contexto da aplicação.
 * Adicione novos providers aqui aninhando dentro da árvore.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  );
}

export { useAuth, AuthProvider } from './authContext';
