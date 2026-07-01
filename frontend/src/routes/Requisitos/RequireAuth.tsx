import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/authContext';

function RequireAuth({ children }: Readonly<{ children: ReactNode }>) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-screen items-center justify-center bg-white"
      >
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#5E4ECE]" />
        <span className="sr-only">Carregando</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export default RequireAuth;
