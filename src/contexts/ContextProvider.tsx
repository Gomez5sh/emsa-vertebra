import React, { createContext, useContext, useState } from "react";

export interface AuthUser {
  name: string;
}

export interface ContextProviderProps {
  login: boolean;
  user: AuthUser;
  setUser: React.Dispatch<React.SetStateAction<AuthUser>>;
  setLogin: React.Dispatch<React.SetStateAction<boolean>>;
}

const SESSION_STORAGE_KEY = "emsa_vertebra_session";

function readInitialSession(): { login: boolean; user: AuthUser } {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return { login: false, user: { name: "" } };
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.login === "boolean" &&
      typeof parsed.user?.name === "string"
    ) {
      return { login: parsed.login, user: { name: parsed.user.name } };
    }
  } catch {
    // Ignore storage errors and fall back to logged-out state
  }
  return { login: false, user: { name: "" } };
}

export const StateContext = createContext<ContextProviderProps | undefined>(
  undefined
);

export interface AuthProviderProps {
  children?: React.ReactNode;
}

export const ContextProvider: React.FC<AuthProviderProps> = ({
  children,
}: AuthProviderProps): JSX.Element => {
  const initial = readInitialSession();
  const [login, setLoginState] = useState<boolean>(initial.login);
  const [user, setUserState] = useState<AuthUser>(initial.user);

  const persistSession = (nextLogin: boolean, nextUser: AuthUser) => {
    try {
      if (nextLogin) {
        window.sessionStorage.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({ login: nextLogin, user: nextUser })
        );
      } else {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const setLogin: React.Dispatch<React.SetStateAction<boolean>> = (value) => {
    setLoginState((prev) => {
      const next = typeof value === "function" ? value(prev) : value;
      persistSession(next, user);
      return next;
    });
  };

  const setUser: React.Dispatch<React.SetStateAction<AuthUser>> = (value) => {
    setUserState((prev) => {
      const next = typeof value === "function" ? value(prev) : value;
      persistSession(login, next);
      return next;
    });
  };

  return (
    <StateContext.Provider
      value={{
        login,
        setLogin,
        user,
        setUser,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useContextState = (): ContextProviderProps => {
  const context = useContext(StateContext);
  if (context === undefined) {
    throw new Error("useContextState must be used within a ContextProvider");
  }
  return context;
};
