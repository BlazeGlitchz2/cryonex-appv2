"use client";

import type { ReactNode } from "react";
import { CryonexProvider } from "@/lib/data/store";
import { AppearanceProvider } from "@/components/ui/AppearanceSettings";
import { StudyAudioProvider } from "@/components/study/StudyAudio";
import { ToastProvider } from "@/components/ui/ToastProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CryonexProvider>
      <AppearanceProvider>
        <StudyAudioProvider>
          <ToastProvider>{children}</ToastProvider>
        </StudyAudioProvider>
      </AppearanceProvider>
    </CryonexProvider>
  );
}
