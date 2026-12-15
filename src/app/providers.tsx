"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { CryonexProvider } from "@/lib/data/store";
import { AppearanceProvider } from "@/components/ui/AppearanceSettings";
import { ToastProvider } from "@/components/ui/ToastProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CryonexProvider>
      <MotionConfig reducedMotion="user">
        <AppearanceProvider>
          <ToastProvider>{children}</ToastProvider>
        </AppearanceProvider>
      </MotionConfig>
    </CryonexProvider>
  );
}
