"use client";

import type { ReactNode } from "react";
import { CryonexProvider } from "@/lib/data/store";
import { ToastProvider } from "@/components/ui/ToastProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CryonexProvider>
      <ToastProvider>{children}</ToastProvider>
    </CryonexProvider>
  );
}
