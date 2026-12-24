import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { PhysicsBench } from "./physics-bench";
import s from "./physics-lab.module.css";

export const metadata: Metadata = { title: "Physics visual lab · Cryonex Study", description: "Experiment with forces, springs and motion graphs. Change a variable and test what the diagram means.", robots: {index:false, follow:false} };

export default function PhysicsLabPage() {
  return <AppShell compact><div className={s.lab}>
    <Link className={s.back} href="/physics/worksheets"><ArrowLeft size={16} aria-hidden="true"/> Physics notebook</Link>
    <header className={s.header}><p className={s.eyebrow}>Physics notebook / Practical companion</p>
      <h1>Visual lab<span>.</span></h1><p>Change one thing on the bench. Read what moves, what stays the same, and what that means on paper.</p>
    </header><PhysicsBench/>
  </div></AppShell>;
}
