"use client";

import type { ReactNode } from "react";
import { CryonexProvider } from "@/lib/data/store";

export function Providers({ children }: { children: ReactNode }) {
  return <CryonexProvider>{children}</CryonexProvider>;
}
