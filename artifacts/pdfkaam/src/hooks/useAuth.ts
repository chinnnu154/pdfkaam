import { useState, useEffect, useCallback } from "react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  subscription: string | null;
  walletBalance?: number;
  createdAt: string;
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
}

interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? "Request failed");
  }
  return data;
}

async function apiGet<T>(path: string): Promise<T | null> {
  const res = await fetch(path, { credentials: "include" });
  if (res.status === 401) return null;
  if (!res.ok) return null;
  return res.json() as Promise<T>;
}

// ─── Singleton shared state so all useAuth() calls stay in sync ──────────────

let sharedState: AuthState = { user: null, loading: true };
const listeners = new Set<() => void>();

function setSharedState(next: AuthState) {
  sharedState = next;
  listeners.forEach((fn) => fn());
}

let fetchedOnce = false;

async function fetchMe() {
  if (fetchedOnce) return;
  fetchedOnce = true;
  const data = await apiGet<{ user: AuthUser }>("/api/auth/me");
  setSharedState({ user: data?.user ?? null, loading: false });
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useAuth() {
  const [, rerender] = useState(0);

  useEffect(() => {
    const fn = () => rerender((n) => n + 1);
    listeners.add(fn);
    fetchMe();
    return () => { listeners.delete(fn); };
  }, []);

  const signup = useCallback(async (payload: SignupPayload) => {
    const data = await apiPost<{ user: AuthUser }>("/api/auth/signup", payload);
    setSharedState({ user: data.user, loading: false });
    return data.user;
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const data = await apiPost<{ user: AuthUser }>("/api/auth/login", payload);
    setSharedState({ user: data.user, loading: false });
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    await apiPost("/api/auth/logout", {});
    fetchedOnce = false;
    setSharedState({ user: null, loading: false });
  }, []);

  return {
    user: sharedState.user,
    loading: sharedState.loading,
    isLoggedIn: sharedState.user !== null,
    signup,
    login,
    logout,
  };
}
