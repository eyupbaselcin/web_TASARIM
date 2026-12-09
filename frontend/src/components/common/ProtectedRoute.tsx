import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/use-auth";
import { Loading } from "./Status";

// Giriş isteyen sayfaları sarar: yönetim, ekleme, düzenleme
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Token kontrolü bitmeden karar verme; yoksa yenilemede girişe atılır
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <>{children}</>;
}

export default ProtectedRoute;
