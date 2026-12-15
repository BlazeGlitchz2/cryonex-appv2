# Cryonex v2 — Master Product, UI/UX & Engineering Specification

## 1. Product Positioning & Iron Rule
- **Core Moat:** Hyper-local school sync (`Campus -> Grade -> Track -> Subject -> Exam Window`) starting with **Al-Hussan International School (Jubail)** across **Cambridge IGCSE** (`0625 Physics`, `0580 Math`, `0500 English`, `0620 Chemistry`), **Pearson Edexcel**, **Oxford AQA**, American Common Core, and Saudi **NAFS**.
- **The Iron Product Rule:** Cryonex **never** acts as a homework-cheating tool or passive chapter summarizer. Every screen enforces active retrieval, calculation, or Feynman explanation before revealing mark schemes or feedback.

## 2. 3-Layer School Sync Architecture
1. **Campus & Term Vault (Pre-Loaded):** Instant study lists indexed by `Campus -> Grade -> Track -> Subject -> Exam Window`. Zero blank states after 30-second onboarding.
2. **Verified Class Rep Ingestion:** Trusted reps drop weekly teacher Exam Portion text/PDF into `/sync`; parser extracts atomic Learning Objectives mapped to official syllabus codes (never re-hosting copyrighted textbooks/past papers).
3. **Private Material Drop-In:** Students upload whiteboard photos or Classera worksheets into private sessions aligned to the shared Study List.

## 3. Core Functional Modules
- **Module 1 — Pre-Loaded Study List ("The Hit List"):** Atomic objectives with live mastery (`Untested`, `Shaky`, `Leech`, `Exam-Ready`) and 3-part **Sniper Card** (`Exact Definition/Formula + SI Units`, `1 Common Examiner Trap`, `Start Drill`).
- **Module 2 — 3-Minute Diagnostic Triage:** 5–8 rapid questions spanning the exam portion; fast/accurate hits jump to `Verified`, misses pin to top of Today's Queue.
- **Module 3 — Forced-Learning Recall Arena:** Cold-Attempt Gate locks `Reveal Mark Scheme` and `Submit to Grade` until real typed work, iPad Apple Pencil canvas strokes, or photo upload is provided. Examiner Autopsy grades strictly by `[M1]` Method, `[A1]` Accuracy, `[B1]` Independent keyword, plus 45-second **1-Hint Scalpel** (no spoilers).
- **Module 4 — Feynman Gate:** Blank memory explanation box + voice/text input evaluated via Syllabus Diff (`Green` nailed concepts, `Amber` missing mandatory keywords, `Red` factual misconceptions).
- **Module 5 — Mistake Ledger + FSRS-7 (`ts-fsrs`):** Auto-logs every dropped mark (`Unit Error`, `Wrong Formula`, `Missing Keyword`, `Misread Command Word`, `Algebra Slip`), clamps `MaximumInterval` before the synced Al-Hussan exam date, and quarantines `Leech` concepts (3+ lapses).

## 4. Visual System: Warm Alabaster & Matte Clay
### Exact Color Tokens (`src/app/globals.css`)
- `--color-canvas`: `#F4F3EF` (App background — NEVER `#FFFFFF`)
- `--color-rail`: `#ECEAE4` (Desktop sidebar rail)
- `--color-surface`: `#FFFFFF` (Elevated white cards, inputs, calendar headers)
- `--color-surface-subtle`: `#F9F8F5` (Recovery blocks, inactive chips)
- `--color-ink`: `#121212` | `--color-ink-muted`: `#5E5D59` | `--color-ink-subtle`: `#91908A`
- Hairline border: `border-black/[0.07]`
- **Subject Blocking:**
  - Physics (`0625`): `#E6E8FB` -> `#EFF0FD`, border `#D4D7F5`, bar `#7E84E4`, block `#D7DAF4`
  - Math (`0580`): `#FCE6DF` -> `#FEF1ED`, border `#F4D2C7`, bar `#DF8976`, block `#EBC7D0`
  - English (`0500`): `#DFEEE6` -> `#ECF5F0`, border `#C7DFD3`, bar `#69AE8E`, block `#D4E7DD`
  - Chem/Bio (`0620`): `#FBF0D9` -> `#FDF7EA`, border `#EEDCB4`, bar `#D99B38`, block `#F3E2BE`

### 5 Anti-Vibe-Code Rules (Mandatory for All UI Workers)
1. Never use pure white (`#FFF`) as the page background — always `bg-canvas` (`#F4F3EF`).
2. Never use heavy drop shadows (`shadow-lg`, `shadow-xl`) on content cards — use `border border-black/[0.07]`.
3. Primary CTAs and active tab pills MUST be solid `#121212` capsules (`rounded-full`) with crisp white text — zero blue/purple gradients.
4. Never draw fake CSS gradient circles to mimic 3D art — mount pre-rendered matte 3D assets from `/public/assets/3d/` (`pointer-events-none select-none`) inside `overflow-hidden` corners.
5. Desktop (`>=1024px`) layouts MUST be asymmetric (`65/35` or `52/48` split) inside the persistent left rail (`240px`, collapses to `72px` in Recall Arena). Never stretch mobile cards across 1440px.

## 5. Multi-Model File Ownership Map (Milestone 2)
- **Opus 5.5 (`claude -p`) — Architecture, Supabase SQL/RLS & Server Routes:**
  - `supabase/migrations/0001_cryonex_v2_schema.sql`
  - `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/middleware.ts`
  - `src/lib/data/alhussan-seed.ts`, `src/lib/data/repository.ts` (Supabase + local seed fallback)
  - `src/app/api/grade/route.ts`, `src/app/api/feynman/route.ts`, `src/app/api/sync/parse/route.ts`
- **GPT-6.2 Sol (`codex exec`) — Algorithms, FSRS-7 & Validation Schemas:**
  - `src/lib/schemas/autopsy.ts` (Zod schemas for Examiner Autopsy, Feynman Diff, Scope Parser, Cold-Attempt Lock)
  - `src/lib/fsrs/scheduler.ts` (`ts-fsrs` wrapper with exam-date `MaximumInterval` clamp & `Leech` quarantine)
  - `src/lib/grader/local-autopsy.ts` (deterministic rubric/keyword/unit examiner + Feynman diff engine)
  - `src/lib/sync/scope-parser.ts` (Class Rep scope text -> atomic objective extractor)
  - `src/lib/__tests__/fsrs.test.ts`, `src/lib/__tests__/autopsy.test.ts`
- **DeepSeek v4.1 Flash Workers (`opencode run -m opencode-go/deepseek-v4.1-flash`) — Clean Reusable UI Primitives & Domain Components:**
  - Worker 1: `src/components/shell/AppShell.tsx`, `src/components/shell/MobileDock.tsx`, `src/components/ui/PillPrimitives.tsx`
  - Worker 2: `src/components/math/MathText.tsx` (`KaTeX` inline/block), `src/components/arena/PencilCanvas.tsx` (dot-grid HTML5 pointer/Apple Pencil canvas)
  - Worker 3: `src/components/study/SubjectBentoCard.tsx`, `src/components/study/SniperCardModal.tsx`, `src/components/study/TriageModal.tsx`
  - Worker 4: `src/components/schedule/ScheduleBoard.tsx`, `src/components/mistakes/MistakeLedgerTable.tsx`
- **Gemini 4 Neon / Hydrogen (`agy`) — Flagship Pages & Cross-Platform Assembly:**
  - `src/app/page.tsx` (Marketing Landing), `src/app/onboarding/page.tsx`
  - `src/app/dashboard/page.tsx` (Study Lists Command Center)
  - `src/app/arena/[objectiveId]/page.tsx` (Split-Screen Recall Arena)
  - `src/app/schedule/page.tsx`, `src/app/mistakes/page.tsx`, `src/app/feynman/page.tsx`, `src/app/sync/page.tsx`
