import { readdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

/**
 * Reports which bundled textbook PDFs are actually present in `public/books`.
 *
 * The library grid uses this to show a "Full PDF" badge only for books whose
 * file exists, and the Book Studio relies on the same list so a missing file
 * degrades to the upload prompt instead of a broken iframe. Reading the
 * directory (rather than hardcoding flags) keeps the badge honest when a
 * student swaps in their own file.
 */
export async function GET() {
  const dir = path.join(process.cwd(), "public", "books");
  try {
    const entries = await readdir(dir);
    const ids = entries
      .filter((name) => name.toLowerCase().endsWith(".pdf"))
      .map((name) => name.slice(0, -4))
      // The legacy Chemistry file does not match the assigned coursebook.
      .filter((id) => id !== "chem-5e");
    return NextResponse.json({ ids });
  } catch {
    return NextResponse.json({ ids: [] });
  }
}
