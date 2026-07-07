"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

type ConsentState = "accepted" | "rejected" | null;

interface ConsentContextValue {
  consent: ConsentState;
  accept: () => void;
  reject: () => void;
  reset: () => void;
}

const STORAGE_KEY = "cookie-consent";

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "rejected") {
      setConsent(stored);
    }
  }, []);

  const accept = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setConsent("accepted");
  }, []);

  const reject = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "rejected");
    setConsent("rejected");
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setConsent(null);
  }, []);

  return (
    <ConsentContext value={{ consent, accept, reject, reset }}>
      {children}
    </ConsentContext>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider");
  return ctx;
}
