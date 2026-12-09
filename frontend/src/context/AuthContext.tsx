import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import * as authService from "../api/auth-service";
import { TOKEN_KEY, getErrorStatus } from "../api/client";
import type { User } from "../types/user";
import AuthContext from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa /auth/me cevabı gelene kadar "kontrol ediliyor"
  const [loading, setLoading] = useState(() => localStorage.getItem(TOKEN_KEY) !== null);

  // Sayfa yenilenince: state sıfırlanır ama token localStorage'da durur
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return; // token yoksa yapacak bir şey yok

    let cancelled = false;
    authService
      .getCurrentUser()
      .then((me) => {
        if (!cancelled) setUser(me);
      })
      .catch((err) => {
        // 401: token bozuk ya da süresi dolmuş → sil
        if (getErrorStatus(err) === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function login(email: string, password: string) {
    const { token, user: loggedIn } = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, token); // yenilemede kaybolmasın
    setUser(loggedIn);
    return loggedIn;
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
