import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { loadStoredTokens, storeTokens, clearTokens, type AuthTokens } from "./auth";
import { setAuthHeaderProvider } from "./api";

interface AuthContextValue {
  email: string | null;
  isAuthenticated: boolean;
  login: (email: string, tokens: AuthTokens) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const EMAIL_KEY = "bcm.auth.email";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<AuthTokens | null>(() => loadStoredTokens());
  const [email, setEmail] = useState<string | null>(() => sessionStorage.getItem(EMAIL_KEY));

  useEffect(() => {
    setAuthHeaderProvider(() => (tokens ? { Authorization: `Bearer ${tokens.idToken}` } : ({} as Record<string, string>)));
  }, [tokens]);

  const value = useMemo<AuthContextValue>(
    () => ({
      email,
      isAuthenticated: tokens !== null,
      login: (nextEmail, nextTokens) => {
        storeTokens(nextTokens);
        sessionStorage.setItem(EMAIL_KEY, nextEmail);
        setTokens(nextTokens);
        setEmail(nextEmail);
      },
      logout: () => {
        clearTokens();
        sessionStorage.removeItem(EMAIL_KEY);
        setTokens(null);
        setEmail(null);
      },
    }),
    [email, tokens]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
