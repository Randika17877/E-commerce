
import {
  createContext,
  useContext,
  useState,
} from "react";

import type { ReactNode } from "react";
import { loginUser } from "../api/authApi";
import type { AuthUser, LoginCredentials } from "../api/authApi";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const savedUser = sessionStorage.getItem("authUser");

    if (!savedUser) return null;

    try {
      return JSON.parse(savedUser) as AuthUser;
    } catch {
      sessionStorage.removeItem("authUser");
      sessionStorage.removeItem("accessToken");
      return null;
    }
  });

  const login = async (credentials: LoginCredentials) => {
    const loggedInUser = await loginUser(credentials);

    setUser(loggedInUser);

    sessionStorage.setItem(
      "authUser",
      JSON.stringify(loggedInUser)
    );

    sessionStorage.setItem(
      "accessToken",
      loggedInUser.accessToken
    );
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("authUser");
    sessionStorage.removeItem("accessToken");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}
