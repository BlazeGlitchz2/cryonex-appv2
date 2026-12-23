# Textbook PDFs — status

Every book in `G9_BOOKS_CATALOG` resolves to `public/books/<bookId>.pdf`.
The Book Studio (`/books/<bookId>`) probes the file with a `HEAD` request and
opens it in the PDF Reader tab; `/api/books/pdf-manifest` lists what is
actually present so the library grid only shows a **PDF** badge for real files.

`public/books/*.pdf` is gitignored. Files stay on this machine.

| File | Book | Source | Study-list pages |
|---|---|---|---|
| `eng-0500-bundle.pdf` | Cambridge IGCSE First Language English (Cox, 2014) | archive.org | Items 8–12 (Unseen) |
| `math-core-extended.pdf` | Cambridge IGCSE Mathematics Core & Extended (Pimentel/Wall) | papacambridge | Ch.3 pp.77–102 · Ch.5 pp.152–176 |
| `combined-0653-coursebook.pdf` | Cambridge IGCSE Combined and Co-ordinated Sciences Coursebook | papacambridge | P-2 pp.556–580 · B-4/B-5 pp.42–72 · C3/C4 pp.303–338 |
| `ict-0417-3e.pdf` | Cambridge IGCSE ICT 2nd ed. (Brown/Sargent/Watson) | archive.org | Ch.4 pp.87–98 · Ch.5 pp.99–109 · Ch.18 pp.359–383 |
| `bio-david-sang-4e.pdf` | Cambridge IGCSE Biology Coursebook (3rd ed.) | papacambridge | Ch.4 pp.68–77 · Ch.5 pp.83–91 · Ch.6 pp.98–116 · Ch.7 pp.127–142 |
| `physics-david-sang-3e.pdf` | Cambridge IGCSE Physics Coursebook (Sang) | turingsebook | Ch.4 pp.68–85 · Ch.5 pp.86–92 · Ch.6 pp.104–124 · Ch.7 pp.125–140 · Ch.8 pp.141–154 |
| `chem-5e.pdf` (legacy local filename) | *Complete Chemistry for Cambridge IGCSE*, Gallagher & Ingram, 2nd edition | Older local reference (not the assigned book) | Do not use this copy with the assigned page numbers; attach your own Cambridge 5th-edition PDF in Book Studio. |
| `business-cambridge.pdf` | Cambridge IGCSE Business Studies 5th ed. (Borrington/Stimpson) | archive.org | Ch.4 pp.47–58 · Ch.5 pp.61–80 · Ch.6 pp.81–99 |
| `french-0520-livre.pdf` | French 0520 — Unités 1–2 revision pack | **built in-repo** | Unités 1–2 (items 1–7) |
| `urdu-0539-salim.pdf` | Urdu 0539 — تفہیم و مضمون نگاری revision pack | **built in-repo** | items 1–2 |
| `arabic-lughati-g9.pdf` | لغتي الجميلة G9 — study-list revision pack | **built in-repo** | items 1–7 (pp.122–132 · 72–78 · 167–175 · 251–254 · 153–158) |
| `asl-lughat-alghad-4.pdf` | لغة الغد 4 — lessons 9–10 revision pack | **built in-repo** | درس 9 pp.70–77 · درس 10 pp.78–85 |

The four **built in-repo** packs are original study material, not reproductions
of the school textbooks. No public copy of those four titles exists to source,
so each pack covers the exact study-list items in the same order with rules,
worked examples, drills, a full mock paper and a mark scheme.

The eight scanned coursebooks are third-party copies used locally for study.
If you own the book, swap your own file in — same filename, same folder.

## Syllabi

Official Cambridge syllabus PDFs live in `public/syllabus/` and are served from
the `/syllabus` page (paper structure, weightings, assessment objectives, and
the past-paper bank each forecast is weighted from).

### Chemistry lesson references

The guided Chemistry 0620 lessons follow the school list and the assigned Harwood, Lodge & Millington Cambridge fifth edition: printed pp. 49–71, 75–97 and 101–123. In the verified local scan the corresponding 1-based PDF pages are 61–83, 87–109 and 113–135. These are reference ranges, not copied pages. Keep the personal PDF local and uncommitted.
