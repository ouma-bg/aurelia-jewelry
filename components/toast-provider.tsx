"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

type Toast = {
  id: number;
  message: string;
  tone?: "gold" | "red";
};

type ToastContextValue = {
  showToast: (message: string, tone?: Toast["tone"]) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = React.useState<Toast | null>(null);

  const showToast = React.useCallback(
    (message: string, tone: Toast["tone"] = "gold") => {
      const next = { id: Date.now(), message, tone };
      setToast(next);
      window.setTimeout(() => {
        setToast((current) => (current?.id === next.id ? null : current));
      }, 2800);
    },
    [],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 18, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 14, x: "-50%" }}
            transition={{ duration: 0.24 }}
            className={
              toast.tone === "red"
                ? "fixed bottom-7 left-1/2 z-[100] max-w-[calc(100vw-2rem)] border border-red-500/35 bg-red-950 px-5 py-3 text-sm text-red-100 shadow-lg"
                : "fixed bottom-7 left-1/2 z-[100] max-w-[calc(100vw-2rem)] border border-[color:var(--gold)]/40 bg-[rgb(var(--surface)/0.96)] px-5 py-3 text-sm font-medium text-[rgb(var(--foreground))] shadow-lg backdrop-blur-md"
            }
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}
